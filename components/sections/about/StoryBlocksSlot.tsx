import type { StoryBlock } from "@/interfaces/About-Interface";

const STORY_BODY_CLASS =
  "font-archivo text-zinc-300 text-lg md:text-xl leading-relaxed";
const STORY_HIGHLIGHT_CLASS =
  "font-archivo text-emerald-600 font-semibold  text-lg md:text-xl";

function renderStoryBlock(block: StoryBlock, keyPrefix: string) {
  let wordIndex = 0;

  return block.flatMap((segment, segmentIndex) =>
    segment.text.split(" ").map((word) => {
      if (!word) return null;

      const currentIndex = wordIndex++;
      const wordClass = segment.highlight
        ? STORY_HIGHLIGHT_CLASS
        : STORY_BODY_CLASS;

      return (
        <span
          key={`${keyPrefix}-${segmentIndex}-${currentIndex}`}
          className={`story-word ${wordClass} inline-block will-change-[opacity,transform] `}
        >
          {word}&nbsp;
        </span>
      );
    }),
  );
}

interface StoryBlocksSlotProps {
  blocks: StoryBlock[];
}

export function StoryBlocksSlot({ blocks }: StoryBlocksSlotProps) {
  return (
    <div className="story-blocks-slot relative w-full mt-[8vh] min-h-48  overflow-hidden">
      {blocks.map((block, blockIndex) => (
        <p
          key={blockIndex}
          className={`story-block-${blockIndex} absolute inset-x-0 top-0 leading-relaxed will-change-[opacity,transform]`}
        >
          {renderStoryBlock(block, `story-${blockIndex}`)}
        </p>
      ))}
    </div>
  );
}
