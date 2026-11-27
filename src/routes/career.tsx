import { createFileRoute } from "@tanstack/react-router";
import { Download, Linkedin } from "lucide-react";
import { PageIntro } from "@/components/site/Section";
import { objectives, pageHead, profile } from "@/lib/profile";

export const Route = createFileRoute("/career")({
  head: () => pageHead("Career Objectives, Résumé & LinkedIn", "Career goals of a BBA student at JECRC University, Jaipur, with résumé download and LinkedIn profile.", "/career"),
  component: Career,
});

function Career() {
  return (
    <>
      <PageIntro index="05" eyebrow="Career" title="Where I'm heading." />
      <section className="mx-auto grid max-w-6xl gap-5 px-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-7">
          <h2 className="text-2xl text-primary">During my BBA</h2>
          <p className="mt-3 text-muted-foreground">{objectives.short}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-7">
          <h2 className="text-2xl text-primary">After graduation</h2>
          <p className="mt-3 text-muted-foreground">{objectives.long}</p>
        </div>
        <div className="md:col-span-2 flex flex-wrap gap-2">
          {objectives.focus.map((f) => <span key={f} className="rounded-full border border-lavender px-4 py-1.5 text-sm text-primary">{f}</span>)}
        </div>
      </section>
      <section className="mx-auto mt-16 grid max-w-6xl gap-5 px-6 md:grid-cols-2">
        <div id="resume" className="rounded-xl bg-primary p-8 text-primary-foreground">
          <h2 className="text-3xl">Résumé</h2>
          <p className="mt-2 text-primary-foreground/70">A one-page PDF with my education and skills.</p>
          <a href={profile.resumeUrl} download className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary"><Download className="size-4" /> Download résumé</a>
        </div>
        <div id="linkedin" className="rounded-xl border border-border bg-lavender-soft/60 p-8">
          <h2 className="text-3xl text-primary">LinkedIn</h2>
          <p className="mt-2 text-muted-foreground">Follow my progress and connect with me professionally.</p>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"><Linkedin className="size-4" /> View LinkedIn profile</a>
        </div>
      </section>
    </>
  );
}
