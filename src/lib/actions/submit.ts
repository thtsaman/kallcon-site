"use server";

export type SubmitResult =
  | { success: true }
  | { success: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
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
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();

  if (!name || !email) {
    return {
      success: false,
      error: "Name and email are required.",
    };
  }

  if (!EMAIL_RE.test(email)) {
    return {
      success: false,
      error: "Please enter a valid email address.",
    };
  }

  const scriptUrl = resolveScriptUrl();
  if (!scriptUrl) {
    return {
      success: false,
      error:
        "GOOGLE_SCRIPT_URL is not set in the server runtime. On Amplify, add amplify.yml so the var is written to .env.production at build time, then redeploy.",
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
      };
    }

    if (data.result === "success") {
      return { success: true };
    }

    return {
      success: false,
      error:
        data.message?.trim() ||
        `Script returned failure (HTTP ${res.status}): ${rawBody.slice(0, 300)}`,
    };
  } catch (error) {
    return {
      success: false,
      error: `Fetch failed: ${errorMessage(error)}`,
    };
  }
}
