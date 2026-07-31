"use server";

export type EnvDebug = {
  googleScriptUrlPresent: boolean;
  googleScriptUrlLength: number;
  nextPublicPresent: boolean;
  nextPublicLength: number;
  relatedKeys: string[];
  allKeysSample: string[];
  resolvedFrom: "GOOGLE_SCRIPT_URL" | "NEXT_PUBLIC_GOOGLE_SCRIPT_URL" | "none";
};

export type SubmitResult =
  | { success: true; debug: EnvDebug }
  | { success: false; error: string; debug: EnvDebug };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}

function collectEnvDebug(): EnvDebug {
  const relatedKeys = Object.keys(process.env)
    .filter((k) => /GOOGLE|SCRIPT|NEXT_PUBLIC/i.test(k))
    .sort();

  const google = process.env.GOOGLE_SCRIPT_URL;
  const nextPublic = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

  let resolvedFrom: EnvDebug["resolvedFrom"] = "none";
  if (google) resolvedFrom = "GOOGLE_SCRIPT_URL";
  else if (nextPublic) resolvedFrom = "NEXT_PUBLIC_GOOGLE_SCRIPT_URL";

  return {
    googleScriptUrlPresent: !!google,
    googleScriptUrlLength: google?.length ?? 0,
    nextPublicPresent: !!nextPublic,
    nextPublicLength: nextPublic?.length ?? 0,
    relatedKeys,
    allKeysSample: Object.keys(process.env).sort().slice(0, 40),
    resolvedFrom,
  };
}

function resolveScriptUrl(): string | undefined {
  return (
    process.env.GOOGLE_SCRIPT_URL ||
    process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL ||
    undefined
  );
}

export async function submitSignup(
  _prev: SubmitResult | null,
  formData: FormData
): Promise<SubmitResult> {
  const debug = collectEnvDebug();

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();

  if (!name || !email) {
    return {
      success: false,
      error: "Name and email are required.",
      debug,
    };
  }

  if (!EMAIL_RE.test(email)) {
    return {
      success: false,
      error: "Please enter a valid email address.",
      debug,
    };
  }

  const scriptUrl = resolveScriptUrl();
  if (!scriptUrl) {
    return {
      success: false,
      error:
        "GOOGLE_SCRIPT_URL is not set in the server runtime. On Amplify, add amplify.yml so the var is written to .env.production at build time, then redeploy.",
      debug,
    };
  }

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ name, email }),
      redirect: "follow",
    });

    const rawBody = await res.text();

    let data: { result?: string; message?: string };
    try {
      data = JSON.parse(rawBody) as { result?: string; message?: string };
    } catch (parseError) {
      return {
        success: false,
        error: `Non-JSON response (HTTP ${res.status}): ${rawBody.slice(0, 300) || errorMessage(parseError)}`,
        debug,
      };
    }

    if (data.result === "success") {
      return { success: true, debug };
    }

    return {
      success: false,
      error:
        data.message?.trim() ||
        `Script returned failure (HTTP ${res.status}): ${rawBody.slice(0, 300)}`,
      debug,
    };
  } catch (error) {
    return {
      success: false,
      error: `Fetch failed: ${errorMessage(error)}`,
      debug,
    };
  }
}
