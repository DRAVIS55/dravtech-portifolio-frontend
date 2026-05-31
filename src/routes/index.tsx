import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  hero, ecommerce, systems, research,
  hoodie, tshirt, trousers, hat,
  SYSTEM_IMG_MAP, PRODUCT_IMG_MAP, BRAND_LOGO_MAP, WEBSITE_IMG_MAP,
  resolveImg,
} from "@/lib/catalog";
import { AddToCartButton, NavCartButton } from "@/lib/cart";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/hooks";
import { useState } from "react";

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "");
const OG_IMAGE = `${SITE_URL}/static/og-image.jpg`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DravTech — Websites, Ecommerce & Custom Systems | Kenya" },
      { name: "description", content: "DravTech builds high-performance websites, ecommerce stores and custom business systems backed by research. Founded at Chuka University, Kenya." },
      { name: "robots", content: "index, follow" },
      { property: "og:url",         content: SITE_URL + "/" },
      { property: "og:title",       content: "DravTech — Websites, Ecommerce & Custom Systems" },
      { property: "og:description", content: "DravTech builds high-performance websites, ecommerce stores and custom business systems backed by research." },
      { property: "og:image",       content: OG_IMAGE },
      { name: "twitter:title",       content: "DravTech — Websites, Ecommerce & Custom Systems" },
      { name: "twitter:description", content: "DravTech builds high-performance websites, ecommerce stores and custom business systems backed by research." },
      { name: "twitter:image",       content: OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: SITE_URL + "/" },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "HOME",     href: "#" },
  { label: "SYSTEMS",  href: "#systems-built" },
  { label: "WEBSITES", href: "#websites" },
  { label: "RESEARCH", href: "#research" },
  { label: "SERVICES", href: "#services-offered" },
  { label: "BRANDS",   href: "#brands" },
  { label: "PARTNERS", href: "/partnerships" },
  { label: "SHOP",     href: "#shop" },
  { label: "MARKET",   href: "#market" },
  { label: "CONTACT",  href: "#contact" },
];

const STATIC_SERVICES = [
  { tag: "WEB",      title: "WEBSITES THAT CONVERT",  desc: "High-performance marketing sites, web apps and landing pages engineered for speed and SEO.", img: hero },
  { tag: "ECOMMERCE",title: "STORES BUILT TO SELL",   desc: "Custom online shops with secure checkout, inventory and payments wired in from day one.", img: ecommerce },
  { tag: "SYSTEMS",  title: "SYSTEMS THAT SCALE",     desc: "Internal tools, dashboards and management platforms tailored to how your team really works.", img: systems },
  { tag: "RESEARCH", title: "RESEARCH THAT GUIDES",   desc: "Data analysis, market and technical research to back every product decision with evidence.", img: research },
];

// ── Skeleton helpers ─────────────────────────────────────────────
function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`bg-neutral-200 animate-pulse ${className}`} />;
}

