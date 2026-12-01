"use server";
import { revalidatePath } from "next/cache";
import sql from "@/lib/db";
import type { ServiceOverride } from "@/lib/serviceDefaults";

export type ServicesData = {
  heroTitle: string;
  heroIntro: string;
  // Per-finish copy override, keyed by the finish's id. Falls back to
  // SERVICE_COPY_DEFAULTS (by finish name) on the public page when absent.
  overrides: Record<string, ServiceOverride>;
  whyLabel: string;
  whyQuote: string;
  whyBody: string;
};

const DEFAULT_SERVICES: ServicesData = {
  heroTitle: "Our Services",
  heroIntro:
    "Wall finishes have enriched architecture for centuries — not as decoration applied after the fact, but as part of the architecture itself. Every service below is hand-applied on-site by our Braeside-based team, who work directly with homeowners, interior designers, architects and builders to specify the right material for each surface, lighting condition and design brief.",
  overrides: {},
  whyLabel: "Why Renaissance Decor",
  whyQuote: "Every surface is a canvas, and our heritage is simply knowing how to let the architecture speak.",
  whyBody:
    "Over 20 years of practice across Melbourne and the Mornington Peninsula, every finish is applied by hand by our own team of artisan plasterers — never subcontracted — so the standard on-site is the standard we specify.",
};

async function ensureTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS services_settings (
      id   INTEGER PRIMARY KEY DEFAULT 1,
      data JSONB NOT NULL DEFAULT '{}'::jsonb
    )
  `;
}

function mergeServices(partial: Partial<ServicesData> | null | undefined): ServicesData {
  if (!partial) return DEFAULT_SERVICES;
  return {
    ...DEFAULT_SERVICES,
    ...partial,
    overrides: { ...(partial.overrides ?? {}) },
  };
}

// ── Read ───────────────────────────────────────────────────────────────────

export async function getServices(): Promise<ServicesData> {
  try {
    await ensureTable();
    const rows = await sql`SELECT data FROM services_settings WHERE id = 1`;
    return mergeServices(rows[0]?.data as Partial<ServicesData> | undefined);
  } catch (error) {
    console.error("getServices failed:", error);
    return DEFAULT_SERVICES;
  }
}

// ── Save ───────────────────────────────────────────────────────────────────

export async function saveServices(data: ServicesData): Promise<{ success: boolean; error?: string }> {
  try {
    await ensureTable();
    await sql`
      INSERT INTO services_settings (id, data)
      VALUES (1, ${JSON.stringify(data)}::jsonb)
      ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data
    `;
    revalidatePath("/services");
    revalidatePath("/admin/services");
    return { success: true };
  } catch (error: any) {
    console.error("saveServices failed:", error);
    return { success: false, error: error.message };
  }
}
