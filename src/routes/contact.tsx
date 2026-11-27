import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageIntro } from "@/components/site/Section";
import { pageHead, profile } from "@/lib/profile";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Get in touch with a BBA student at JECRC University, Jaipur, for projects, internships or collaboration.", "/contact"),
  component: Contact,
});

const field = "mt-2 w-full rounded-md border border-input bg-card px-4 py-3 outline-hidden transition-colors focus:border-ring";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  return (
    <>
      <PageIntro index="06" eyebrow="Contact" title="Let's talk." >
        Internships, college projects, or just a hello — I'd like to hear from you.
      </PageIntro>
      <section className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1fr_1.4fr]">
        <dl className="space-y-6">
          {[["Email", profile.email, `mailto:${profile.email}`], ["Phone", profile.phone, `tel:${profile.phone}`], ["LinkedIn", "View profile", profile.linkedin]].map(([k, v, h]) => (
            <div key={k}><dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{k}</dt><dd><a href={h} className="link-line font-display text-2xl text-primary">{v}</a></dd></div>
          ))}
          <div><dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Based in</dt><dd className="font-display text-2xl text-primary">{profile.city}</dd></div>
        </dl>
        <form onSubmit={submit} className="space-y-5 rounded-xl border border-border bg-secondary/40 p-7">
          <label className="block text-sm font-medium text-primary">Your name<input required value={form.name} onChange={set("name")} className={field} /></label>
          <label className="block text-sm font-medium text-primary">Your email<input required type="email" value={form.email} onChange={set("email")} className={field} /></label>
          <label className="block text-sm font-medium text-primary">Message<textarea required rows={5} value={form.message} onChange={set("message")} className={field} /></label>
          <button type="submit" className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">Send message</button>
          <p className="text-xs text-muted-foreground">Opens your email app with the message filled in.</p>
        </form>
      </section>
    </>
  );
}
