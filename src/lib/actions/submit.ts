"use server";

import { promises as fs } from "fs";
import path from "path";

export type Submission = {
  name: string;
  email: string;
  submittedAt: string;
};

export type SubmitResult =
  | { success: true }
  | { success: false; error: string };

const DATA_DIR = path.join(process.cwd(), "lib", "data");
const DATA_FILE = path.join(DATA_DIR, "submissions.json");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function ensureDataFile(): Promise<Submission[]> {
  await fs.mkdir(DATA_DIR, { recursive: true });

  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Submission[]) : [];
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf-8");
    return [];
  }
}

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

  try {
    const submissions = await ensureDataFile();
    submissions.push({
      name,
      email,
      submittedAt: new Date().toISOString(),
    });
    await fs.writeFile(DATA_FILE, JSON.stringify(submissions, null, 2), "utf-8");
    return { success: true };
  } catch {
    return {
      success: false,
      error: "Something went wrong. Please try again.",
    };
  }
}
