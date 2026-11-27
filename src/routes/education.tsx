import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Section";
import { education, pageHead } from "@/lib/profile";

export const Route = createFileRoute("/education")({
  head: () => pageHead("Education", "Education of a BBA student at JECRC University, Jaipur — current programme and schooling.", "/education"),
  component: Education,
});

function Education() {
  return (
    <>
      <PageIntro index="02" eyebrow="Education" title="Where I've studied, and what I'm studying now." />
      <ol className="mx-auto max-w-6xl px-6">
        {education.map((e) => (
          <li key={e.title} className="grid gap-2 border-t border-border py-8 md:grid-cols-[12rem_1fr]">
            <p className="font-display text-lg text-lavender">{e.period}</p>
            <div>
              <h2 className="text-2xl text-primary md:text-3xl">{e.title}</h2>
              <p className="mt-1 font-medium text-foreground/80">{e.place}</p>
              <p className="mt-3 max-w-2xl text-muted-foreground">{e.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
