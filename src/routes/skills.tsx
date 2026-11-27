import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Section";
import { pageHead, skills } from "@/lib/profile";

export const Route = createFileRoute("/skills")({
  head: () => pageHead("Business & Management Skills", "Business, management, digital literacy and entrepreneurship skills a first-semester BBA student is building.", "/skills"),
  component: Skills,
});

function Skills() {
  return (
    <>
      <PageIntro index="03" eyebrow="Skills" title="Business and management skills I'm building.">
        An honest picture — most of these I'm learning right now in my first semester.
      </PageIntro>
      <div className="mx-auto grid max-w-6xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <article key={s.group} className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-lg">
            <h2 className="text-2xl text-primary">{s.group}</h2>
            <p className="mt-1 text-xs uppercase tracking-[0.15em] text-lavender">{s.status}</p>
            <ul className="mt-5 space-y-2 text-sm text-foreground/80">
              {s.items.map((i) => <li key={i} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-lavender" />{i}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
