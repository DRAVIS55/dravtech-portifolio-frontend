/**
 * DravTech API client
 *
 * In test and production modes Django serves both the React SPA and the API
 * from the same origin, so all requests use relative URLs (no host prefix).
 * This eliminates CORS entirely — the browser never makes a cross-origin request.
 *
 * In development mode React runs on Vite's dev server (a different port) so
 * VITE_API_URL must point to the Django dev server explicitly.
 */

const MODE = import.meta.env.VITE_MODE ?? "development";

// Only prefix with an absolute URL in development (cross-origin).
// In test and production BASE stays "" so every fetch is same-origin.
const RAW = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
const BASE = MODE === "development" ? (RAW || "http://localhost:8000") : "";

async function get<T>(path: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`${BASE}${path}`, window.location.href);
  if (params) {
    Object.entries(params).forEach(([k, v]) => v && url.searchParams.set(k, v));
  }
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  return res.json();
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const url = new URL(`${BASE}${path}`, window.location.href);
  const res = await fetch(url.toString(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.detail ?? `API ${res.status}: ${path}`);
  return data;
}

// ── Types ────────────────────────────────────────────────────────

export type Product = {
  id: string;
  name: string;
  price: string;
  price_kes: number | null;
  category: "APPAREL" | "ART" | "SYSTEM" | "SERVICE";
  image: string | null;
  image_url: string;
  description: string;
  in_stock: boolean;
};

export type Research = {
  id: number;
  title: string;
  tag: string;
  year: string;
  desc: string;
  preview: string;
  image: string | null;
  image_url: string;
};

export type SystemBuilt = {
  id: number;
  title: string;
  tag: string;
  desc: string;
  image: string | null;
  image_url: string;
};

export type WebsiteBuilt = {
  id: number;
  title: string;
  tag: string;
  url: string;
  live_url: string;
  image: string | null;
  image_url: string;
};

export type ServiceOffered = {
  id: number;
  title: string;
  desc: string;
};

export type Brand = {
  id: number;
  name: string;
  logo: string | null;
  logo_url: string;
};

export type PaginatedResponse<T> = {
  count: number;
  results: T[];
};

// ── API calls ─────────────────────────────────────────────────────

export const api = {
  products: (params?: { category?: string; search?: string; in_stock?: string }) =>
    get<PaginatedResponse<Product>>("/api/products/", params as Record<string, string>),

  product: (id: string) =>
    get<Product>(`/api/products/${id}/`),

  research: (params?: { tag?: string; year?: string; search?: string }) =>
    get<PaginatedResponse<Research>>("/api/research/", params as Record<string, string>),

  systems: () =>
    get<PaginatedResponse<SystemBuilt>>("/api/systems/"),

  websites: () =>
    get<PaginatedResponse<WebsiteBuilt>>("/api/websites/"),

  services: () =>
    get<PaginatedResponse<ServiceOffered>>("/api/services/"),

  brands: () =>
    get<PaginatedResponse<Brand>>("/api/brands/"),

  submitContact: (body: {
    name: string; email: string; company?: string; subject?: string; message: string;
  }) => post<{ detail: string }>("/api/contact/", body),

  submitPartnership: (body: {
    kind: string; name: string; email: string;
    organisation?: string; role?: string; message: string;
  }) => post<{ detail: string }>("/api/partnerships/apply/", body),

  requestResearch: (researchId: number, body: {
    name: string; email: string; organisation?: string; message?: string;
  }) => post<{ detail: string }>(`/api/research/${researchId}/request/`, body),

  placeOrder: (body: {
    customer_name: string; customer_email: string;
    customer_phone?: string; notes?: string;
    items: { product: string; quantity: number }[];
  }) => post<{ id: number; total_kes: string }>("/api/orders/", body),
};
