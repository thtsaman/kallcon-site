"use server";

export type SubmitResult =
  | { success: true }
  | { success: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FRIENDLY_ERROR = "Something went wrong, please try again";

export async function submitSignup(
  _prev: SubmitResult | null,
  formData: FormData
): Promise<SubmitResult> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();

  if (!name || !email) {
    return { success: false, error: "Name and email are required." };
  }

  if (!EMAIL_RE.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    console.error("[submitSignup] GOOGLE_SCRIPT_URL is not set");
    return { success: false, error: FRIENDLY_ERROR };
  }

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ name, email }),
      redirect: "follow",
    });

    const rawBody = await res.text();
    console.error("[submitSignup] response", {
      status: res.status,
      ok: res.ok,
      url: res.url,
      body: rawBody.slice(0, 500),
    });

    let data: { result?: string; message?: string };
    try {
      data = JSON.parse(rawBody) as { result?: string; message?: string };
    } catch (parseError) {
      console.error("[submitSignup] failed to parse JSON", {
        parseError,
        status: res.status,
        body: rawBody.slice(0, 500),
      });
      return { success: false, error: FRIENDLY_ERROR };
    }

    if (data.result === "success") {
      return { success: true };
    }

    console.error("[submitSignup] script returned failure", data);
    return {
      success: false,
      error: data.message?.trim() || FRIENDLY_ERROR,
    };
  } catch (error) {
    console.error("[submitSignup] fetch failed", error);
    return { success: false, error: FRIENDLY_ERROR };
  }
}
