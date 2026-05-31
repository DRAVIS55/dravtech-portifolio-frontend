import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "@/lib/api";

export type CartItem = {
  id: string;
  name: string;
  price: string;
  img: string;
  qty: number;
};

type CartCtx = {
  items: CartItem[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<CartItem, "qty">) => void;
  remove: (id: string) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "dravtech.cart.v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
      if (raw) setItems(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    try { window.localStorage.setItem(KEY, JSON.stringify(items)); }
    catch { /* ignore */ }
  }, [items]);

  const api_ctx = useMemo<CartCtx>(() => ({
    items,
    count: items.reduce((s, i) => s + i.qty, 0),
    open,
    setOpen,
    add: (item) => {
      setItems((prev) => {
        const existing = prev.find((p) => p.id === item.id);
        if (existing) return prev.map((p) => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
        return [...prev, { ...item, qty: 1 }];
      });
      setOpen(true);
    },
    remove: (id) => setItems((p) => p.filter((i) => i.id !== id)),
    inc: (id) => setItems((p) => p.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i)),
    dec: (id) => setItems((p) => p.flatMap((i) => i.id === id ? (i.qty <= 1 ? [] : [{ ...i, qty: i.qty - 1 }]) : [i])),
    clear: () => setItems([]),
  }), [items, open]);

  return <Ctx.Provider value={api_ctx}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function AddToCartButton({
  item, className = "", label = "ADD TO CART",
}: {
  item: Omit<CartItem, "qty">; className?: string; label?: string;
}) {
  const { add } = useCart();
  return (
    <button type="button" onClick={() => add(item)}
      className={`bg-red-600 hover:bg-red-700 transition text-white text-[11px] font-bold tracking-widest px-3 py-2 ${className}`}>
      {label} +
    </button>
  );
}

export function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button type="button" onClick={() => setOpen(true)} aria-label="Open cart"
      className="fixed bottom-6 right-24 z-40 bg-black hover:bg-neutral-800 text-white w-12 h-12 flex items-center justify-center shadow-lg transition hover:-translate-y-1">
      <span className="text-lg leading-none">🛒</span>
      {count > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{count}</span>
      )}
    </button>
  );
}

