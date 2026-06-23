"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRightIcon, DownloadIcon } from "lucide-react";
import Waves from "@/components/effects/Waves";
import CursorSpotlight from "../effects/Cursor-Spotlight";

function setupHeroMouseParallax() {
  const xTo = gsap.quickTo(".hero-content", "x", {
    duration: 0.3,
    ease: "power3.out",
  });
  const yTo = gsap.quickTo(".hero-content", "y", {
    duration: 0.3,
    ease: "power3.out",
  });

  let raf = 0;

  const onMove = (event: MouseEvent) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const x = (event.clientX / window.innerWidth - 0.5) * 8;
      const y = (event.clientY / window.innerHeight - 0.5) * 8;
      xTo(x);
      yTo(y);
    });
  };

  window.addEventListener("mousemove", onMove, { passive: true });

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("mousemove", onMove);
  };
}

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useGSAP(() => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=60%",
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      })
      .to(".hero-section", { y: -60, opacity: 0.85, ease: "none" }, 0)
      .to(".hero-text-layer", { y: -40 }, 0)
      .to(".hero-wrapper", { opacity: 0.6 }, 0);
  }, []);

  useEffect(() => setupHeroMouseParallax(), []);

  useGSAP(
    () => {
      const ctaElement = ctaRef.current;
      if (!ctaElement) return;

      gsap
        .timeline()
        .from(".hero-greeting", {
          y: 32,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        })
        .from(
          ".hero-title span",
          {
            y: 80,
            opacity: 0,
            stagger: 0.06,
            duration: 1,
            ease: "power4.out",
          },
          "<=0.2",
        )
        .from(".hero-text", { y: 30, opacity: 0, duration: 0.7 }, "-=0.5")
        .fromTo(
          ctaElement,
          { opacity: 0, scale: 0.9, immediateRender: false },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.7)",
            onComplete: () => {
              if (ctaRef.current) {
                gsap.set(ctaRef.current, { clearProps: "opacity,transform" });
              }
            },
          },
          "-=0.4",
        )
        .from(".hero-socials-layer", { y: 16, opacity: 0, duration: 0.5 }, "-=0.3");
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen overflow-hidden z-20 hero-section"
      id="hero"
    >
      <Waves
        lineColor="#2b8a6e"
        backgroundColor="transparent"
        waveSpeedX={0.02}
        waveSpeedY={0.04}
        waveAmpX={30}
        waveAmpY={40}
        friction={0.62}
        tension={0.025}
        maxCursorMove={80}
        xGap={10}
        yGap={30}
      />

      <CursorSpotlight containerRef={heroRef} />

      <div className="pointer-events-none absolute inset-0 z-4 bg-transparent" />

      <div className="absolute inset-0 z-10 flex items-end hero-wrapper hero-content">
        <div className="w-full px-8 md:px-12 lg:px-16 pb-10 md:pb-14 hero-text-layer">
          <p className="cursor-default hero-greeting font-archivo text-xs md:text-sm tracking-[0.2em] uppercase text-zinc-500 mb-4">
            👋 Hola, soy Pedro
          </p>

          <h1 className="cursor-default hero-title font-clash-display font-bold text-title leading-[0.9] text-[clamp(3.5rem,8vw,7.5rem)] mb-6 max-w-[14ch]">
            {"Diseñador y Desarrollador".split(" ").map((word, index) => (
              <span key={index} className="inline-block mr-[0.2em]">
                {word}
              </span>
            ))}
          </h1>

          <p className="cursor-default hero-text font-archivo font-light text-zinc-400 text-base md:text-lg max-w-md mb-8">
            Desarrollo software, aplicaciones web y videojuegos con enfoque en
            arquitectura sólida, decisiones justificadas y soluciones que
            realmente impactan.
          </p>

          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <a
              ref={ctaRef}
              href="#contact"
              className="hero-cta inline-block px-6 py-3 transition-all duration-200 transform active:scale-75 rounded-lg bg-accent-btn hover:bg-accent-btn-hover active:bg-accent-btn-active relative overflow-hidden font-archivo font-normal border-accent-foreground border-2 shadow-[0_5px_50px_-2px_rgba(11,210,150,0.2)]"
            >
              Conversemos
            </a>
            <a
              href="https://drive.google.com/uc?export=download&id=1-Ws7Gf2SF0etYzZuAw4LKRWk2ol4gHZL"
              download
              className="hero-cta px-6 py-3 transition-all duration-200 transform active:scale-75 rounded-lg hover:border-accent-btn-hover hover:text-accent-btn-hover active:bg-accent-btn-active relative overflow-hidden font-archivo font-normal border-accent-foreground border-2 shadow-[0_5px_50px_-2px_rgba(11,210,150,0.2)] flex items-center gap-3"
            >
              <DownloadIcon size={16} /> CV
            </a>

            <ul className="hero-socials-layer font-archivo flex gap-5 ml-2">
              <li>
                <a
                  href="https://github.com/PedroR01"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-paragraph hover:underline hover:text-accent-foreground active:text-accent-foreground transition-colors duration-200 text-sm"
                >
                  Github
                  <ArrowUpRightIcon
                    className="inline-block ml-1 mb-1"
                    size={14}
                  />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/robinetpedro/"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-paragraph hover:underline hover:text-accent-foreground active:text-accent-foreground transition-colors duration-200 text-sm"
                >
                  LinkedIn
                  <ArrowUpRightIcon
                    className="inline-block ml-1 mb-1"
                    size={14}
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
