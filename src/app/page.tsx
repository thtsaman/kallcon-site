import Image from "next/image";
import Image13 from "../../public/images/image 13.png";
import Image18 from "../../public/images/image 18.png";
import Image21 from "../../public/images/image 21.png";
import Image20 from "../../public/images/image 20.png";
import Image22 from "../../public/images/image 22.png";
import Image19 from "../../public/images/image 19.png";
import Image23 from "../../public/images/image 23.png";

// Section 3 CTA and Footer Illustrations
import Image66 from "../../public/images/image 66.png";
import Image65 from "../../public/images/image 65.png";
import Image67 from "../../public/images/image 67.png";
import ImageBall from "../../public/images/juno 2.png";

const features = [
  {
    id: "simple",
    title: "Simple",
    image: Image18,
    boldText: "Kallcon",
    restText: " is so simple you already know how to call someone.",
  },
  {
    id: "private",
    title: "Private",
    image: Image21,
    boldText: "Kallcon",
    restText: " does not reveal your number while calling.",
  },
  {
    id: "protected",
    title: "Protected",
    image: Image20,
    boldText: "Kallcon",
    restText: " lets you identify callers and block spams.",
  },
  {
    id: "controlled",
    title: "Controlled",
    image: Image22,
    boldText: "Kallcon",
    restText: " lets you decide who and to whom you want to share your number.",
  },
  {
    id: "multi-functional",
    title: "Multi-functional",
    image: Image19,
    boldText: "Kallcon",
    restText: " lets you can manage multiple numbers, tells you call status, supports video calls and many more.",
  },
  {
    id: "hustle-free",
    title: "Hustle-free",
    image: Image23,
    boldText: "Kallcon",
    restText: " in Kallcon you can call over network and internet both, schedule calls and touch to share contact details.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black font-sans flex flex-col justify-between selection:bg-black selection:text-white">
      {/* Top Header Navigation */}
      <header className="w-full max-w-7xl mx-auto px-6 pt-6 sm:px-10 sm:pt-8 flex items-center justify-between">
        <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black">
          Kallcon.
        </span>
        <button className="hidden sm:inline-flex items-center justify-center bg-black text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-neutral-800 transition-colors cursor-pointer">
          Download Now
        </button>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12 text-center max-w-5xl mx-auto w-full">
        {/* Character Illustration */}
        <div className="mb-4 sm:mb-2 md:mb-1 md:mt-4 w-36 sm:w-44 md:w-52 flex justify-center">
          <Image
            src={Image13}
            alt="Kallcon Mascot Illustration"
            priority
            className="w-auto h-auto object-contain"
          />
        </div>

        {/* Product Statement: Calling 2.0 is here */}
        <div className="flex items-baseline justify-center gap-2 sm:gap-3 md:gap-4 my-1 sm:my-2">
          <span className="text-xl sm:text-3xl md:text-4xl font-semibold text-neutral-400">
            Calling
          </span>
          <span className="text-6xl sm:text-8xl md:text-9xl font-extrabold text-black tracking-tight leading-none">
            2.0
          </span>
          <span className="text-xl sm:text-3xl md:text-4xl font-semibold text-neutral-400">
            is here
          </span>
        </div>

        {/* Tagline */}
        <p className="text-lg sm:text-2xl md:text-3xl font-bold text-black mt-2 sm:mt-3 mb-6 sm:mb-8">
          Your number. Your rules.
        </p>

        {/* App Store Badges */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
          {/* App Store Button */}
          <a
            href="#"
            className="w-[185px] sm:w-[170px] h-[48px] bg-black text-white rounded-full flex items-center justify-center gap-2.5 px-5 hover:bg-neutral-800 transition-colors shadow-sm"
          >
            <svg
              className="w-6 h-6 fill-current shrink-0 -mt-0.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.66-.8 1.11-1.92.99-3.04-.96.04-2.12.64-2.8 1.44-.61.71-1.14 1.86-.99 2.96 1.07.08 2.14-.56 2.8-1.36z" />
            </svg>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[9px] uppercase tracking-wider font-normal text-neutral-300">
                Download on the
              </span>
              <span className="text-[14px] font-semibold text-white tracking-tight mt-0.5">
                App Store
              </span>
            </div>
          </a>

          {/* Google Play Button */}
          <a
            href="#"
            className="w-[185px] sm:w-[170px] h-[48px] bg-white text-black border border-neutral-300 rounded-full flex items-center justify-center gap-2.5 px-5 hover:bg-neutral-50 transition-colors shadow-sm"
          >
            <svg
              className="w-5 h-5 shrink-0"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="#EA4335"
                d="M3.609 1.814L13.792 12 3.61 22.186c-.36-.264-.587-.694-.587-1.2v-17.97c0-.507.227-.937.587-1.202z"
              />
              <path
                fill="#FBBC04"
                d="M17.135 8.657l-3.343 3.343 3.343 3.343 3.784-2.15c.667-.38.667-1.996 0-2.375l-3.784-2.161z"
              />
              <path
                fill="#4285F4"
                d="M3.609 1.814l10.183 10.186 3.343-3.343-11.455-6.52c-.628-.358-1.378-.323-2.071.677z"
              />
              <path
                fill="#34A853"
                d="M3.609 22.186c.693 1 1.443 1.035 2.071.677l11.455-6.52-3.343-3.343-10.183 10.186z"
              />
            </svg>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[9px] uppercase tracking-wider font-semibold text-neutral-500">
                Get it on
              </span>
              <span className="text-[14px] font-bold text-black tracking-tight mt-0.5">
                Google Play
              </span>
            </div>
          </a>
        </div>
      </main>

      {/* Features Section */}
      <section className="w-full max-w-6xl mx-auto px-6 py-16 sm:py-24 text-center">
        {/* Section Heading */}
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight mb-12 sm:mb-20 whitespace-normal md:whitespace-nowrap max-w-4xl mx-auto">
          &ldquo;Everything calling should&apos;ve always been&rdquo;
        </h2>

        {/* Features Grid: 1 column on mobile, 3 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-14 sm:gap-y-16 gap-x-10 md:gap-x-12 lg:gap-x-16 items-start">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex flex-col items-center text-center max-w-xs mx-auto w-full"
            >
              {/* Illustration Area */}
              <div className="h-32 sm:h-36 w-full flex items-center justify-center mb-4 sm:mb-5">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  className="max-h-full w-auto object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-2 tracking-tight">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                <span className="font-bold text-black">{feature.boldText}</span>
                {feature.restText}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 1: BLACK CTA AREA */}
      <section className="w-full bg-black text-white relative overflow-hidden py-16 lg:py-24 px-6 sm:px-12 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-between relative z-10 gap-12 lg:gap-8">
          {/* LEFT CONTENT CONTAINER */}
          <div className="flex flex-col items-start text-left max-w-lg w-full relative z-10">
            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              Meet your <br />
              calling partner.
            </h2>

            {/* Supporting Text Row with 66.png */}
            <div className="flex items-center gap-3 mb-8 relative">
              <Image
                src={Image66}
                alt="Ghost Character"
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain shrink-0"
              />
              <p className="text-sm sm:text-base text-neutral-300 font-normal leading-snug">
                Need caller’s history? forget when your meeting is?
              </p>
            </div>

            {/* Ask Juno Composition Container (Ask Juno Button + 65.png Overlap) */}
            <div className="relative inline-flex items-center self-end lg:self-start">
              {/* Ask Juno Pill Button */}
              <button className="relative z-20 bg-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-neutral-100 transition-colors shadow-md cursor-pointer flex items-center gap-1">
                <span className="text-black font-bold">Ask</span>
                <span className="text-orange-500 font-bold">Juno</span>
              </button>

              {/* 65.png Character positioned directly behind/overlapping right edge of Ask Juno button */}
              <div className="relative z-10 -ml-5 w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 flex items-center">
                <Image
                  src={Image65}
                  alt="Character emerging behind Ask Juno"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* RIGHT CAT COMPOSITION CONTAINER (67.png Cat + image.png Colored Dots) */}
          <div className="relative w-full lg:w-auto flex justify-center lg:justify-end items-end shrink-0 mt-8 lg:mt-0">
            <div className="relative w-64 sm:w-80 md:w-96 lg:w-[440px] flex flex-col items-center">
              {/* juno 2.png: Juno AI asset positioned top-left above cat's pointing line */}
              <div className="absolute -top-8 sm:-top-11 lg:-top-14 left-[18%] -translate-x-1/2 z-20 w-10 sm:w-14 lg:w-16">
                <Image
                  src={ImageBall}
                  alt="Juno AI asset"
                  className="w-full h-auto object-contain"
                />
              </div>
              {/* 67.png: Large Cat Illustration */}
              <Image
                src={Image67}
                alt="Large Cat illustration"
                priority
                className="w-full h-auto object-contain relative z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHITE FOOTER SECTION */}
      <footer className="w-full bg-white text-black pt-12 pb-8 sm:pt-16 sm:pb-12 px-6 sm:px-12 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col justify-between">
          {/* Top Footer Area */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-10 md:gap-8 pb-12 sm:pb-16 text-left">
            {/* Left Column: Brand & Description */}
            <div className="max-w-sm flex flex-col gap-3">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black">
                Kallcon.
              </span>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                <span className="font-bold text-black">Kallcon</span> is a privacy-first calling app that primarily focus on privacy of user and protects them from frauds and spams and unwanted calls.
              </p>
            </div>

            {/* Center Section: Links Grid */}
            <div className="grid grid-cols-2 gap-y-3 gap-x-8 text-xs sm:text-sm font-semibold text-black">
              <div>
                <a href="#" className="hover:underline transition-all">
                  Terms and Conditions
                </a>
              </div>
              <div>
                <a href="#" className="hover:underline transition-all">
                  Contact Us
                </a>
              </div>
              <div>
                <a href="#" className="hover:underline transition-all">
                  Privacy Policy
                </a>
              </div>
              <div>
                <a href="#" className="hover:underline transition-all">
                  Careers
                </a>
              </div>
              <div className="col-span-2">
                <a href="#" className="hover:underline transition-all">
                  Usage of data
                </a>
              </div>
            </div>

            {/* Right Column: Contact Info */}
            <div className="flex flex-col gap-2 text-xs sm:text-sm font-semibold text-black md:text-right">
              <a href="mailto:contact@kallcon.com" className="hover:underline">
                contact@kallcon.com
              </a>
              <a href="tel:+919477561653" className="hover:underline">
                +91 9477561653
              </a>
            </div>
          </div>

          {/* Bottom Footer Row with Horizontal Divider */}
          <div className="pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            {/* Copyright Text */}
            <p className="text-center sm:text-left text-[11px] sm:text-xs font-semibold text-neutral-800">
              Copyright &copy; 2026 Kallcon Technologies Private Limited. All rights reserved. Kallcon is a brand of Kallcon Technologies Private Limited.
            </p>

            {/* Social Media Icons (YouTube, Instagram, LinkedIn) */}
            <div className="flex items-center gap-4 shrink-0">
              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-black hover:opacity-70 transition-opacity"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/kallconforusers"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-black hover:opacity-70 transition-opacity"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/kallcon/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-black hover:opacity-70 transition-opacity"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
