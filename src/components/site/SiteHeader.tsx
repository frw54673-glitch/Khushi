import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "@/lib/profile";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-full bg-primary font-display text-sm text-primary-foreground">{profile.initials}</span>
          <span className="hidden text-sm leading-tight sm:block">
            <span className="block font-semibold text-primary">{profile.name}</span>
            <span className="block text-xs text-muted-foreground">BBA · JECRC University</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-primary data-[status=active]:bg-secondary data-[status=active]:text-primary">
              {n.label}
            </Link>
          ))}
        </nav>
        <a href={profile.resumeUrl} download className="hidden rounded-full border border-primary px-4 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground lg:inline-block">Résumé</a>
        <button className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X className="size-6 text-primary" /> : <Menu className="size-6 text-primary" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-6 py-4 lg:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }}
              className="block border-b border-border/60 py-3 font-display text-xl text-primary data-[status=active]:text-lavender">
              {n.label}
            </Link>
          ))}
          <a href={profile.resumeUrl} download className="mt-4 inline-block text-sm font-semibold text-primary underline">Download résumé</a>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl">{profile.name}</p>
          <p className="mt-2 max-w-sm text-sm text-primary-foreground/70">{profile.course}, {profile.semester} — {profile.university}.</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-primary-foreground/50">Pages</p>
          {nav.map((n) => <Link key={n.to} to={n.to} className="link-line block w-fit py-1 text-primary-foreground/85">{n.label}</Link>)}
        </div>
        <div className="text-sm">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-primary-foreground/50">Elsewhere</p>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-line block w-fit py-1">LinkedIn</a>
          <a href={`mailto:${profile.email}`} className="link-line block w-fit py-1">Email</a>
          <a href={profile.resumeUrl} download className="link-line block w-fit py-1">Résumé (PDF)</a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-5 text-center text-xs text-primary-foreground/50">© {new Date().getFullYear()} {profile.name}. Built during my first semester at JECRC.</div>
    </footer>
  );
}
