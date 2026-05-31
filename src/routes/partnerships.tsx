import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { NavCartButton } from "@/lib/cart";
import { hero, research, systems } from "@/lib/catalog";
import { api } from "@/lib/api";

export const Route = createFileRoute("/partnerships")({
  head: () => ({
    meta: [
      { title: "Partnerships — DravTech | Work With Us" },
      { name: "description", content: "Partner with DravTech — founded at Chuka University, Kenya. Strategic partners, research collaborators, sponsors and career opportunities. Building Africa's digital future." },
      { name: "robots", content: "index, follow" },
      { property: "og:url",         content: (import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "") + "/partnerships" },
      { property: "og:title",       content: "Partnerships — DravTech | Work With Us" },
      { property: "og:description", content: "Partner with DravTech — founded at Chuka University, Kenya. Strategic partners, research collaborators, sponsors and career opportunities." },
      { name: "twitter:title",       content: "Partnerships — DravTech | Work With Us" },
      { name: "twitter:description", content: "Partner with DravTech — founded at Chuka University, Kenya. Strategic partners, research collaborators, sponsors and career opportunities." },
    ],
    links: [
      { rel: "canonical", href: (import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "") + "/partnerships" },
    ],
  }),
  component: Partnerships,
});

const PILLARS = [
  { tag: "01", title: "Ideas → Reality",  desc: "We turn raw ideas into shipped products — websites, ecommerce stores, internal systems and research-backed strategy." },
  { tag: "02", title: "Innovation First", desc: "Every site, system and study we ship carries a grip of innovation — modern stacks, AI where it matters, measurable outcomes." },
  { tag: "03", title: "Long-Term Support",desc: "We don't disappear after launch. Maintenance, training, mentorship and partner programs keep your team moving." },
  { tag: "04", title: "Give Back",        desc: "We mentor students, contribute open-source, and run pro-bono builds for community projects across Africa." },
];

const KINDS = [
  { name: "Strategic Partners",  desc: "Operators, banks, telcos and platforms co-building products with us at scale.",            kind: "STRATEGIC" },
  { name: "Research Partners",   desc: "Universities, NGOs and policy groups working with us on innovation studies for Africa.",   kind: "RESEARCH" },
  { name: "Sponsorships",        desc: "Back hackathons, student builds and DravTech innovation labs at Chuka and beyond.",        kind: "SPONSOR" },
  { name: "Careers & Jobs",      desc: "Engineers, designers, researchers and interns — full-time, part-time and project-based.", kind: "CAREER" },
];

const KIND_MAP: Record<string, string> = {
  "Strategic Partnership": "STRATEGIC",
  "Research Partnership":  "RESEARCH",
  "Sponsorship":           "SPONSOR",
  "Career / Job":          "CAREER",
  "Internship":            "CAREER",
  "Other":                 "OTHER",
};

