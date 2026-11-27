import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Download } from "lucide-react";
import { pageHead, profile, nav } from "@/lib/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead("Home", "Khushi Yadav — first-semester BBA student at JECRC University, Jaipur. Leadership, communication, entrepreneurship and career goals.", "/"),
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        jobTitle: "BBA Student",
        address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "JECRC University" },
        knowsLanguage: ["Hindi", "English"],
      }),
    }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pt-16 pb-20 md:grid-cols-[1.4fr_1fr] md:pt-28">
        <div className="rise">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">BBA · {profile.semester} · {profile.city}</p>
          <h1 className="mt-6 text-5xl leading-[0.98] font-light text-primary md:text-7xl">
            Hello, I'm <em className="font-medium not-italic text-primary underline decoration-lavender decoration-4 underline-offset-8">{profile.name}</em>.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I'm studying {profile.course} at {profile.university}, learning how businesses are run — and how I might run one someday. {profile.tagline}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">Read about me <ArrowUpRight className="size-4" /></Link>
            <a href={profile.resumeUrl} download className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-secondary"><Download className="size-4" /> Résumé</a>
          </div>
        </div>
        <aside className="rise self-end rounded-xl border border-border bg-card p-7 [animation-delay:150ms]">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">At a glance</p>
          <dl className="mt-5 divide-y divide-border text-sm">
            {[["University", profile.university], ["Programme", "BBA"], ["Current", profile.semester], ["Batch", profile.batch], ["Achievement", "District badminton gold ×2"]].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium text-primary">{v}</dd></div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl text-primary md:text-4xl">Explore the portfolio</h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {nav.slice(1).map((n, i) => (
              <li key={n.to} className="bg-background">
                <Link to={n.to} className="group flex h-full items-start justify-between p-6 transition-colors hover:bg-card">
                  <span><span className="font-display text-sm text-lavender">0{i + 1}</span><span className="mt-2 block font-display text-2xl text-primary">{n.label}</span></span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
