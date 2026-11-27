import type { ReactNode } from "react";

export function PageIntro({ index, eyebrow, title, children }: { index: string; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="rise mx-auto max-w-6xl px-6 pt-16 pb-10 md:pt-24">
      <div className="flex items-baseline gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        <span className="font-display text-base normal-case tracking-normal text-lavender">{index}</span>
        <span>{eyebrow}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] font-medium text-primary md:text-6xl">{title}</h1>
      {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</div>}
    </header>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="rounded-sm bg-lavender-soft/70 px-1 text-foreground/80">{children}</span>;
}
