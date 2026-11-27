import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Section";
import { pageHead, projects } from "@/lib/profile";

export const Route = createFileRoute("/projects")({
  head: () => pageHead("Academic Projects", "Academic and personal projects from the BBA programme at JECRC University, Jaipur.", "/projects"),
  component: Projects,
});

function Projects() {
  return (
    <>
      <PageIntro index="04" eyebrow="Academic projects" title="Assignments, case studies and things I've tried." />
      <div className="mx-auto max-w-6xl space-y-5 px-6">
        {projects.map((p, i) => (
          <article key={i} className="grid gap-6 rounded-xl border border-border bg-card p-7 md:grid-cols-[4rem_1fr_auto]">
            <span className="font-display text-4xl text-lavender">{String(i + 1).padStart(2, "0")}</span>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{p.course}</p>
              <h2 className="mt-1 text-2xl text-primary">{p.title}</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">{p.summary}</p>
            </div>
            <div className="flex flex-wrap content-start gap-2 md:justify-end">
              {p.tags.map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">{t}</span>)}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
