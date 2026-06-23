"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { STORY_BLOCKS, WORKFLOW_STEPS, CLOSING_INTRO } from "@/data/about";
import { PortraitBackground } from "./about/PortraitBackground";
import { StoryBlocksSlot } from "./about/StoryBlocksSlot";
import { WorkflowCard } from "./about/WorkflowCard";

const STORY_WORD_STAGGER = 0.018;
const STORY_WORD_DURATION = 1.4;
const STORY_ENTER_OFFSET = 28;
const STORY_EXIT_DURATION = 0.18;
const STORY_EXIT_OFFSET = -56;
const STORY_HANDOFF_PAUSE = 0.08;

function getStoryBlockSelector(
  blockIndex: number,
  type: "words" | "container" = "words",
) {
  return type === "container"
    ? `.story-block-${blockIndex}`
    : `.story-block-${blockIndex} .story-word`;
}

function renderClosingWords(text: string) {
  return text.split(" ").map((word, index) => (
    <span
      key={`closing-${index}`}
      className="closing-word inline-block will-change-[opacity,transform]"
    >
      {word}&nbsp;
    </span>
  ));
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      gsap.set(
        [".about-title-layer", ".about-portrait-layer"],
        { opacity: 1, y: 0 },
      );
      gsap.set(".about-story-layer", { opacity: 0 });
      gsap.set(".story-word", { opacity: 0, y: STORY_ENTER_OFFSET });
      STORY_BLOCKS.forEach((_, blockIndex) => {
        gsap.set(getStoryBlockSelector(blockIndex, "container"), {
          opacity: blockIndex === 0 ? 1 : 0,
          y: 0,
        });
      });
      gsap.set(".closing-word", { opacity: 0, y: 20 });
      gsap.set(".workflow-card", { opacity: 0, y: 36 });
      gsap.set(".about-cta", { opacity: 0, y: 20 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=5600",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      timeline
        .to({}, { duration: 0.12 })
        .to([".about-title-layer", ".about-portrait-layer"], {
          opacity: 0,
          y: -48,
          ease: "power1.inOut",
          duration: 0.18,
        })
        .to(
          ".about-story-layer",
          { opacity: 1, ease: "power1.inOut", duration: 0.12 },
          "<0.04",
        );

      STORY_BLOCKS.forEach((_, blockIndex) => {
        const blockSelector = getStoryBlockSelector(blockIndex);
        const storyWordTween = {
          opacity: 1,
          y: 0,
          stagger: STORY_WORD_STAGGER,
          ease: "none" as const,
          duration: STORY_WORD_DURATION,
        };

        if (blockIndex === 0) {
          timeline.to(blockSelector, storyWordTween, "-=0.05");
          return;
        }

        const previousContainerSelector = getStoryBlockSelector(
          blockIndex - 1,
          "container",
        );
        const nextContainerSelector = getStoryBlockSelector(
          blockIndex,
          "container",
        );

        timeline
          .to(previousContainerSelector, {
            opacity: 0,
            y: STORY_EXIT_OFFSET,
            duration: STORY_EXIT_DURATION,
            ease: "power2.in",
          })
          .to({}, { duration: STORY_HANDOFF_PAUSE })
          .to(nextContainerSelector, { opacity: 1, duration: 0.01 })
          .to(blockSelector, storyWordTween);
      });

      timeline
        .to(
          ".closing-word",
          {
            opacity: 1,
            y: 0,
            stagger: 0.025,
            ease: "none",
            duration: 0.35,
          },
          "-=0.05",
        )
        .to(
          ".workflow-card",
          {
            opacity: 1,
            y: 0,
            stagger: 0.12,
            ease: "power2.out",
            duration: 0.28,
          },
          "-=0.02",
        )
        .to(
          ".about-cta",
          {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            duration: 0.28,
          },
          "-=0.05",
        );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen bg-black text-white overflow-hidden"
    >
      <PortraitBackground />

      <div className="about-title-layer absolute -mt-[50vh] inset-0 z-20 flex items-center justify-center pointer-events-none">
        <h2 className="font-clash-display text-[clamp(3rem,10vw,9rem)] text-title text-center leading-none px-6">
          SOBRE MÍ
        </h2>
      </div>

      <div className="about-story-layer relative z-10 w-full max-w-5xl mx-auto px-6 md:px-8 py-16 md:py-24 flex flex-col min-h-screen justify-center">
        <StoryBlocksSlot blocks={STORY_BLOCKS} />

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="font-archivo text-sm uppercase tracking-widest text-zinc-500 mb-4">
            {renderClosingWords(CLOSING_INTRO)}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
            {WORKFLOW_STEPS.map((step) => (
              <WorkflowCard key={step.title} {...step} />
            ))}
          </div>

          <a
            href="#contact"
            className="about-cta inline-block mt-8 px-6 py-3 transition-all duration-200 transform active:scale-75 rounded-lg bg-accent-btn hover:bg-accent-btn-hover active:bg-accent-btn-active relative overflow-hidden font-archivo font-normal border-accent-foreground border-2 shadow-[0_5px_50px_-2px_rgba(11,210,150,0.2)]"
          >
            ¡Empecemos YA!
          </a>
        </div>
      </div>
    </section>
  );
}
