import Image from "next/image";

export default function JunoBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/90 backdrop-blur-sm">
      <Image
        src="/images/image.png"
        alt=""
        width={60}
        height={46}
        className="h-auto w-[22px] shrink-0"
        style={{ width: 22, height: "auto" }}
        aria-hidden
      />
      <span>Powered by Juno AI</span>
    </div>
  );
}
