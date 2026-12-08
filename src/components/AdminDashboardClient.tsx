"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart3,
  Download,
  FileText,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  Lock,
  LogOut,
  MapPin,
  MessageSquareQuote,
  Package,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { EnquiryStatus, SiteStore } from "@/types";
import { formatGbp, formatUkDate } from "@/lib/validation";

const STATUSES: EnquiryStatus[] = [
  "New Enquiry",
  "Contacted",
  "Quote Sent",
  "Confirmed",
  "Completed",
  "Cancelled",
];

type TabKey =
  | "enquiries"
  | "settings"
  | "packages"
  | "locations"
  | "testimonials"
  | "faqs"
  | "gallery"
  | "articles";

export function AdminDashboardClient() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [store, setStore] = useState<SiteStore | null>(null);
  const [tab, setTab] = useState<TabKey>("enquiries");
  const [kindFilter, setKindFilter] = useState<string>("all");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  async function loadStore() {
    const authRes = await fetch("/api/admin/login");
    if (!authRes.ok) {
      setAuthenticated(false);
      return;
    }
    const authData = await authRes.json();
    if (!authData.authenticated) {
      setAuthenticated(false);
      return;
    }
    const res = await fetch("/api/admin/store");
    if (res.ok) {
      const data = (await res.json()) as SiteStore;
      setStore(data);
      setAuthenticated(true);
    } else {
      setAuthenticated(false);
    }
  }

  useEffect(() => {
    loadStore();
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      setLoginError(d.error || "Invalid passphrase.");
      return;
    }
    setPassword("");
    await loadStore();
  }

  async function handleLogout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
    setStore(null);
  }

  async function savePatch(patch: Partial<SiteStore> & { enquiryUpdate?: unknown }) {
    setSaving(true);
    setToast("");
    try {
      const res = await fetch("/api/admin/store", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (res.ok) {
        const data = await res.json();
        setStore(data.store);
        setToast("Changes saved and published live.");
      }
    } finally {
      setSaving(false);
    }
  }

  if (authenticated === null) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-[#252525]/70">
        Verifying administrator session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-[#722F37]/30 bg-[#F5F0E7] p-8 text-[#252525]">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#722F37]/40 bg-[#681D2C]/30 text-[#722F37]">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="mt-5 font-editorial text-3xl text-[#252525]">
          Admin Portal
        </h1>
        <p className="mt-2 text-sm text-[#252525]/70">
          Sign in to manage bookings, corporate/wedding enquiries, GBP
          packages, UK locations, and site content.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-passphrase"
              className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#252525]/70"
            >
              Administrator Passphrase
            </label>
            <input
              id="admin-passphrase"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter passphrase"
              className="min-h-[46px] w-full rounded-lg border border-[#252525]/20 bg-[#FAF7F0] px-4 text-sm text-[#252525] focus:border-[#722F37] focus:outline-none"
            />
          </div>
          {loginError && (
            <p className="text-xs text-red-300">{loginError}</p>
          )}
          <button
            type="submit"
            className="min-h-[46px] w-full rounded-full bg-[#252525] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]"
          >
            Sign In
          </button>
          <p className="text-[11px] text-[#252525]/45">
            Default development passphrase: <code>VirsaAdmin2026!</code>{" "}
            (override via <code>ADMIN_PASSWORD</code> env var).
          </p>
        </form>
      </div>
    );
  }

  if (!store) return null;

  const filteredEnquiries =
    kindFilter === "all"
      ? store.enquiries
      : store.enquiries.filter((e) => e.kind === kindFilter);

  const corporateCount = store.enquiries.filter(
    (e) => e.kind === "corporate"
  ).length;
  const weddingCount = store.enquiries.filter(
    (e) => e.kind === "wedding"
  ).length;
  const confirmedCount = store.enquiries.filter(
    (e) => e.status === "Confirmed"
  ).length;

  const tabs: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: "enquiries", label: "Enquiries", icon: Inbox },
    { key: "settings", label: "Site & Contact", icon: Globe },
    { key: "packages", label: "GBP Packages", icon: Package },
    { key: "locations", label: "UK Locations", icon: MapPin },
    { key: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
    { key: "faqs", label: "FAQs", icon: HelpCircle },
    { key: "gallery", label: "Gallery", icon: ImageIcon },
    { key: "articles", label: "Journal", icon: FileText },
  ];

  return (
    <div className="space-y-8 text-[#252525]">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#252525]/12 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="eyebrow">Punjab Bhangra Crew CMS</p>
          <h1 className="font-editorial text-4xl text-[#252525]">
            Operations &amp; Enquiries Dashboard
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/api/admin/enquiries/export"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#722F37]/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#722F37] hover:bg-[#252525] hover:text-[#0B0B0D]"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#252525]/20 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#252525]/80 hover:border-red-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Total Enquiries", val: store.enquiries.length },
          { label: "Corporate B2B", val: corporateCount },
          { label: "Wedding Enquiries", val: weddingCount },
          { label: "Confirmed Bookings", val: confirmedCount },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#252525]/12 bg-[#F5F0E7] p-5"
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#252525]/55">
              <span>{stat.label}</span>
              <BarChart3 className="h-4 w-4 text-[#722F37]" />
            </div>
            <p className="mt-2 font-editorial text-4xl text-[#722F37]">
              {stat.val}
            </p>
          </div>
        ))}
      </div>

      {toast && (
        <div className="rounded-xl border border-[#722F37]/40 bg-[#252525]/15 px-4 py-3 text-xs text-[#722F37]">
          {toast}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                active
                  ? "border-[#722F37] bg-[#252525] text-[#0B0B0D]"
                  : "border-[#252525]/20 bg-[#F5F0E7] text-[#252525]/80 hover:border-[#722F37]/50"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab: Enquiries */}
      {tab === "enquiries" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {["all", "corporate", "wedding", "general"].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setKindFilter(k)}
                className={`rounded-full border px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] ${
                  kindFilter === k
                    ? "border-[#722F37] text-[#722F37]"
                    : "border-[#252525]/20 text-[#252525]/65"
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          {filteredEnquiries.length === 0 ? (
            <div className="rounded-2xl border border-[#252525]/12 bg-[#F5F0E7] p-8 text-center text-sm text-[#252525]/65">
              No enquiries recorded in this filter yet. Submissions from{" "}
              <code>/book</code> and <code>/corporate-events</code> appear here
              automatically.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEnquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="rounded-2xl border border-[#252525]/12 bg-[#F5F0E7] p-6"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#252525]/12 pb-4 sm:flex-row sm:items-center">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#722F37]">
                        {enq.reference} • {enq.kind}
                      </span>
                      <h3 className="mt-1 font-editorial text-2xl">
                        {enq.contactName}{" "}
                        {enq.companyName ? `(${enq.companyName})` : ""}
                      </h3>
                      <p className="text-xs text-[#252525]/60">
                        {enq.email} • {enq.phone} • Submitted{" "}
                        {formatUkDate(enq.createdAt)}
                      </p>
                    </div>
                    <select
                      value={enq.status}
                      onChange={(e) =>
                        savePatch({
                          enquiryUpdate: {
                            id: enq.id,
                            status: e.target.value as EnquiryStatus,
                          },
                        })
                      }
                      className="min-h-[42px] rounded-lg border border-[#722F37]/40 bg-[#FAF7F0] px-3 text-xs text-[#722F37]"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-2 text-xs text-[#252525]/80 sm:grid-cols-3">
                    <p>
                      <strong>Services:</strong> {enq.services.join(", ")}
                    </p>
                    <p>
                      <strong>Event Date:</strong> {formatUkDate(enq.eventDate)}{" "}
                      ({enq.preferredTime})
                    </p>
                    <p>
                      <strong>Location:</strong> {enq.location} ({enq.postcode})
                    </p>
                    <p>
                      <strong>Guests:</strong> {enq.guestCount}
                    </p>
                    <p>
                      <strong>Budget:</strong> {enq.budgetGbp}
                    </p>
                    <p>
                      <strong>Event Type:</strong> {enq.eventType}
                    </p>
                  </div>
                  {enq.requirements && (
                    <p className="mt-3 rounded-lg bg-[#FAF7F0] p-3 text-xs text-[#252525]/75">
                      {enq.requirements}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Site & Contact */}
      {tab === "settings" && (
        <div className="space-y-4 rounded-2xl border border-[#252525]/12 bg-[#F5F0E7] p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {(
              [
                ["brandName", "Brand Name"],
                ["phone", "UK Phone"],
                ["whatsappNumber", "WhatsApp Number (Optional)"],
                ["email", "General Email"],
                ["corporateEmail", "Corporate Email"],
                ["officeAddress", "Office Address"],
                ["heroHeadline", "Hero Headline"],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className="mb-1 block text-xs uppercase tracking-[0.14em] text-[#252525]/65">
                  {label}
                </label>
                <input
                  value={store.settings[key]}
                  onChange={(e) =>
                    setStore({
                      ...store,
                      settings: { ...store.settings, [key]: e.target.value },
                    })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-[#252525]/20 bg-[#FAF7F0] px-3 text-sm"
                />
              </div>
            ))}
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.14em] text-[#252525]/65">
              Hero Subheadline
            </label>
            <textarea
              rows={2}
              value={store.settings.heroSubheadline}
              onChange={(e) =>
                setStore({
                  ...store,
                  settings: {
                    ...store.settings,
                    heroSubheadline: e.target.value,
                  },
                })
              }
              className="w-full rounded-lg border border-[#252525]/20 bg-[#FAF7F0] p-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.14em] text-[#252525]/65">
              Insurance &amp; Compliance Note
            </label>
            <textarea
              rows={2}
              value={store.settings.insuranceNote}
              onChange={(e) =>
                setStore({
                  ...store,
                  settings: {
                    ...store.settings,
                    insuranceNote: e.target.value,
                  },
                })
              }
              className="w-full rounded-lg border border-[#252525]/20 bg-[#FAF7F0] p-3 text-sm"
            />
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={() => savePatch({ settings: store.settings })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#252525] px-6 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]"
          >
            <Save className="h-4 w-4" />
            Save Site Settings
          </button>
        </div>
      )}

      {/* Tab: GBP Packages */}
      {tab === "packages" && (
        <div className="space-y-6">
          {store.services.map((srv, sIdx) => (
            <div
              key={srv.slug}
              className="rounded-2xl border border-[#252525]/12 bg-[#F5F0E7] p-6"
            >
              <h3 className="font-editorial text-2xl text-[#722F37]">
                {srv.title}
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {srv.packages.map((pkg, pIdx) => (
                  <div
                    key={pkg.id}
                    className="space-y-2 rounded-xl border border-[#252525]/12 bg-[#FAF7F0] p-4"
                  >
                    <input
                      value={pkg.name}
                      onChange={(e) => {
                        const next = structuredClone(store.services);
                        next[sIdx].packages[pIdx].name = e.target.value;
                        setStore({ ...store, services: next });
                      }}
                      className="w-full rounded border border-[#252525]/20 bg-[#F5F0E7] px-2.5 py-1.5 text-sm"
                    />
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#722F37]">£</span>
                      <input
                        type="number"
                        value={pkg.priceFromGbp}
                        onChange={(e) => {
                          const next = structuredClone(store.services);
                          next[sIdx].packages[pIdx].priceFromGbp =
                            Number(e.target.value) || 0;
                          setStore({ ...store, services: next });
                        }}
                        className="w-full rounded border border-[#252525]/20 bg-[#F5F0E7] px-2.5 py-1.5 text-sm"
                      />
                      <span className="text-xs text-[#252525]/55">
                        ({formatGbp(pkg.priceFromGbp)})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button
            type="button"
            disabled={saving}
            onClick={() => savePatch({ services: store.services })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#252525] px-6 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]"
          >
            <Save className="h-4 w-4" />
            Save All Packages
          </button>
        </div>
      )}

      {/* Tab: UK Locations */}
      {tab === "locations" && (
        <div className="space-y-4 rounded-2xl border border-[#252525]/12 bg-[#F5F0E7] p-6">
          <p className="text-sm text-[#252525]/70">
            Enable or disable UK service locations. Only active locations are
            published on the website and sitemap.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {store.locations.map((loc, idx) => (
              <label
                key={loc.slug}
                className="flex cursor-pointer items-center justify-between rounded-xl border border-[#252525]/12 bg-[#FAF7F0] p-4"
              >
                <div>
                  <p className="font-editorial text-xl">{loc.city}</p>
                  <p className="text-xs text-[#252525]/55">{loc.region}</p>
                </div>
                <input
                  type="checkbox"
                  checked={loc.active}
                  onChange={(e) => {
                    const next = [...store.locations];
                    next[idx] = { ...loc, active: e.target.checked };
                    setStore({ ...store, locations: next });
                  }}
                  className="h-5 w-5 accent-[#D4AF37]"
                />
              </label>
            ))}
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={() => savePatch({ locations: store.locations })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#252525] px-6 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]"
          >
            <Save className="h-4 w-4" />
            Save UK Coverage
          </button>
        </div>
      )}

      {/* Tab: Testimonials */}
      {tab === "testimonials" && (
        <div className="space-y-4">
          {store.testimonials.map((t, idx) => (
            <div
              key={t.id}
              className="space-y-3 rounded-2xl border border-[#252525]/12 bg-[#F5F0E7] p-5"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  value={t.clientName}
                  onChange={(e) => {
                    const next = [...store.testimonials];
                    next[idx] = { ...t, clientName: e.target.value };
                    setStore({ ...store, testimonials: next });
                  }}
                  placeholder="Client Name"
                  className="rounded-lg border border-[#252525]/20 bg-[#FAF7F0] px-3 py-2 text-sm"
                />
                <input
                  value={t.roleOrEvent}
                  onChange={(e) => {
                    const next = [...store.testimonials];
                    next[idx] = { ...t, roleOrEvent: e.target.value };
                    setStore({ ...store, testimonials: next });
                  }}
                  placeholder="Event / Role"
                  className="rounded-lg border border-[#252525]/20 bg-[#FAF7F0] px-3 py-2 text-sm"
                />
                <input
                  value={t.verifiedLabel}
                  onChange={(e) => {
                    const next = [...store.testimonials];
                    next[idx] = { ...t, verifiedLabel: e.target.value };
                    setStore({ ...store, testimonials: next });
                  }}
                  placeholder="Verification Note"
                  className="rounded-lg border border-[#252525]/20 bg-[#FAF7F0] px-3 py-2 text-sm"
                />
              </div>
              <textarea
                rows={2}
                value={t.quote}
                onChange={(e) => {
                  const next = [...store.testimonials];
                  next[idx] = { ...t, quote: e.target.value };
                  setStore({ ...store, testimonials: next });
                }}
                className="w-full rounded-lg border border-[#252525]/20 bg-[#FAF7F0] p-3 text-sm"
              />
            </div>
          ))}
          <button
            type="button"
            disabled={saving}
            onClick={() => savePatch({ testimonials: store.testimonials })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#252525] px-6 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]"
          >
            <Save className="h-4 w-4" />
            Save Testimonials
          </button>
        </div>
      )}

      {/* Tab: FAQs */}
      {tab === "faqs" && (
        <div className="space-y-4">
          {store.faqs.map((f, idx) => (
            <div
              key={f.id}
              className="space-y-3 rounded-2xl border border-[#252525]/12 bg-[#F5F0E7] p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <input
                  value={f.question}
                  onChange={(e) => {
                    const next = [...store.faqs];
                    next[idx] = { ...f, question: e.target.value };
                    setStore({ ...store, faqs: next });
                  }}
                  className="w-full rounded-lg border border-[#252525]/20 bg-[#FAF7F0] px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() =>
                    setStore({
                      ...store,
                      faqs: store.faqs.filter((x) => x.id !== f.id),
                    })
                  }
                  aria-label="Delete FAQ"
                  className="rounded-lg border border-[#252525]/20 p-2 text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <textarea
                rows={2}
                value={f.answer}
                onChange={(e) => {
                  const next = [...store.faqs];
                  next[idx] = { ...f, answer: e.target.value };
                  setStore({ ...store, faqs: next });
                }}
                className="w-full rounded-lg border border-[#252525]/20 bg-[#FAF7F0] p-3 text-sm"
              />
            </div>
          ))}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                setStore({
                  ...store,
                  faqs: [
                    ...store.faqs,
                    {
                      id: `faq-${Date.now()}`,
                      category: "General",
                      question: "New Frequently Asked Question",
                      answer: "Add your detailed answer here.",
                    },
                  ],
                })
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#252525]/25 px-5 py-2 text-xs uppercase tracking-[0.14em]"
            >
              <Plus className="h-4 w-4" />
              Add FAQ
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => savePatch({ faqs: store.faqs })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#252525] px-6 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]"
            >
              <Save className="h-4 w-4" />
              Save FAQs
            </button>
          </div>
        </div>
      )}

      {/* Tab: Gallery */}
      {tab === "gallery" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {store.gallery.map((g, idx) => (
              <div
                key={g.id}
                className="space-y-2 rounded-2xl border border-[#252525]/12 bg-[#F5F0E7] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={g.title}
                    onChange={(e) => {
                      const next = [...store.gallery];
                      next[idx] = { ...g, title: e.target.value };
                      setStore({ ...store, gallery: next });
                    }}
                    className="w-full rounded border border-[#252525]/20 bg-[#FAF7F0] px-3 py-1.5 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setStore({
                        ...store,
                        gallery: store.gallery.filter((x) => x.id !== g.id),
                      })
                    }
                    className="rounded border border-[#252525]/20 p-2 text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <input
                  value={g.src}
                  onChange={(e) => {
                    const next = [...store.gallery];
                    next[idx] = { ...g, src: e.target.value };
                    setStore({ ...store, gallery: next });
                  }}
                  placeholder="Image URL"
                  className="w-full rounded border border-[#252525]/20 bg-[#FAF7F0] px-3 py-1.5 text-xs text-[#252525]/75"
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={() => savePatch({ gallery: store.gallery })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#252525] px-6 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]"
          >
            <Save className="h-4 w-4" />
            Save Gallery
          </button>
        </div>
      )}

      {/* Tab: Journal Articles */}
      {tab === "articles" && (
        <div className="space-y-4">
          {store.articles.map((art, idx) => (
            <div
              key={art.id}
              className="space-y-3 rounded-2xl border border-[#252525]/12 bg-[#F5F0E7] p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <input
                  value={art.title}
                  onChange={(e) => {
                    const next = [...store.articles];
                    next[idx] = { ...art, title: e.target.value };
                    setStore({ ...store, articles: next });
                  }}
                  className="w-full rounded-lg border border-[#252525]/20 bg-[#FAF7F0] px-3 py-2 text-sm"
                />
                <label className="flex shrink-0 items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={art.published}
                    onChange={(e) => {
                      const next = [...store.articles];
                      next[idx] = { ...art, published: e.target.checked };
                      setStore({ ...store, articles: next });
                    }}
                    className="accent-[#D4AF37]"
                  />
                  Published
                </label>
              </div>
              <textarea
                rows={2}
                value={art.excerpt}
                onChange={(e) => {
                  const next = [...store.articles];
                  next[idx] = { ...art, excerpt: e.target.value };
                  setStore({ ...store, articles: next });
                }}
                className="w-full rounded-lg border border-[#252525]/20 bg-[#FAF7F0] p-3 text-sm"
              />
            </div>
          ))}
          <button
            type="button"
            disabled={saving}
            onClick={() => savePatch({ articles: store.articles })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#252525] px-6 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]"
          >
            <Save className="h-4 w-4" />
            Save Journal Articles
          </button>
        </div>
      )}
    </div>
  );
}
