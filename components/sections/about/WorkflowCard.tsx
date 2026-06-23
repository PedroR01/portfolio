import type { WorkflowStep } from "@/interfaces/About-Interface";

export function WorkflowCard({ title, description, icon: Icon }: WorkflowStep) {
  return (
    <div className="workflow-card flex flex-col gap-3 p-5 md:p-6 bg-background/70 border border-white/10 backdrop-blur-md rounded-2xl">
      <div className="flex items-center gap-3">
        <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-accent-foreground">
          <Icon size={20} strokeWidth={1.75} aria-hidden />
        </span>
        <h3 className="font-clash-display text-lg md:text-xl text-title">
          {title}
        </h3>
      </div>
      <p className="font-archivo text-sm text-paragraph leading-relaxed">
        {description}
      </p>
    </div>
  );
}
