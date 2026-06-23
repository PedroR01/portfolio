import type { LucideIcon } from "lucide-react";

export interface StorySegment {
  text: string;
  highlight?: boolean;
}

export type StoryBlock = StorySegment[];

export interface WorkflowStep {
  title: string;
  description: string;
  icon: LucideIcon;
}