// ── Index ────────────────────────────────────────────────────────
function Index() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans">
      {/* Header */}
      <header className="relative z-30 bg-white">
        <div className="grid grid-cols-[1fr_auto] items-stretch">
          <div className="flex flex-col">
            <div className="flex items-center px-6 py-4 lg:px-12">
              <a href="#" className="flex items-baseline gap-2">
                <span className="text-4xl lg:text-5xl font-black italic tracking-tighter text-red-600 leading-none">DRav</span>
                <span className="bg-black text-white text-xs font-bold px-2 py-1 italic">TECH</span>
              </a>
              <p className="ml-3 text-[10px] tracking-[0.3em] font-bold text-neutral-700 hidden sm:block">WEB. COMMERCE. SYSTEMS.</p>
              <div className="ml-auto"><NavCartButton tone="light" /></div>
            </div>
            <nav className="bg-neutral-900 text-white">
              <ul className="flex flex-wrap items-center justify-center lg:justify-end gap-x-6 gap-y-1 px-6 lg:px-12 py-3 text-xs font-bold tracking-widest">
                {NAV.map((item, i) => (
                  <li key={item.label}>
                    {item.href.startsWith("/") ? (
                      <Link to={item.href as "/"} className={`hover:text-red-500 transition ${i >= NAV.length - 2 ? "text-red-500" : ""}`}>{item.label}</Link>
                    ) : (
                      <a href={item.href} className={`hover:text-red-500 transition ${i >= NAV.length - 2 ? "text-red-500" : ""}`}>{item.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <a href="#contact" className="bg-red-600 hover:bg-red-700 transition text-white flex flex-col items-center justify-center px-6 lg:px-10 text-xs font-bold tracking-widest">
            <span className="text-2xl">→</span>
            <span className="mt-1">HIRE</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <img src={hero} alt="DravTech building digital products" width={1920} height={1080} className="h-[78vh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="px-6 lg:px-20 max-w-3xl">
            <h1 className="text-white text-4xl sm:text-6xl lg:text-7xl font-light tracking-[0.15em] leading-tight">
              LET THE <br /> CODE TAKE <br /> YOU FURTHER
            </h1>
            <a href="#services" className="inline-block mt-8 text-white tracking-widest text-sm border-b-2 border-red-600 pb-1 hover:text-red-500">Explore Services</a>
          </div>
        </div>
        <div className="absolute bottom-0 left-0">
          <div className="bg-red-600 text-white px-12 py-5 text-xl font-bold tracking-widest">BUILD</div>
        </div>
        <div className="h-2 bg-red-600" />
      </section>

      {/* 1. WHAT WE DO */}
      <section id="what-we-do" className="relative px-6 lg:px-16 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-red-600 text-xs tracking-[0.4em] font-bold">CAPABILITIES</p>
            <h2 className="mt-3 text-4xl lg:text-6xl font-light tracking-[0.1em] text-neutral-900">WHAT WE DO</h2>
            <div className="mx-auto mt-6 h-[2px] w-16 bg-red-600" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATIC_SERVICES.map((s) => (
              <article key={s.tag} className="group">
                <div className="relative overflow-hidden bg-neutral-100">
                  <span className="absolute top-3 left-3 z-10 bg-red-600 text-white text-[10px] font-bold tracking-widest px-3 py-1">{s.tag}</span>
                  <img src={s.img} alt={s.title} width={1200} height={800} loading="lazy" className="h-64 w-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-neutral-900">{s.title}</h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{s.desc}</p>
                <div className="mt-3 h-[2px] w-10 bg-red-600" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <div aria-hidden className="relative h-24 bg-white overflow-hidden">
        <div className="absolute inset-x-0 -bottom-1 h-24 bg-neutral-900 [clip-path:polygon(0_100%,100%_100%,100%_0)]" />
        <div className="absolute left-1/2 -translate-x-1/2 bottom-2 h-2 w-24 bg-red-600 z-10" />
      </div>

      {/* 2. SYSTEMS WE'VE BUILT — API */}
      <SystemsSection />

      <div aria-hidden className="h-2 bg-red-600" />
      <div aria-hidden className="h-12 bg-gradient-to-b from-neutral-900 to-neutral-50" />

      {/* 3. WEBSITES — API */}
      <WebsitesSection />

      {/* 4. RESEARCH — API */}
      <ResearchSection />

      <div aria-hidden className="relative h-16 bg-white">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-red-600" />
      </div>

      {/* 5. SERVICES — API */}
      <ServicesSection />

      {/* 6. BRANDS — API */}
      <BrandsSection />

      {/* 7. SHOP — API (apparel) */}
      <ShopSection />

      {/* 8. MARKETPLACE PREVIEW — API */}
      <MarketplacePreview />

      {/* About */}
      <section id="about" className="bg-neutral-900 text-white px-6 lg:px-16 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-red-500 text-xs tracking-[0.4em] font-bold">ABOUT DRAVTECH</p>
            <h2 className="mt-4 text-3xl lg:text-5xl font-light tracking-wide leading-tight">
              WE BUILD THE <span className="text-red-500">DIGITAL ENGINES</span> BEHIND MODERN BUSINESS.
            </h2>
            <p className="mt-6 text-neutral-300 leading-relaxed max-w-xl">
              DravTech is a product and research studio. We design and ship websites, ecommerce platforms and custom systems — backed by rigorous research so every line of code earns its place.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[["120+","Projects shipped"],["48","Active clients"],["9","Industries served"],["100%","Client retention"]].map(([n, l]) => (
              <div key={l} className="border-l-2 border-red-600 pl-4">
                <div className="text-4xl font-black">{n}</div>
                <div className="text-xs tracking-widest text-neutral-400 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div aria-hidden className="h-2 bg-red-600" />
      <div aria-hidden className="h-10 bg-gradient-to-b from-neutral-900 to-black" />

      {/* Partners CTA */}
      <section id="partners-cta" className="relative bg-black text-white px-6 lg:px-16 py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center relative">
          <div>
            <p className="text-red-500 text-xs tracking-[0.4em] font-bold">PARTNERSHIPS</p>
            <h2 className="mt-3 text-3xl lg:text-5xl font-light tracking-wide leading-tight">
              FOUNDED AT <span className="text-red-500">CHUKA UNIVERSITY</span> · <br />
              BUILDING WITH AFRICA &amp; THE WORLD
            </h2>
            <p className="mt-6 text-neutral-300 leading-relaxed max-w-xl">
              DravTech turns ideas into reality — websites, ecommerce, custom systems and research, all carrying a deep grip of innovation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/partnerships" className="bg-red-600 hover:bg-red-700 transition px-6 py-3 text-xs font-bold tracking-widest">PARTNER WITH US →</Link>
              <Link to="/partnerships" className="border border-white/30 hover:border-red-500 hover:text-red-500 transition px-6 py-3 text-xs font-bold tracking-widest">VIEW OPEN ROLES</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px bg-neutral-800">
            {[["Ideas →","Reality"],["Innovation","Embedded"],["Support","Long-term"],["Give Back","To Society"]].map(([a, b]) => (
              <div key={a} className="bg-black p-6">
                <p className="text-red-500 text-xs tracking-widest font-bold">{a}</p>
                <p className="mt-1 text-xl font-light">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div aria-hidden className="relative h-24 bg-black overflow-hidden">
        <div className="absolute inset-x-0 -bottom-1 h-24 bg-white [clip-path:polygon(0_100%,100%_100%,100%_0)]" />
        <div className="absolute left-1/2 -translate-x-1/2 bottom-2 h-2 w-24 bg-red-600 z-10" />
      </div>

      {/* Contact */}
      <ContactSection />

      {/* Footer */}
      <footer className="bg-black text-white">
        <div className="h-2 bg-red-600" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 px-6 lg:px-16 py-16">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black italic tracking-tighter text-red-600">DRav</span>
              <span className="bg-white text-black text-xs font-bold px-2 py-1 italic">TECH</span>
            </div>
            <p className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 mt-2">WEB. COMMERCE. SYSTEMS.</p>
          </div>
          <div>
            <h4 className="font-bold tracking-widest mb-4">SERVICES</h4>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>Web Development</li><li>Ecommerce</li><li>Custom Systems</li><li>Research</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold tracking-widest mb-4">COMPANY</h4>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>About</li><li>Work</li><li>Careers</li><li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold tracking-widest mb-4">GET IN TOUCH</h4>
            <p className="text-sm text-neutral-300">hello@dravtech.com</p>
            <p className="text-sm text-neutral-300 mt-1">+254 (0) 700 000 000</p>
            <a href="mailto:hello@dravtech.com" className="inline-block mt-4 bg-red-600 hover:bg-red-700 transition px-5 py-3 text-xs font-bold tracking-widest">START A PROJECT</a>
          </div>
        </div>
        <div className="px-6 lg:px-16 py-4 border-t border-neutral-800 text-xs text-neutral-500">
          © {new Date().getFullYear()} DravTech. All rights reserved.
        </div>
        <div className="h-2 bg-red-600" />
      </footer>

      <a href="#" aria-label="Back to top" className="fixed bottom-6 right-6 z-40 bg-red-600 hover:bg-red-700 text-white w-12 h-12 flex items-center justify-center shadow-lg transition hover:-translate-y-1">
        <span className="text-xl leading-none">↑</span>
      </a>
    </div>
  );
}

// ── Systems Section ──────────────────────────────────────────────
function SystemsSection() {
  const { data, loading, error } = useFetch(() => api.systems(), []);
  const items = data?.results ?? [];

  return (
    <section id="systems-built" className="bg-neutral-900 text-white px-6 lg:px-16 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-red-500 text-xs tracking-[0.4em] font-bold">SHIPPED</p>
            <h2 className="mt-2 text-3xl lg:text-5xl font-light tracking-wide">SYSTEMS WE'VE BUILT</h2>
            <p className="mt-3 text-neutral-400 max-w-xl text-sm">Production-grade platforms running in healthcare, logistics, retail and education.</p>
          </div>
          <a href="#contact" className="text-xs tracking-widest border-b-2 border-red-600 pb-1 hover:text-red-500">Request a demo →</a>
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="border border-neutral-800 bg-black/40 overflow-hidden">
                  <Skeleton className="aspect-[4/3] w-full" />
                  <div className="p-6 space-y-3"><Skeleton className="h-5 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-1/2" /></div>
                </div>
              ))
            : items.map((s) => {
                const img = resolveImg(s.image, s.image_url, SYSTEM_IMG_MAP[s.tag] ?? SYSTEM_IMG_MAP["LOGISTICS"]);
                return (
                  <article key={s.id} className="border border-neutral-800 hover:border-red-600 transition bg-black/40 overflow-hidden group flex flex-col">
                    <div className="relative aspect-[4/3] overflow-hidden bg-neutral-800">
                      <img src={img} alt={s.title} width={1024} height={768} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                      <span className="absolute top-3 left-3 z-10 bg-red-600 text-white text-[10px] font-bold tracking-widest px-2 py-1">{s.tag}</span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-semibold">{s.title}</h3>
                      <p className="mt-2 text-sm text-neutral-400 leading-relaxed flex-1">{s.desc}</p>
                      <div className="mt-4 h-[2px] w-10 bg-red-600" />
                    </div>
                  </article>
                );
              })}
        </div>
      </div>
    </section>
  );
}

// ── Websites Section ─────────────────────────────────────────────
function WebsitesSection() {
  const { data, loading, error } = useFetch(() => api.websites(), []);
  const items = data?.results ?? [];

  return (
    <section id="websites" className="bg-neutral-50 py-24">
      <div className="px-6 lg:px-16 mb-10 flex items-end justify-between flex-wrap gap-4 max-w-7xl mx-auto">
        <div>
          <p className="text-red-600 text-xs tracking-[0.4em] font-bold">LAUNCHED</p>
          <h2 className="mt-2 text-3xl lg:text-5xl font-light tracking-wide text-neutral-900">WEBSITES THAT SCALE</h2>
          <p className="mt-3 text-neutral-600 max-w-md text-sm">A selection of sites we've designed, built and shipped to production.</p>
        </div>
        <span className="text-xs tracking-widest text-neutral-500">SCROLL →</span>
      </div>
      {error && <p className="px-6 text-red-600 text-sm">{error}</p>}
      <div className="relative">
        <div className="overflow-x-auto scroll-smooth snap-x snap-mandatory">
          <div className="flex gap-6 px-6 lg:px-16 pb-4 min-w-max">
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="snap-start w-[320px] flex-shrink-0 bg-white border border-neutral-200">
                    <Skeleton className="aspect-[16/10] w-full" />
                    <div className="p-5 space-y-2"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-3 w-1/2" /></div>
                  </div>
                ))
              : items.map((w) => {
                  const img = resolveImg(w.image, w.image_url, WEBSITE_IMG_MAP[w.tag] ?? hero);
                  return (
                    <article key={w.id} className="snap-start w-[320px] flex-shrink-0 bg-white border border-neutral-200 hover:border-red-600 transition group">
                      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                        <img src={img} alt={w.title} width={1200} height={750} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                        <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold tracking-widest px-2 py-1">{w.tag}</span>
                      </div>
                      <div className="p-5">
                        <h3 className="text-base font-semibold text-neutral-900">{w.title}</h3>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs text-neutral-500">{w.url}</span>
                          {w.live_url
                            ? <a href={w.live_url} target="_blank" rel="noopener noreferrer" className="text-xs tracking-widest text-red-600 hover:underline">VISIT →</a>
                            : <span className="text-xs tracking-widest text-red-600">VISIT →</span>}
                        </div>
                      </div>
                    </article>
                  );
                })}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-neutral-50 to-transparent" />
      </div>
    </section>
  );
}

// ── Research Section ─────────────────────────────────────────────
function ResearchSection() {
  const { data, loading, error } = useFetch(() => api.research(), []);
  const items = data?.results ?? [];
  const [requesting, setRequesting] = useState<number | null>(null);
  const [reqForm, setReqForm] = useState({ name: "", email: "", organisation: "", message: "" });
  const [reqStatus, setReqStatus] = useState<Record<number, "sent" | "error">>({});

  async function submitRequest(id: number) {
    try {
      await api.requestResearch(id, reqForm);
      setReqStatus((s) => ({ ...s, [id]: "sent" }));
      setRequesting(null);
      setReqForm({ name: "", email: "", organisation: "", message: "" });
    } catch {
      setReqStatus((s) => ({ ...s, [id]: "error" }));
    }
  }

  return (
    <section id="research" className="bg-white px-6 lg:px-16 py-24 border-t border-neutral-200">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <p className="text-red-600 text-xs tracking-[0.4em] font-bold">EVIDENCE FIRST</p>
            <h2 className="mt-2 text-3xl lg:text-5xl font-light tracking-wide text-neutral-900">RESEARCH WE'VE DONE</h2>
            <p className="mt-3 text-neutral-600 max-w-xl text-sm">Click any study to read the preview and request the full report.</p>
          </div>
          <div className="h-[2px] flex-1 min-w-[60px] bg-red-600 max-w-xs hidden md:block" />
        </div>
        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
        <div className="border-t border-neutral-200">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="py-5 border-b border-neutral-200 flex gap-4">
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 flex-1" />
                </div>
              ))
            : items.map((r) => (
                <details key={r.id} className="group border-b border-neutral-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="cursor-pointer list-none py-5 grid grid-cols-[90px_1fr_auto] md:grid-cols-[110px_70px_1fr_auto] gap-4 items-center hover:bg-neutral-50 px-2 transition">
                    <span className="bg-red-600 text-white text-[10px] font-bold tracking-widest px-2 py-1 w-fit">{r.tag}</span>
                    <span className="hidden md:block text-xs font-bold tracking-widest text-neutral-500">{r.year}</span>
                    <h3 className="text-base md:text-lg font-semibold text-neutral-900 group-hover:text-red-600 group-open:text-red-600 transition">{r.title}</h3>
                    <span className="text-red-600 text-xl transition group-open:rotate-90">→</span>
                  </summary>
                  <div className="px-2 pb-8 grid md:grid-cols-[200px_1fr] gap-6 items-start">
                    <div className="hidden md:block text-xs tracking-widest text-neutral-500 uppercase">Preview</div>
                    <div>
                      <p className="text-sm text-neutral-700 leading-relaxed">{r.preview}</p>
                      {reqStatus[r.id] === "sent" ? (
                        <p className="mt-4 text-xs text-emerald-700 border-l-2 border-emerald-700 pl-3">Request received — we'll be in touch shortly.</p>
                      ) : requesting === r.id ? (
                        <div className="mt-4 space-y-3 max-w-md">
                          <div className="grid sm:grid-cols-2 gap-3">
                            <input placeholder="Your name *" required value={reqForm.name} onChange={(e) => setReqForm({ ...reqForm, name: e.target.value })} className="border border-neutral-200 px-3 py-2 text-sm w-full focus:border-red-600 outline-none bg-neutral-50" />
                            <input placeholder="Email *" required type="email" value={reqForm.email} onChange={(e) => setReqForm({ ...reqForm, email: e.target.value })} className="border border-neutral-200 px-3 py-2 text-sm w-full focus:border-red-600 outline-none bg-neutral-50" />
                          </div>
                          <input placeholder="Organisation (optional)" value={reqForm.organisation} onChange={(e) => setReqForm({ ...reqForm, organisation: e.target.value })} className="border border-neutral-200 px-3 py-2 text-sm w-full focus:border-red-600 outline-none bg-neutral-50" />
                          {reqStatus[r.id] === "error" && <p className="text-xs text-red-600">Something went wrong. Please try again.</p>}
                          <div className="flex gap-3">
                            <button onClick={() => submitRequest(r.id)} className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-widest px-4 py-2">SEND REQUEST →</button>
                            <button onClick={() => setRequesting(null)} className="text-xs text-neutral-500 hover:text-red-600">Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <button onClick={() => setRequesting(r.id)} className="inline-block mt-4 text-xs tracking-widest border-b-2 border-red-600 pb-1 text-neutral-900 hover:text-red-600">
                          Request full report →
                        </button>
                      )}
                    </div>
                  </div>
                </details>
              ))}
        </div>
      </div>
    </section>
  );
}

// ── Services Section ─────────────────────────────────────────────
function ServicesSection() {
  const { data, loading } = useFetch(() => api.services(), []);
  const items = data?.results ?? [];

  return (
    <section id="services-offered" className="bg-white px-6 lg:px-16 pb-24">
      <div className="text-center mb-12">
        <p className="text-red-600 text-xs tracking-[0.4em] font-bold">OUR SERVICES</p>
        <h2 className="mt-2 text-3xl lg:text-5xl font-light tracking-wide text-neutral-900">HOW WE CAN HELP</h2>
        <div className="mx-auto mt-6 h-[2px] w-16 bg-red-600" />
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-200">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white p-8 space-y-3">
                <Skeleton className="h-8 w-8" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))
          : items.map((s, i) => (
              <div key={s.id} className="bg-white p-8 hover:bg-neutral-50 transition group">
                <div className="text-red-600 text-3xl font-black italic">0{i + 1}</div>
                <h3 className="mt-4 text-xl font-semibold text-neutral-900 group-hover:text-red-600 transition">{s.title}</h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
      </div>
    </section>
  );
}

// ── Brands Section ───────────────────────────────────────────────
function BrandsSection() {
  const { data, loading } = useFetch(() => api.brands(), []);
  const items = data?.results ?? [];

  return (
    <section id="brands" className="bg-neutral-100 py-24 border-y border-neutral-200">
      <div className="px-6 lg:px-16 mb-10 flex items-end justify-between flex-wrap gap-4 max-w-7xl mx-auto">
        <div>
          <p className="text-red-600 text-xs tracking-[0.4em] font-bold">TRUSTED BY</p>
          <h2 className="mt-2 text-3xl lg:text-5xl font-light tracking-wide text-neutral-900">BRANDS WE WORK WITH</h2>
          <p className="mt-3 text-neutral-600 max-w-md text-sm">Operators, banks, marketplaces and challengers across East Africa.</p>
        </div>
        <span className="text-xs tracking-widest text-neutral-500">SCROLL →</span>
      </div>
      <div className="relative">
        <div className="overflow-x-auto scroll-smooth snap-x">
          <div className="flex gap-5 px-6 lg:px-16 pb-2 min-w-max">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="snap-start w-56 h-40 flex-shrink-0" />)
              : items.map((b, i) => {
                  const logo = resolveImg(b.logo, b.logo_url, BRAND_LOGO_MAP[b.name] ?? "");
                  return (
                    <div key={`${b.name}-${i}`} className="snap-start relative w-56 h-40 flex-shrink-0 bg-white border border-neutral-200 hover:border-red-600 transition overflow-hidden group"
                      style={{ backgroundImage: logo ? `url(${logo})` : undefined, backgroundSize: "70%", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
                      <div className="absolute inset-0 bg-white/70 group-hover:bg-white/30 transition" />
                      <div className="absolute bottom-0 inset-x-0 px-3 py-2 bg-gradient-to-t from-black/80 to-transparent">
                        <span className="text-[11px] font-bold tracking-widest text-white">{b.name}</span>
                      </div>
                    </div>
                  );
                })}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-neutral-100 to-transparent" />
      </div>
    </section>
  );
}

// ── Shop Section (apparel) ───────────────────────────────────────
function ShopSection() {
  const { data, loading } = useFetch(() => api.products({ category: "APPAREL" }), []);
  const items = (data?.results ?? []).slice(0, 4);

  return (
    <section id="shop" className="bg-black text-white px-6 lg:px-16 py-20">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
        <div>
          <p className="text-red-500 text-xs tracking-[0.4em] font-bold">DRAVTECH WEAR</p>
          <h2 className="mt-2 text-3xl lg:text-5xl font-light tracking-wide">SHOP THE BRAND</h2>
          <p className="mt-3 text-neutral-400 max-w-md">Hoodies, tees, trousers and caps. Limited drops, made for builders.</p>
        </div>
        <Link to="/marketplace" className="bg-red-600 hover:bg-red-700 transition px-6 py-3 text-xs font-bold tracking-widest">VISIT MARKETPLACE →</Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square w-full bg-neutral-800" />
                <div className="flex justify-between"><Skeleton className="h-4 w-1/2 bg-neutral-800" /><Skeleton className="h-4 w-1/4 bg-neutral-800" /></div>
              </div>
            ))
          : items.map((p) => {
              const img = resolveImg(p.image, p.image_url, PRODUCT_IMG_MAP[p.id] ?? hoodie);
              return (
                <article key={p.id} className="group">
                  <div className="relative overflow-hidden bg-neutral-900 aspect-square">
                    <img src={img} alt={p.name} width={1024} height={1024} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold tracking-wide">{p.name}</h3>
                    <span className="text-red-500 text-sm font-bold">{p.price}</span>
                  </div>
                  <AddToCartButton item={{ id: p.id, name: p.name, price: p.price, img }} className="mt-3 w-full" />
                </article>
              );
            })}
      </div>
    </section>
  );
}

