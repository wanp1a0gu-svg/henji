"use client";

import { useEffect, useState } from "react";
import { Sparkles, Gem, Truck, Info, ShieldCheck, RotateCcw, Landmark, ArrowRight, X } from "lucide-react";
import { getUiMessages } from "@/lib/ui-i18n";
import { ShippingForm, EMPTY_SHIP, shipReady, type ShipInfo } from "./ShippingForm";
import { notifyOrder, shipToText } from "@/lib/notify";
import { Locale } from "@/lib/i18n";
import { getShopMessages } from "@/lib/shop-i18n";
import {
  SHOP_PRODUCTS,
  SHOP_CATEGORIES,
  SHOP_GROUPS,
  SHOP_GROUP_ORDER,
  USAGE_EN,
  USAGE_ZH,
  type ShopProduct,
  type ShopCategory,
} from "@/lib/shop-data";
import { getPayMessages } from "@/lib/pay-i18n";
import { PayPalButton } from "./PayPalButton";
import { BalancePayButton } from "./BalancePayButton";
import { getAuthMessages } from "@/lib/auth-i18n";
import { getCloud } from "@/lib/cloud";
import { fetchStock, stockInfo, type StockMap } from "@/lib/shop-stock";
import { useAuth } from "./AuthProvider";

const BADGE_STYLE: Record<string, string> = {
  bestseller: "border-accent/40 bg-[#120f0b]/85 text-accent-light",
  premium: "border-accent/30 bg-[#12100d]/90 text-accent",
  new: "border-white/20 bg-black/70 text-foreground",
};

