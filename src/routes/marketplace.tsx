import { createFileRoute, Link } from "@tanstack/react-router";
import { AddToCartButton, NavCartButton } from "@/lib/cart";
import { api, type Product } from "@/lib/api";
import { useFetch } from "@/lib/hooks";
import { PRODUCT_IMG_MAP, resolveImg, hero } from "@/lib/catalog";
import { useState } from "react";

export const Route = createFileRoute("/marketplace")({
  head: () => ({
    meta: [
      { title: "Marketplace — DravTech | Apparel, Art, Systems & Services" },
      { name: "description", content: "Shop DravTech apparel, art prints, ready-made business systems and professional services. Quality products built in Kenya." },
      { name: "robots", content: "index, follow" },
      { property: "og:url",         content: (import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "") + "/marketplace" },
      { property: "og:title",       content: "Marketplace — DravTech | Apparel, Art, Systems & Services" },
      { property: "og:description", content: "Shop DravTech apparel, art prints, ready-made business systems and professional services. Quality products built in Kenya." },
      { name: "twitter:title",       content: "Marketplace — DravTech | Apparel, Art, Systems & Services" },
      { name: "twitter:description", content: "Shop DravTech apparel, art prints, ready-made business systems and professional services." },
    ],
    links: [
      { rel: "canonical", href: (import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "") + "/marketplace" },
    ],
  }),
  component: Marketplace,
});

const CATEGORIES: { key: Product["category"] | "ALL"; label: string; blurb: string }[] = [
  { key: "ALL",     label: "All",              blurb: "Everything we offer in one view." },
  { key: "APPAREL", label: "Apparel",          blurb: "Hoodies, tees, trousers, caps." },
  { key: "ART",     label: "Art & Portraits",  blurb: "Limited prints and original paintings." },
  { key: "SYSTEM",  label: "Ready-Made Systems",blurb: "Dashboards, POS, LMS — deploy fast." },
  { key: "SERVICE", label: "Services",         blurb: "Sprints, builds and research engagements." },
];

const TOP_NAV = [
  { label: "ALL",      href: "#all" },
  { label: "APPAREL",  href: "#apparel" },
  { label: "ART",      href: "#art" },
  { label: "SYSTEMS",  href: "#system" },
  { label: "SERVICES", href: "#service" },
];

function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`bg-neutral-200 animate-pulse ${className}`} />;
}

function ProductCard({ p }: { p: Product }) {
  const img = resolveImg(p.image, p.image_url, PRODUCT_IMG_MAP[p.id] ?? hero);
  return (
    <article className="snap-start w-72 flex-shrink-0 bg-white border border-neutral-200 hover:border-red-600 transition group">
      <div className="relative aspect-square overflow-hidden bg-neutral-100">
        <span className="absolute top-3 left-3 z-10 bg-red-600 text-white text-[10px] font-bold tracking-widest px-2 py-1">{p.category}</span>
        <img src={img} alt={p.name} width={1024} height={1024} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
        {!p.in_stock && <div className="absolute inset-0 bg-black/40 flex items-center justify-center"><span className="text-white text-xs font-bold tracking-widest">OUT OF STOCK</span></div>}
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-neutral-900">{p.name}</h3>
        {p.description && <p className="mt-1 text-xs text-neutral-500 line-clamp-2">{p.description}</p>}
        <div className="mt-2 flex items-center justify-between">
          <span className="text-red-600 text-sm font-bold">{p.price}</span>
          {p.in_stock
            ? <AddToCartButton item={{ id: p.id, name: p.name, price: p.price, img }} label="ADD" />
            : <span className="text-xs text-neutral-400 tracking-widest">UNAVAILABLE</span>}
        </div>
      </div>
    </article>
  );
}

function CategoryRow({ category }: { category: Product["category"] | "ALL" }) {
  const params = category === "ALL" ? {} : { category };
  const { data, loading, error } = useFetch(() => api.products(params), [category]);
  const items = data?.results ?? [];

  if (error) return <p className="px-6 text-red-600 text-sm">{error}</p>;

  return (
    <div className="overflow-x-auto scroll-smooth snap-x snap-mandatory">
      <div className="flex gap-6 px-6 lg:px-16 pb-4 min-w-max">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="snap-start w-72 flex-shrink-0 bg-white border border-neutral-200">
                <Skeleton className="aspect-square w-full" />
                <div className="p-4 space-y-2"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-1/2" /></div>
              </div>
            ))
          : items.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}

