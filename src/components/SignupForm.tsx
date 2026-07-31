"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  submitSignup,
  type SubmitResult,
} from "@/lib/actions/submit";

const initialState: SubmitResult | null = null;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignupForm() {
  const [state, formAction, pending] = useActionState(
    submitSignup,
    initialState
  );
  const [clientError, setClientError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!state?.success) return;

    formRef.current?.reset();
    setClientError(null);
    setShowSuccess(true);

    const timeout = setTimeout(() => setShowSuccess(false), 2000);
    return () => clearTimeout(timeout);
  }, [state]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setClientError(null);
    setShowSuccess(false);

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    if (!name || !email) {
      setClientError("Name and email are required.");
      return;
    }

    if (!EMAIL_RE.test(email)) {
      setClientError("Please enter a valid email address.");
      return;
    }

    startTransition(() => {
      formAction(formData);
    });
  }

  const errorMessage =
    clientError ?? (state?.success === false ? state.error : null);

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="mx-auto mt-5 flex w-full max-w-md flex-col gap-3 px-4 sm:mt-6 sm:px-0"
      noValidate
    >
      <label className="sr-only" htmlFor="name">
        Name
      </label>
      <input
        id="name"
        name="name"
        type="text"
        required
        autoComplete="name"
        placeholder="Name"
        disabled={pending}
        className="w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-3 text-base text-white placeholder:text-white/40 outline-none transition focus:border-[var(--input-focus)] disabled:opacity-60"
      />

      <label className="sr-only" htmlFor="email">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="Email"
        disabled={pending}
        className="w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-3 text-base text-white placeholder:text-white/40 outline-none transition focus:border-[var(--input-focus)] disabled:opacity-60"
      />

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-white px-4 py-3 text-base font-medium text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Submitting…" : "Join waitlist"}
      </button>

      <div
        className="min-h-6 text-center text-sm"
        role="status"
        aria-live="polite"
      >
        {showSuccess && !clientError && (
          <p className="text-emerald-400">You&apos;re on the list!</p>
        )}
        {errorMessage && <p className="text-red-400">{errorMessage}</p>}
      </div>

      {state?.debug && (
        <pre className="mt-2 max-h-48 overflow-auto rounded-lg border border-white/20 bg-black/60 p-3 text-left text-[11px] leading-4 text-amber-200 whitespace-pre-wrap break-all">
          {JSON.stringify(state.debug, null, 2)}
        </pre>
      )}
    </form>
  );
}