// ── Marketplace Preview ──────────────────────────────────────────
function MarketplacePreview() {
  const { data, loading } = useFetch(() => api.products(), []);
  const items = data?.results ?? [];

  return (
    <section id="market" className="bg-neutral-50 py-20">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-10 px-6 lg:px-16">
        <div>
          <p className="text-red-600 text-xs tracking-[0.4em] font-bold">MARKETPLACE</p>
          <h2 className="mt-2 text-3xl lg:text-5xl font-light tracking-wide text-neutral-900">EVERYTHING WE SELL</h2>
          <p className="mt-3 text-neutral-600 max-w-md">Apparel, art, ready-made systems and services — all in one place.</p>
        </div>
        <Link to="/marketplace" className="text-sm tracking-widest border-b-2 border-red-600 pb-1 text-neutral-900 hover:text-red-600">Browse all →</Link>
      </div>
      <div className="overflow-x-auto scroll-smooth snap-x snap-mandatory">
        <div className="flex gap-6 px-6 lg:px-16 pb-4 min-w-max">
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="snap-start w-72 flex-shrink-0 bg-white border border-neutral-200">
                  <Skeleton className="aspect-square w-full" />
                  <div className="p-4 space-y-2"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-1/2" /></div>
                </div>
              ))
            : items.map((p) => {
                const img = resolveImg(p.image, p.image_url, PRODUCT_IMG_MAP[p.id] ?? hero);
                return (
                  <article key={p.id} className="snap-start w-72 flex-shrink-0 bg-white border border-neutral-200 hover:border-red-600 transition group">
                    <div className="relative aspect-square overflow-hidden bg-neutral-100">
                      <span className="absolute top-3 left-3 z-10 bg-red-600 text-white text-[10px] font-bold tracking-widest px-2 py-1">{p.category}</span>
                      <img src={img} alt={p.name} width={1024} height={1024} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-semibold text-neutral-900">{p.name}</h3>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-red-600 text-sm font-bold">{p.price}</span>
                        <AddToCartButton item={{ id: p.id, name: p.name, price: p.price, img }} label="ADD" />
                      </div>
                    </div>
                  </article>
                );
              })}
        </div>
      </div>
    </section>
  );
}