function Marketplace() {
  const [activeTab, setActiveTab] = useState<Product["category"] | "ALL">("ALL");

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
            <li><Link to="/" className="hover:text-red-500 transition">HOME</Link></li>
            {TOP_NAV.map((n) => (
              <li key={n.label}>
                <a href={n.href} className="hover:text-red-500 transition">{n.label}</a>
              </li>
            ))}
            <li><Link to="/partnerships" className="hover:text-red-500 transition">PARTNERS</Link></li>
            <li><a href="/#contact" className="text-red-500 hover:text-red-400 transition">CONTACT</a></li>
          </ul>
        </nav>
        <div className="h-2 bg-red-600" />
      </header>

      {/* Hero */}
      <section className="bg-black text-white px-6 lg:px-16 py-20">
        <p className="text-red-500 text-xs tracking-[0.4em] font-bold">DRAVTECH MARKETPLACE</p>
        <h1 className="mt-3 text-4xl lg:text-6xl font-light tracking-[0.1em] leading-tight max-w-3xl">
          BUY THE BRAND. <br /><span className="text-red-500">DEPLOY THE TECH.</span>
        </h1>
        <p className="mt-5 max-w-xl text-neutral-300">Browse hoodies, portraits, ready-made systems and services — all shoppable in one place.</p>
      </section>

      {/* Category filter tabs */}
      <div className="sticky top-0 z-20 bg-white border-b border-neutral-200 shadow-sm">
        <div className="px-6 lg:px-16 flex gap-1 overflow-x-auto py-3">
          {CATEGORIES.map((c) => (
            <button key={c.key} onClick={() => setActiveTab(c.key)}
              className={`whitespace-nowrap px-4 py-2 text-xs font-bold tracking-widest transition ${activeTab === c.key ? "bg-red-600 text-white" : "text-neutral-600 hover:text-red-600"}`}>
              {c.label.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Products */}
      <div className="py-16 space-y-16 bg-neutral-50">
        {CATEGORIES.filter((c) => c.key === "ALL" ? activeTab === "ALL" : activeTab === "ALL" || activeTab === c.key).map((c) => (
          c.key === "ALL" ? (
            <section key="ALL" id="all">
              <div className="px-6 lg:px-16 mb-6 flex items-end justify-between flex-wrap gap-2">
                <div>
                  <h2 className="text-2xl lg:text-3xl font-light tracking-wide text-neutral-900">{c.label}</h2>
                  <p className="text-sm text-neutral-600">{c.blurb}</p>
                </div>
                <span className="text-xs tracking-widest text-neutral-500">SCROLL →</span>
              </div>
              <CategoryRow category="ALL" />
            </section>
          ) : (
            <section key={c.key} id={c.key.toLowerCase()}>
              <div className="px-6 lg:px-16 mb-6 flex items-end justify-between flex-wrap gap-2">
                <div>
                  <h2 className="text-2xl lg:text-3xl font-light tracking-wide text-neutral-900">{c.label}</h2>
                  <p className="text-sm text-neutral-600">{c.blurb}</p>
                </div>
                <span className="text-xs tracking-widest text-neutral-500">SCROLL →</span>
              </div>
              <CategoryRow category={c.key as Product["category"]} />
            </section>
          )
        ))}
      </div>

      {/* Footer */}
      <footer className="bg-black text-white px-6 lg:px-16 py-10 text-xs text-neutral-500 flex flex-wrap items-center justify-between gap-4">
        <span>© {new Date().getFullYear()} DravTech Marketplace</span>
        <Link to="/" className="hover:text-red-500 tracking-widest">BACK TO SITE →</Link>
      </footer>

      <a href="#" aria-label="Back to top" className="fixed bottom-6 right-6 z-40 bg-red-600 hover:bg-red-700 text-white w-12 h-12 flex items-center justify-center shadow-lg transition hover:-translate-y-1">
        <span className="text-xl leading-none">↑</span>
      </a>
    </div>
  );
}