export function NavCartButton({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { count, setOpen } = useCart();
  const base = tone === "dark"
    ? "bg-white text-black hover:bg-red-600 hover:text-white"
    : "bg-black text-white hover:bg-red-600";
  return (
    <button type="button" onClick={() => setOpen(true)} aria-label="Open cart"
      className={`relative inline-flex items-center gap-2 px-4 py-2 text-[11px] font-bold tracking-widest transition ${base}`}>
      <span aria-hidden className="text-base leading-none">🛒</span>
      CART
      <span className="ml-1 min-w-[22px] h-[22px] inline-flex items-center justify-center bg-red-600 text-white text-[10px] font-bold rounded-full px-1.5">{count}</span>
    </button>
  );
}

// ── Checkout flow states ─────────────────────────────────────────
type CheckoutState = "cart" | "form" | "submitting" | "success" | "error";

export function CartDrawer() {
  const { items, open, setOpen, inc, dec, remove, clear } = useCart();
  const [step, setStep] = useState<CheckoutState>("cart");
  const [orderForm, setOrderForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [orderError, setOrderError] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<number | null>(null);

  if (!open) return null;

  async function submitOrder(e: React.FormEvent) {
    e.preventDefault();
    setOrderError(null);
    if (!orderForm.name.trim()) return setOrderError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(orderForm.email)) return setOrderError("Please enter a valid email.");
    if (items.length === 0) return setOrderError("Your cart is empty.");

    setStep("submitting");
    try {
      const result = await api.placeOrder({
        customer_name: orderForm.name.trim(),
        customer_email: orderForm.email.trim(),
        customer_phone: orderForm.phone.trim(),
        notes: orderForm.notes.trim(),
        items: items.map((i) => ({ product: i.id, quantity: i.qty })),
      });
      setOrderId(result.id);
      setStep("success");
      clear();
    } catch (err: unknown) {
      setOrderError(err instanceof Error ? err.message : "Order failed. Please try again.");
      setStep("error");
    }
  }

  function resetDrawer() {
    setStep("cart");
    setOrderError(null);
    setOrderId(null);
    setOrderForm({ name: "", email: "", phone: "", notes: "" });
  }

  const total = items.length;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/60" onClick={() => { setOpen(false); resetDrawer(); }} />
      <aside className="absolute right-0 top-0 h-full w-full sm:w-[440px] bg-white shadow-2xl flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
          <div>
            <p className="text-red-600 text-[10px] tracking-[0.3em] font-bold">DRAVTECH</p>
            <h3 className="text-lg font-semibold">
              {step === "form" || step === "submitting" ? "Checkout" : step === "success" ? "Order Confirmed" : "Your Cart"}
            </h3>
          </div>
          <button onClick={() => { setOpen(false); resetDrawer(); }}
            className="text-2xl text-neutral-500 hover:text-red-600" aria-label="Close cart">×</button>
        </div>

        {/* ── Success ── */}
        {step === "success" && (
          <div className="flex-1 flex flex-col items-center justify-center px-8 py-16 text-center gap-4">
            <div className="text-5xl">✅</div>
            <h4 className="text-xl font-semibold">Order #{orderId} placed!</h4>
            <p className="text-sm text-neutral-600">We'll confirm via email and reach out within one business day.</p>
            <button onClick={() => { setOpen(false); resetDrawer(); }}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-widest px-6 py-3">
              DONE
            </button>
          </div>
        )}

        {/* ── Checkout form ── */}
        {(step === "form" || step === "submitting" || step === "error") && (
          <form onSubmit={submitOrder} className="flex-1 flex flex-col overflow-y-auto">
            <div className="flex-1 px-6 py-6 space-y-4">
              <p className="text-xs text-neutral-500 tracking-widest">{total} item{total !== 1 ? "s" : ""} in cart</p>
              <div className="space-y-3">
                <label className="block">
                  <span className="block text-[11px] tracking-widest font-bold mb-1.5">NAME *</span>
                  <input required value={orderForm.name} onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                    className="w-full border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-red-600 focus:bg-white outline-none" placeholder="Jane Doe" />
                </label>
                <label className="block">
                  <span className="block text-[11px] tracking-widest font-bold mb-1.5">EMAIL *</span>
                  <input required type="email" value={orderForm.email} onChange={(e) => setOrderForm({ ...orderForm, email: e.target.value })}
                    className="w-full border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-red-600 focus:bg-white outline-none" placeholder="jane@company.com" />
                </label>
                <label className="block">
                  <span className="block text-[11px] tracking-widest font-bold mb-1.5">PHONE</span>
                  <input value={orderForm.phone} onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                    className="w-full border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-red-600 focus:bg-white outline-none" placeholder="+254 700 000 000" />
                </label>
                <label className="block">
                  <span className="block text-[11px] tracking-widest font-bold mb-1.5">NOTES</span>
                  <textarea rows={3} value={orderForm.notes} onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                    className="w-full border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-red-600 focus:bg-white outline-none resize-none" placeholder="Size, colour, delivery instructions…" />
                </label>
                {orderError && <div className="text-xs text-red-600 border-l-2 border-red-600 pl-3">{orderError}</div>}
              </div>
            </div>
            <div className="border-t border-neutral-200 p-5 space-y-3">
              <button type="submit" disabled={step === "submitting"}
                className="block w-full text-center bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold tracking-widest px-5 py-3">
                {step === "submitting" ? "PLACING ORDER…" : "CONFIRM ORDER →"}
              </button>
              <button type="button" onClick={() => { setStep("cart"); setOrderError(null); }}
                className="w-full text-[11px] tracking-widest text-neutral-500 hover:text-red-600">
                ← BACK TO CART
              </button>
            </div>
          </form>
        )}

        {/* ── Cart items ── */}
        {step === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="px-6 py-16 text-center text-sm text-neutral-500">
                  Your cart is empty.
                  <div className="mt-2 h-[2px] w-10 bg-red-600 mx-auto" />
                </div>
              ) : (
                <ul className="divide-y divide-neutral-200">
                  {items.map((i) => (
                    <li key={i.id} className="flex gap-4 p-4">
                      <img src={i.img} alt={i.name} className="w-20 h-20 object-cover bg-neutral-100" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-neutral-900 truncate">{i.name}</p>
                        <p className="text-xs text-red-600 font-bold mt-0.5">{i.price}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <button onClick={() => dec(i.id)} className="w-7 h-7 border border-neutral-300 hover:border-red-600 text-sm">−</button>
                          <span className="text-sm w-6 text-center">{i.qty}</span>
                          <button onClick={() => inc(i.id)} className="w-7 h-7 border border-neutral-300 hover:border-red-600 text-sm">+</button>
                          <button onClick={() => remove(i.id)} className="ml-auto text-[11px] tracking-widest text-neutral-500 hover:text-red-600">REMOVE</button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="border-t border-neutral-200 p-5 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="tracking-widest text-neutral-500">ITEMS</span>
                <span className="font-bold">{total}</span>
              </div>
              <button onClick={() => setStep("form")} disabled={items.length === 0}
                className="block w-full text-center bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white text-xs font-bold tracking-widest px-5 py-3">
                CHECKOUT →
              </button>
              {items.length > 0 && (
                <button onClick={clear} className="w-full text-[11px] tracking-widest text-neutral-500 hover:text-red-600">CLEAR CART</button>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