// ── Contact Section ──────────────────────────────────────────────
function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", company: "", subject: "Web project", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || name.length > 100) return setError("Please enter your name (max 100 chars).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Please enter a valid email.");
    if (!message || message.length > 2000) return setError("Message is required (max 2000 chars).");

    setStatus("loading");
    try {
      await api.submitContact({ name, email, company: form.company, subject: form.subject, message });
      setStatus("sent");
    } catch (e: unknown) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="contact" className="relative bg-white text-neutral-900 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-black/10 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-6xl mx-auto px-6 lg:px-16 py-24 grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
        <div>
          <p className="text-red-600 text-xs tracking-[0.4em] font-bold">GET IN TOUCH</p>
          <h2 className="mt-3 text-4xl lg:text-6xl font-light tracking-[0.1em] leading-tight">START A <br /><span className="text-red-600">PROJECT</span> WITH US</h2>
          <div className="mt-6 h-[2px] w-16 bg-red-600" />
          <p className="mt-6 text-neutral-600 max-w-md leading-relaxed">Tell us about your idea — website, ecommerce, internal system or research engagement. We reply within one business day.</p>
          <div className="mt-8 space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <span className="bg-red-600 text-white text-[10px] font-bold tracking-widest px-2 py-1">EMAIL</span>
              <a href="mailto:hello@dravtech.com" className="hover:text-red-600">hello@dravtech.com</a>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-red-600 text-white text-[10px] font-bold tracking-widest px-2 py-1">PHONE</span>
              <span>+254 (0) 700 000 000</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-red-600 text-white text-[10px] font-bold tracking-widest px-2 py-1">HOURS</span>
              <span>Mon — Fri · 09:00 — 18:00 EAT</span>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="relative bg-white border border-neutral-200 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)]">
          <div className="h-2 bg-red-600" />
          <div className="p-6 lg:p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Your Name" required><input value={form.name} onChange={(e) => update("name", e.target.value)} maxLength={100} required className="input-base" placeholder="Jane Doe" /></Field>
              <Field label="Email" required><input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} maxLength={255} required className="input-base" placeholder="jane@company.com" /></Field>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Company"><input value={form.company} onChange={(e) => update("company", e.target.value)} maxLength={120} className="input-base" placeholder="Optional" /></Field>
              <Field label="Subject">
                <select value={form.subject} onChange={(e) => update("subject", e.target.value)} className="input-base bg-white">
                  <option>Web project</option><option>Ecommerce store</option><option>Custom system</option>
                  <option>Research engagement</option><option>Marketplace order</option><option>Other</option>
                </select>
              </Field>
            </div>
            <Field label="Message" required>
              <textarea value={form.message} onChange={(e) => update("message", e.target.value)} maxLength={2000} required rows={5} className="input-base resize-none" placeholder="Tell us about your project, timelines and budget…" />
              <div className="mt-1 text-[11px] text-neutral-400 text-right">{form.message.length}/2000</div>
            </Field>
            {error && <div className="text-xs text-red-600 border-l-2 border-red-600 pl-3">{error}</div>}
            {status === "sent" && <div className="text-xs text-emerald-700 border-l-2 border-emerald-700 pl-3">Message sent! We'll reply within one business day.</div>}
            <div className="flex items-center justify-between gap-4 pt-2">
              <p className="text-[11px] tracking-widest text-neutral-500">WE REPLY &lt; 24H</p>
              <button type="submit" disabled={status === "loading" || status === "sent"} className="group inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white px-6 py-3 text-xs font-bold tracking-widest transition">
                {status === "loading" ? "SENDING…" : status === "sent" ? "SENT ✓" : <><span>SEND MESSAGE</span><span className="transition group-hover:translate-x-1">→</span></>}
              </button>
            </div>
          </div>
        </form>
      </div>
      <style>{`.input-base{width:100%;border:1px solid #e5e5e5;padding:.65rem .75rem;font-size:.875rem;background:#fafafa;outline:none;transition:border-color .15s,background .15s}.input-base:focus{border-color:#dc2626;background:#fff}`}</style>
    </section>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[11px] tracking-widest font-bold text-neutral-700 mb-2">
        {label.toUpperCase()} {required && <span className="text-red-600">*</span>}
      </span>
      {children}
    </label>
  );
}
