import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Section";
import { achievements, pageHead, profile, strengths } from "@/lib/profile";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Me", "About a first-semester BBA student at JECRC University, Jaipur — background, interests and what drives them.", "/about"),
  component: About,
});

function About() {
  return (
    <>
      <PageIntro index="01" eyebrow="About me" title="A business student at the very start of the journey." />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1fr_2fr]">
        <figure>
          <img src="/khushi-photo.jpg" alt={`Portrait of ${profile.name}`} fetchPriority="high" width={540} height={675} className="aspect-[4/5] w-full rounded-xl border border-border object-cover" />
          <figcaption className="mt-3 font-display text-lg italic text-lavender">{profile.motto}</figcaption>
        </figure>
        <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
          <blockquote className="border-l-2 border-lavender pl-5 font-display text-2xl text-primary">"{profile.tagline}"</blockquote>
          <div className="grid gap-8 pt-4 text-base sm:grid-cols-2">
            <List title="Key strengths" items={strengths} />
            <List title="Activities & achievements" items={achievements} />
            <List title="Languages" items={profile.languages} />
            <List title="Interests" items={profile.interests} />
          </div>
          <Link to="/education" className="link-line inline-block text-base font-semibold text-primary">Next: Education →</Link>
        </div>
      </section>
    </>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-xl text-primary">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {items.map((i) => <li key={i} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-lavender" />{i}</li>)}
      </ul>
    </div>
  );
}
