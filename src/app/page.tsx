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

        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:mt-8 sm:text-5xl md:text-6xl lg:text-[4.25rem]">
          Your Number Your Rules
        </h1>

        <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--muted)] sm:mt-6 sm:text-lg">
          Verify your business identity and mask your personal number
          <br className="hidden sm:block" /> on calls without sharing your
          private contact details.
        </p>

        <p className="mt-10 text-xl font-medium tracking-tight text-white/90 sm:mt-12 sm:text-2xl">
          Join our waiting list!
        </p>

        <SignupForm />
      </main>

      <footer className="relative z-10 px-5 pb-6 sm:px-8 sm:pb-8 lg:px-12">
        <p className="text-xs text-white/50 sm:text-sm">
          © 2026 Kallcon. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