export function ShopContent({ locale }: { locale: Locale }) {
  const s = getShopMessages(locale);
  const pay = getPayMessages(locale);
  const a = getAuthMessages(locale);
  const { user, openAuth } = useAuth();
  const [customInfo, setCustomInfo] = useState({ name: "", text: "" });
  const [ship, setShip] = useState<ShipInfo>(EMPTY_SHIP);
  const ui = getUiMessages(locale);
  const customReady = (p: ShopProduct) =>
    p.id !== "custom" || (customInfo.name.trim() !== "" && customInfo.text.trim() !== "");
  const [activeId, setActiveId] = useState<string>("");
  const [stock, setStock] = useState<StockMap>({});
  useEffect(() => {
    let alive = true;
    fetchStock().then((m) => {
      if (alive) setStock(m);
    });
    return () => {
      alive = false;
    };
  }, []);
  const [paidId, setPaidId] = useState<string>("");
  const [cat, setCat] = useState<ShopCategory | "all">("all");
  const isZh = locale === "zh";

  const activeProduct = SHOP_PRODUCTS.find((p) => p.id === activeId) || null;

  useEffect(() => {
    if (!activeId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId("");
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeId]);

  const catLabel = (c: ShopCategory) =>
    c === "wealth"
      ? s.catWealth
      : c === "relation"
        ? s.catRelation
        : c === "protection"
          ? s.catProtection
          : c === "clearing"
            ? s.catClearing
            : s.catCustom;

  const shown = cat === "all" ? SHOP_PRODUCTS : SHOP_PRODUCTS.filter((p) => p.category === cat);

  const badgeLabel = (p: ShopProduct) =>
    p.badge === "bestseller"
      ? s.badgeBest
      : p.badge === "premium"
        ? s.badgePremium
        : p.badge === "new"
          ? s.badgeNew
          : "";

  return (
    <main className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative px-6 pb-8 pt-16 text-center sm:pb-12 sm:pt-24">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[120px]" />
        </div>
        <div className="mx-auto mb-4 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-accent/60" />
          <p className="text-xs uppercase tracking-[0.32em] text-accent">{s.eyebrow}</p>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-accent/60" />
        </div>
        <h1 className="mx-auto mb-5 max-w-3xl font-serif text-3xl font-light leading-tight text-gradient sm:text-4xl md:text-5xl">
          {s.title}
        </h1>
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {s.subtitle}
        </p>
      </section>

      {/* Category filter */}
      <section className="px-6 pb-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2">
          {(["all", ...SHOP_CATEGORIES] as (ShopCategory | "all")[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCat(c);
                setActiveId("");
              }}
              className={`rounded-full px-4 py-1.5 text-xs transition ${
                cat === c
                  ? "bg-accent font-medium text-background"
                  : "border border-white/10 bg-white/[0.03] text-muted hover:border-accent/35 hover:text-foreground"
              }`}
            >
              {c === "all" ? s.all : catLabel(c as ShopCategory)}
            </button>
          ))}
        </div>
      </section>

      {/* Unified Craft & Care Strip */}
      <section className="px-6 pb-10">
        <div className="mx-auto max-w-6xl rounded-2xl border border-accent/15 bg-gradient-to-r from-accent/[0.05] via-white/[0.02] to-accent/[0.04] px-5 py-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-serif text-[11px] text-accent">
                {isZh ? "工" : "01"}
              </span>
              <div>
                <p className="text-xs font-medium text-foreground/95">{s.craftLabel}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted/85">{s.natural}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-serif text-[11px] text-accent">
                {isZh ? "养" : "02"}
              </span>
              <div>
                <p className="text-xs font-medium text-foreground/95">{s.usageLabel}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted/85">
                  {isZh ? USAGE_ZH : USAGE_EN}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-serif text-[11px] text-accent">
                {isZh ? "寄" : "03"}
              </span>
              <div>
                <p className="text-xs font-medium text-foreground/95">{s.shipLabel}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted/85">{s.shipping}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Gallery */}
      <section className="px-6 pb-12">
        <div className="mx-auto max-w-6xl space-y-12">
          {SHOP_GROUP_ORDER.filter((g) => shown.some((p) => p.group === g)).map((g) => {
            const groupItems = shown.filter((p) => p.group === g);
            return (
              <div key={g}>
                <div className="mb-5 flex items-center gap-3">
                  <h2 className="font-serif text-lg tracking-wide text-foreground/95">
                    {isZh ? SHOP_GROUPS[g].zh : SHOP_GROUPS[g].en}
                  </h2>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-muted/70">
                    {groupItems.length}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-accent/25 to-transparent" />
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {groupItems.map((p) => {
                    const st = stockInfo(stock, p.id);
                    return (
                      <article
                        key={p.id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-accent/15 bg-gradient-to-b from-white/[0.032] to-white/[0.012] shadow-[0_18px_48px_rgba(0,0,0,0.45)] transition duration-300 hover:border-accent/35 hover:shadow-[0_22px_60px_rgba(0,0,0,0.6),0_0_36px_rgba(201,168,124,0.07)]"
                      >
                        {/* Image */}
                        <button
                          type="button"
                          onClick={() => !st.soldOut && setActiveId(p.id)}
                          disabled={st.soldOut}
                          className="relative block aspect-square w-full overflow-hidden bg-[#12100d] text-start disabled:cursor-default"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={p.image}
                            alt={isZh ? p.nameZh : p.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807]/55 via-transparent to-transparent opacity-80" />
                          {p.badge && (
                            <span
                              className={`absolute start-3 top-3 rounded-full border px-2.5 py-1 text-[10px] tracking-[0.1em] backdrop-blur-md ${BADGE_STYLE[p.badge]}`}
                            >
                              {badgeLabel(p)}
                            </span>
                          )}
                        </button>

                        {/* Info */}
                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-baseline justify-between gap-3">
                            <h3 className="font-serif text-lg font-normal tracking-wide text-foreground transition group-hover:text-accent-light">
                              {isZh ? p.nameZh : p.name}
                            </h3>
                            <span className="shrink-0 font-serif text-lg text-accent">${p.price}</span>
                          </div>

                          <p className="mt-2.5 flex-1 text-xs leading-[1.7] text-muted/90">
                            {isZh ? p.descZh : p.desc}
                          </p>

                          {st.low && (
                            <p className="mt-2.5 text-[11px] text-amber-200/80">
                              {s.onlyLeft.replace("{n}", String(st.stock))}
                            </p>
                          )}

                          <div className="mt-5 border-t border-white/[0.07] pt-4">
                            {st.soldOut ? (
                              <span className="flex w-full items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs text-muted/70">
                                {s.soldOut}
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setActiveId(p.id)}
                                className="flex w-full items-center justify-center gap-1.5 rounded-full border border-accent/45 bg-accent/10 px-4 py-2 text-xs font-medium tracking-wide text-accent-light transition hover:border-accent hover:bg-accent hover:text-background"
                              >
                                <span>{s.buy}</span>
                                <ArrowRight size={13} className="transition group-hover:translate-x-0.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Shipping / notes */}
      <section className="px-6 pb-10">
        <div className="mx-auto max-w-6xl">
          <div className="glass rounded-2xl p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <Truck size={15} className="mt-0.5 shrink-0 text-accent" />
                <p className="text-[11px] leading-relaxed text-muted">{s.shipping}</p>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw size={15} className="mt-0.5 shrink-0 text-accent" />
                <p className="text-[11px] leading-relaxed text-muted">{s.returns}</p>
              </div>
              <div className="flex items-start gap-3">
                <Landmark size={15} className="mt-0.5 shrink-0 text-accent" />
                <p className="text-[11px] leading-relaxed text-muted">{s.customs}</p>
              </div>
            </div>
            <p className="mt-5 flex items-start gap-2 border-t border-white/[0.06] pt-4 text-[10px] leading-relaxed text-muted/60">
              <Info size={12} className="mt-0.5 shrink-0 text-accent/70" />
              {s.natural}
            </p>
          </div>
        </div>
      </section>

      {/* CTA + disclaimer */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/[0.08] bg-gradient-to-br from-accent/10 via-transparent to-transparent p-8 text-center sm:p-12">
          <Gem size={22} className="mx-auto mb-4 text-accent" />
          <h2 className="mb-6 font-serif text-2xl font-light sm:text-3xl">{s.ctaTitle}</h2>
          <a
            href={`/${locale}/bazi`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-background shadow-lg shadow-accent/20 transition hover:bg-accent-light"
          >
            <Sparkles size={16} />
            {s.ctaBazi}
          </a>
        </div>
        <p className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2 text-center text-[10px] leading-relaxed text-muted/60">
          <ShieldCheck size={11} className="mt-0.5 shrink-0" />
          {s.disclaimer}
        </p>
      </section>

      {/* Quick-View & Checkout Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveId("");
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-accent/25 bg-[#110f0c] shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveId("")}
              aria-label="Close"
              className="absolute end-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-muted backdrop-blur-sm transition hover:border-accent/40 hover:text-foreground"
            >
              <X size={15} />
            </button>

            <div className="grid md:grid-cols-[0.92fr_1.08fr]">
              {/* Left: Studio Photo */}
              <div className="relative aspect-square bg-[#0d0b09] md:aspect-auto md:min-h-[420px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeProduct.image}
                  alt={isZh ? activeProduct.nameZh : activeProduct.name}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5">
                  <p className="font-serif text-xl text-foreground">
                    {isZh ? activeProduct.nameZh : activeProduct.name}
                  </p>
                  <p className="mt-0.5 text-xs text-accent">
                    {isZh ? activeProduct.name : activeProduct.nameZh} · ${activeProduct.price}
                  </p>
                </div>
              </div>

              {/* Right: Details & Checkout */}
              <div className="flex flex-col p-5 sm:p-6">
                <p className="text-[10px] uppercase tracking-[0.25em] text-accent">{s.eyebrow}</p>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  <h2 className="font-serif text-2xl font-light text-foreground">
                    {isZh ? activeProduct.nameZh : activeProduct.name}
                  </h2>
                  <span className="font-serif text-2xl text-accent">${activeProduct.price}</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">
                  {isZh ? activeProduct.descZh : activeProduct.desc}
                </p>

                <div className="mt-4 space-y-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-[11px] leading-relaxed">
                  <div>
                    <span className="text-accent/80">{s.craftLabel}：</span>
                    <span className="text-muted">
                      {isZh ? activeProduct.specZh : activeProduct.spec}
                    </span>
                  </div>
                  <div>
                    <span className="text-accent/80">{s.usageLabel}：</span>
                    <span className="text-muted">
                      {isZh ? activeProduct.usageZh : activeProduct.usage}
                    </span>
                  </div>
                </div>

                {stockInfo(stock, activeProduct.id).low && (
                  <p className="mt-2.5 text-[11px] text-amber-200/80">
                    {s.onlyLeft.replace("{n}", String(stockInfo(stock, activeProduct.id).stock))}
                  </p>
                )}

                <div className="mt-4">
                  {paidId === activeProduct.id ? (
                    <p className="rounded-xl border border-green-500/20 bg-green-500/10 px-3 py-3 text-xs leading-relaxed text-green-300">
                      {pay.shopSuccess}
                    </p>
                  ) : user ? (
                    <>
                      <ShippingForm ui={ui} value={ship} onChange={setShip} />
                      {activeProduct.id === "custom" && (
                        <div className="mb-3 space-y-2 rounded-xl border border-accent/20 bg-accent/[0.04] p-3">
                          <input
                            value={customInfo.name}
                            onChange={(e) => setCustomInfo({ ...customInfo, name: e.target.value })}
                            placeholder={ui.customNameLabel}
                            className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-foreground placeholder:text-muted/50 focus:border-accent/40 focus:outline-none"
                          />
                          <textarea
                            value={customInfo.text}
                            onChange={(e) => setCustomInfo({ ...customInfo, text: e.target.value })}
                            placeholder={ui.customTextLabel}
                            rows={2}
                            className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-foreground placeholder:text-muted/50 focus:border-accent/40 focus:outline-none"
                          />
                        </div>
                      )}
                      {!customReady(activeProduct) ? (
                        <p className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-3 py-3 text-center text-[11px] text-amber-200/90">
                          {ui.customFillHint}
                        </p>
                      ) : !shipReady(ship) ? (
                        <p className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-3 py-3 text-center text-[11px] text-amber-200/90">
                          {ui.shipHint}
                        </p>
                      ) : (
                        <>
                          <PayPalButton
                            product={"shop:" + activeProduct.id}
                            locale={locale}
                            onSuccess={async (order: any) => {
                              setPaidId(activeProduct.id);
                              notifyOrder("paid", order.payerEmail || (user && user.email), locale, {
                                product: "shop:" + activeProduct.id,
                                productName: activeProduct.nameZh || activeProduct.name || activeProduct.id,
                                amount: order.amount || String(activeProduct.price),
                                currency: order.currency || "USD",
                                shipTo: shipToText(ship),
                              });
                              try {
                                await getCloud().database.from("payment_orders").insert({
                                  owner_id: user ? user.id : null,
                                  method: "paypal",
                                  amount: order.amount || String(activeProduct.price),
                                  currency: order.currency || "USD",
                                  product: order.product || "shop:" + activeProduct.id,
                                  status: "completed",
                                  paypal_order_id: order.orderId || null,
                                  payer_email: order.payerEmail || null,
                                  contact: ship.phone.trim() || order.payerEmail || null,
                                  shipping_address: shipReady(ship) ? { ...ship } : order.shipping || null,
                                  payer_note:
                                    activeProduct.id === "custom"
                                      ? JSON.stringify({
                                          name: customInfo.name.trim(),
                                          text: customInfo.text.trim(),
                                        })
                                      : null,
                                  capture_raw: order,
                                });
                              } catch (e) {
                                console.error("[order] shop insert failed", e);
                                try {
                                  localStorage.setItem(
                                    "traces_pending_order",
                                    JSON.stringify({
                                      order,
                                      product: activeProduct.id,
                                      at: new Date().toISOString(),
                                    })
                                  );
                                } catch {}
                              }
                            }}
                          />
                          <BalancePayButton
                            product={"shop:" + activeProduct.id}
                            locale={locale}
                            shipping={shipReady(ship) ? { ...ship } : null}
                            onSuccess={() => {
                              setPaidId(activeProduct.id);
                              notifyOrder("paid", user && user.email, locale, {
                                product: "shop:" + activeProduct.id,
                                productName: activeProduct.nameZh || activeProduct.name || activeProduct.id,
                                amount: String(activeProduct.price),
                                currency: "USD",
                                shipTo: shipToText(ship),
                              });
                            }}
                          />
                        </>
                      )}
                    </>
                  ) : (
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-center">
                      <p className="mb-3 text-xs text-muted">{pay.loginToBuy}</p>
                      <button
                        type="button"
                        onClick={openAuth}
                        className="rounded-full border border-accent/40 bg-accent/15 px-5 py-2 text-xs font-medium text-accent transition hover:bg-accent hover:text-background"
                      >
                        {a.gateCta}
                      </button>
                    </div>
                  )}
                </div>

                <p className="mt-4 text-[10px] leading-relaxed text-muted/60">{s.disclaimer}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
