"use client";

import { useEffect, useState } from "react";
import { getServices, saveServices, ServicesData } from "@/actions/services";
import { getFinishes, FinishData } from "@/actions/finishes";
import { SERVICE_COPY_DEFAULTS, SERVICE_COPY_FALLBACK } from "@/lib/serviceDefaults";

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServicesData | null>(null);
  const [finishes, setFinishes] = useState<FinishData[]>([]);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState("");

  useEffect(() => {
    Promise.all([getServices(), getFinishes()]).then(([s, f]) => {
      setServices(s);
      setFinishes(f);
    });
  }, []);

  const save = async (updated: ServicesData) => {
    setServices(updated);
    setSaving(true);
    await saveServices(updated);
    setSaving(false);
    setSavedAt(new Date().toLocaleTimeString());
  };

  if (!services) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-6 h-6 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
    </div>
  );

  const update = <K extends keyof ServicesData>(field: K, value: ServicesData[K]) =>
    setServices({ ...services, [field]: value });

  const updateOverride = (finish: FinishData, field: "eyebrow" | "desc", value: string) => {
    const current = services.overrides[finish.id] ?? SERVICE_COPY_DEFAULTS[finish.name] ?? SERVICE_COPY_FALLBACK;
    setServices({
      ...services,
      overrides: { ...services.overrides, [finish.id]: { ...current, [field]: value } },
    });
  };

  return (
    <div className="flex flex-col gap-6 pb-24">
      <div className="flex items-end justify-between sticky top-0 bg-[#F8F7F5] z-10 py-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Services Page</h1>
          <p className="text-gray-500 text-sm mt-1">Edit the text shown on the public Services page.</p>
        </div>
        <div className="flex items-center gap-3">
          {savedAt && !saving && <span className="text-xs text-emerald-600 font-semibold">Saved {savedAt}</span>}
          <button
            onClick={() => save(services)}
            disabled={saving}
            className="px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-700 transition disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>

      {/* ── Hero ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-5">
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">1. Page Intro</h2>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Heading</label>
          <input
            value={services.heroTitle}
            onChange={(e) => update("heroTitle", e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Intro Paragraph</label>
          <textarea
            value={services.heroIntro}
            onChange={(e) => update("heroIntro", e.target.value)}
            rows={4}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
          />
        </div>
      </div>

      {/* ── Per-service copy ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-5">
        <div>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">2. Service Sections</h2>
          <p className="text-xs text-gray-400 mt-1">
            One section is generated per finish. To add/remove a service, change its photo, or rename it, go to{" "}
            <a href="/admin/portfolio" className="text-gray-700 underline">Portfolio → Finishes</a>. Edit each
            section's marketing copy below.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {finishes.map((finish) => {
            const copy = services.overrides[finish.id] ?? SERVICE_COPY_DEFAULTS[finish.name] ?? SERVICE_COPY_FALLBACK;
            return (
              <div key={finish.id} className="border border-gray-100 rounded-lg p-4 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                    {finish.image && <img src={finish.image} className="w-full h-full object-cover" alt="" />}
                  </div>
                  <p className="font-semibold text-sm text-gray-900">{finish.name}</p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Eyebrow Label</label>
                  <input
                    value={copy.eyebrow}
                    onChange={(e) => updateOverride(finish, "eyebrow", e.target.value)}
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</label>
                  <textarea
                    value={copy.desc}
                    onChange={(e) => updateOverride(finish, "desc", e.target.value)}
                    rows={4}
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
                  />
                </div>
              </div>
            );
          })}
          {finishes.length === 0 && (
            <div className="border border-dashed border-gray-200 rounded-xl p-6 text-center text-gray-400 text-sm">
              No finishes yet — add one in Portfolio → Finishes first.
            </div>
          )}
        </div>
      </div>

      {/* ── Why us ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-5">
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">3. "Why Renaissance Decor" Section</h2>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Label</label>
          <input
            value={services.whyLabel}
            onChange={(e) => update("whyLabel", e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Pull Quote</label>
          <textarea
            value={services.whyQuote}
            onChange={(e) => update("whyQuote", e.target.value)}
            rows={2}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Body Text</label>
          <textarea
            value={services.whyBody}
            onChange={(e) => update("whyBody", e.target.value)}
            rows={3}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
          />
        </div>
      </div>

      <div className="flex items-center justify-end pt-2">
        <button
          onClick={() => save(services)}
          disabled={saving}
          className="px-6 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-700 transition disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