function Partnerships() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200">
        <div className="px-6 lg:px-16 py-5 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-baseline gap-2">
            <span className="text-3xl font-black italic tracking-tighter text-red-600 leading-none">DRav</span>
            <span className="bg-black text-white text-xs font-bold px-2 py-1 italic">TECH</span>
          </Link>
          <div className="flex items-center gap-3">
            <NavCartButton tone="light" />
            <Link to="/" className="text-xs font-bold tracking-widest text-neutral-700 hover:text-red-600">← BACK HOME</Link>
          </div>
        </div>
        <nav className="bg-neutral-900 text-white">
          <ul className="flex flex-wrap items-center justify-center lg:justify-end gap-x-6 gap-y-1 px-6 lg:px-12 py-3 text-xs font-bold tracking-widest">
            <li><Link to="/" className="hover:text-red-500">HOME</Link></li>
            <li><a href="#partners" className="hover:text-red-500">PARTNERS</a></li>
            <li><a href="#why" className="hover:text-red-500">WHY US</a></li>
            <li><a href="#kinds" className="hover:text-red-500">OPPORTUNITIES</a></li>
            <li><a href="#jobs" className="hover:text-red-500">JOBS</a></li>
            <li><a href="#apply" className="text-red-500 hover:text-red-400">APPLY</a></li>
          </ul>
        </nav>
        <div className="h-2 bg-red-600" />
      </header>

      {/* Hero */}
      <section className="relative">
        <img src={hero} alt="DravTech partnerships" className="h-[62vh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />
        <div className="absolute inset-0 flex items-center px-6 lg:px-20">
          <div className="max-w-3xl">
            <p className="text-red-500 text-xs tracking-[0.4em] font-bold">PARTNERSHIPS</p>
            <h1 className="mt-3 text-white text-4xl sm:text-6xl font-light tracking-[0.1em] leading-tight">
              BUILD THE FUTURE <br /><span className="text-red-500">WITH DRAVTECH</span>
            </h1>
            <p className="mt-6 text-neutral-200 max-w-xl leading-relaxed">
              Founded at <span className="text-red-400 font-semibold">Chuka University</span>, DravTech grew into one of the region's most trusted product, systems and research studios.
            </p>
            <a href="#apply" className="inline-block mt-8 text-white tracking-widest text-sm border-b-2 border-red-600 pb-1 hover:text-red-500">Become a Partner →</a>
          </div>
        </div>
        <div className="h-2 bg-red-600" />
      </section>

      {/* Why us */}
      <section id="why" className="px-6 lg:px-16 py-24 bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-12 items-start">
          <div>
            <p className="text-red-600 text-xs tracking-[0.4em] font-bold">WHY DRAVTECH</p>
            <h2 className="mt-3 text-3xl lg:text-5xl font-light tracking-wide leading-tight">FROM A LECTURE HALL <br />TO <span className="text-red-600">AFRICA &amp; BEYOND</span></h2>
            <div className="mt-6 h-[2px] w-16 bg-red-600" />
            <p className="mt-6 text-neutral-700 leading-relaxed">DravTech was founded at Chuka University by a small team obsessed with turning ideas into reality. Today we stand among the best — building websites, ecommerce, custom systems and research projects that carry a deep grip of innovation.</p>
            <ul className="mt-6 space-y-2 text-sm text-neutral-700">
              <li>• Innovation embedded in every website, system and study we ship</li>
              <li>• Ongoing research &amp; R&amp;D programs open to partners</li>
              <li>• Mentorship, internships and give-back work in our communities</li>
              <li>• Long-term support — we stay after launch</li>
            </ul>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-neutral-200 border border-neutral-200">
            {PILLARS.map((p) => (
              <div key={p.tag} className="bg-white p-6">
                <p className="text-red-600 text-xs tracking-widest font-bold">{p.tag}</p>
                <h3 className="mt-2 text-base font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual break */}
      <div aria-hidden className="h-2 bg-red-600" />

      {/* Partnership kinds */}
      <section id="kinds" className="bg-neutral-900 text-white px-6 lg:px-16 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-red-500 text-xs tracking-[0.4em] font-bold">OPPORTUNITIES</p>
          <h2 className="mt-3 text-3xl lg:text-5xl font-light tracking-wide">HOW WE PARTNER</h2>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-px bg-neutral-800">
            {KINDS.map((k) => (
              <div key={k.name} className="bg-neutral-900 p-8 hover:bg-black transition group">
                <h3 className="text-xl font-semibold group-hover:text-red-500 transition">{k.name}</h3>
                <p className="mt-3 text-sm text-neutral-400 leading-relaxed">{k.desc}</p>
                <a href="#apply" className="inline-block mt-5 text-xs tracking-widest border-b border-red-600 pb-0.5 text-red-500 hover:text-red-400">Apply →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div aria-hidden className="h-2 bg-red-600" />

      {/* Visual showcase */}
      <section id="jobs" className="bg-white py-24 px-6 lg:px-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-red-600 text-xs tracking-[0.4em] font-bold">CAREERS</p>
            <h2 className="mt-3 text-3xl lg:text-5xl font-light tracking-wide leading-tight">SHIP WORK THAT <span className="text-red-600">MATTERS</span></h2>
            <p className="mt-6 text-neutral-700 leading-relaxed max-w-md">We're always looking for engineers, designers and researchers who want to build real products for Africa's fastest-growing sectors.</p>
            <div className="mt-8 space-y-3">
              {["Full-stack engineers (Django / React)", "UI/UX designers", "Data analysts & researchers", "DevOps / cloud engineers", "Interns (Chuka University & beyond)"].map((role) => (
                <div key={role} className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-red-600 flex-shrink-0" />
                  <span className="text-sm text-neutral-700">{role}</span>
                </div>
              ))}
            </div>
            <a href="#apply" className="inline-block mt-8 bg-red-600 hover:bg-red-700 transition text-white px-6 py-3 text-xs font-bold tracking-widest">APPLY NOW →</a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={systems} alt="Systems" className="w-full aspect-square object-cover" />
            <img src={research} alt="Research" className="w-full aspect-square object-cover mt-8" />
          </div>
        </div>
      </section>

      {/* Apply form — posts to API */}
      <ApplyForm kindMap={KIND_MAP} />

      {/* Footer */}
      <footer className="bg-black text-white px-6 lg:px-16 py-10 text-xs text-neutral-500 flex flex-wrap items-center justify-between gap-4">
        <span>© {new Date().getFullYear()} DravTech</span>
        <Link to="/" className="hover:text-red-500 tracking-widest">BACK TO SITE →</Link>
      </footer>
    </div>
  );
}

function ApplyForm({ kindMap }: { kindMap: Record<string, string> }) {
  const [form, setForm] = useState({ name: "", email: "", org: "", kind: "Strategic Partnership", role: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name) return setErrorMsg("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErrorMsg("Please enter a valid email.");
    if (!message || message.length < 20) return setErrorMsg("Please tell us more (min 20 chars).");

    setStatus("loading");
    try {
      await api.submitPartnership({
        kind: kindMap[form.kind] ?? "OTHER",
        name,
        email,
        organisation: form.org,
        role: form.role,
        message,
      });
      setStatus("sent");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="apply" className="relative bg-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-5xl mx-auto px-6 lg:px-16 py-24 grid lg:grid-cols-[1fr_1.2fr] gap-12">
        <div>
          <p className="text-red-600 text-xs tracking-[0.4em] font-bold">CALL FOR PARTNERSHIP</p>
          <h2 className="mt-3 text-3xl lg:text-5xl font-light tracking-wide leading-tight">LET'S BUILD <br /><span className="text-red-600">SOMETHING REAL</span></h2>
          <div className="mt-6 h-[2px] w-16 bg-red-600" />
          <p className="mt-6 text-neutral-700 max-w-md leading-relaxed">Whether you're an investor, institution, sponsor or future teammate — tell us what you want to build. We'll get back within one business day.</p>
        </div>
        <form onSubmit={onSubmit} className="bg-white border border-neutral-200 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)]">
          <div className="h-2 bg-red-600" />
          <div className="p-6 lg:p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block">
                <span className="block text-[11px] tracking-widest font-bold mb-2">NAME *</span>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-red-600 focus:bg-white outline-none" />
              </label>
              <label className="block">
                <span className="block text-[11px] tracking-widest font-bold mb-2">EMAIL *</span>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-red-600 focus:bg-white outline-none" />
              </label>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block">
                <span className="block text-[11px] tracking-widest font-bold mb-2">ORGANISATION</span>
                <input value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} className="w-full border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-red-600 focus:bg-white outline-none" />
              </label>
              <label className="block">
                <span className="block text-[11px] tracking-widest font-bold mb-2">INTEREST</span>
                <select value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })} className="w-full border border-neutral-200 bg-white px-3 py-2 text-sm focus:border-red-600 outline-none">
                  <option>Strategic Partnership</option>
                  <option>Research Partnership</option>
                  <option>Sponsorship</option>
                  <option>Career / Job</option>
                  <option>Internship</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
            {(form.kind === "Career / Job" || form.kind === "Internship") && (
              <label className="block">
                <span className="block text-[11px] tracking-widest font-bold mb-2">ROLE / POSITION</span>
                <input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. Full-stack engineer" className="w-full border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-red-600 focus:bg-white outline-none" />
              </label>
            )}
            <label className="block">
              <span className="block text-[11px] tracking-widest font-bold mb-2">MESSAGE *</span>
              <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-red-600 focus:bg-white outline-none resize-none" placeholder="Tell us what you want to build together…" />
            </label>
            {errorMsg && <div className="text-xs text-red-600 border-l-2 border-red-600 pl-3">{errorMsg}</div>}
            {status === "sent" && <div className="text-xs text-emerald-700 border-l-2 border-emerald-700 pl-3">Application received! The DravTech team will be in touch soon.</div>}
            <div className="flex items-center justify-between gap-4 pt-2">
              <p className="text-[11px] tracking-widest text-neutral-500">WE REPLY &lt; 24H</p>
              <button type="submit" disabled={status === "loading" || status === "sent"} className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white px-6 py-3 text-xs font-bold tracking-widest transition">
                {status === "loading" ? "SENDING…" : status === "sent" ? "SENT ✓" : "SEND REQUEST →"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
