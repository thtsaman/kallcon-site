import JunoBadge from "@/components/JunoBadge";
import SignupForm from "@/components/SignupForm";

export default function Home() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-black text-white">
      <div className="hero-glow" aria-hidden="true" />

      <header className="relative z-10 px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12">
        <p className="text-lg font-semibold tracking-tight sm:text-xl">
          Kallcon.
        </p>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-16 pt-10 text-center sm:px-8 sm:pb-20 sm:pt-6">
        <JunoBadge />

        <h1 className="mt-6 whitespace-nowrap text-[clamp(1.35rem,6.8vw,4.25rem)] font-semibold leading-[1.1] tracking-tight sm:mt-8">
          Your number.  Your rules.
        </h1>

        <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--muted)] sm:mt-4 sm:text-md">
        We're building privacy-first calling App for Everyone.
        </p>

        <div className="mt-10 flex w-full max-w-sm items-center gap-3 px-4 sm:mt-12 sm:px-0">
          <span className="h-px flex-1 bg-white/20" aria-hidden />
          <p className="shrink-0 text-xs font-normal tracking-wide text-white/45">
            Join our waiting list!
          </p>
          <span className="h-px flex-1 bg-white/20" aria-hidden />
        </div>

        <SignupForm />
      </main>

      <footer className="relative z-10 flex items-center justify-between gap-4 px-5 pb-6 sm:px-8 sm:pb-8 lg:px-12">
        <p className="text-xs text-white/50 sm:text-sm">
          © 2026 Kallcon. All rights reserved.
        </p>
        <a
          href="https://www.linkedin.com/company/kallcon/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Kallcon on LinkedIn"
          className="text-white transition-opacity hover:opacity-70"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-4 sm:size-6"
            aria-hidden="true"
          >
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </a>
      </footer>
    </div>
  );
}
