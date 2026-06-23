import Image from "next/image";

export function PortraitBackground() {
  return (
    <div className="about-portrait-layer absolute inset-0 z-15 flex items-center justify-center pointer-events-none overflow-hidden">
      <div className="relative w-[min(45vw,360px)] h-[min(65vh,520px)]">
        <Image
          src="/img/hero-portrait.png"
          alt=""
          aria-hidden
          fill
          sizes="(max-width: 768px) 60vw, 40vw"
          className="object-cover object-[50%_10%] grayscale opacity-[0.12] blur-[2px] select-none pointer-events-none"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 90% at 50% 30%, black 20%, transparent 80%)",
          }}
        />
      </div>
    </div>
  );
}
