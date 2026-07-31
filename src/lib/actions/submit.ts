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
    return { success: false, error: FRIENDLY_ERROR };
  }

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ name, email }),
      redirect: "follow",
    });

    const data = (await res.json()) as {
      result?: string;
      message?: string;
    };

    if (data.result === "success") {
      return { success: true };
    }

    return {
      success: false,
      error: data.message?.trim() || FRIENDLY_ERROR,
    };
  } catch {
    return { success: false, error: FRIENDLY_ERROR };
  }
}
