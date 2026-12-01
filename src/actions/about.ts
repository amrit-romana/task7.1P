"use server";
import { revalidatePath } from "next/cache";
import sql from "@/lib/db";

export type AboutData = {
  intro: {
    title: string;
    paragraphs: string[];
    image: string;
  };
  team: {
    title: string;
    quote: string;
    bio: string;
    image: string;
    membersTitle: string;
    members: { name: string; role: string }[];
  };
  process: {
    title: string;
    steps: {
      id: string;
      title: string;
      description: string;
      image: string;
    }[];
  };
};

// The content live on the page today — used whenever the DB row is missing or
// partially filled in, so the public page never regresses to blank sections.
const DEFAULT_ABOUT: AboutData = {
  intro: {
    title: "About Us",
    paragraphs: [
      "Founded by Adam McCann, Renaissance Décor is a Melbourne-based team of skilled artisans specialising in handcrafted luxury finishes. With over 20 years of experience, some international, we create bespoke surfaces that bring depth, texture and character to residential and commercial spaces throughout Melbourne and the Mornington Peninsula.",
      "Trained in the art of Venetian plastering in London, Adam brought his expertise to Australia in 2017 and has since built Renaissance Décor into one of Melbourne's leading decorative finish specialists. We currently work closely with High End Builders, Architects, Interior designers and Homeowners to deliver exceptional Venetian Plaster, Microcement, Clay and Metal finishes in high end Hotels, Spas, Restaurants, Bars and exclusive Residencies.",
      "Known for our integrity, craftsmanship and attention to detail, we are passionate about transforming spaces and bringing our clients' vision to life. We are one of the few suppliers and applicators of decorative Metal and Clay finishes in Melbourne, we proudly use and stock a unique range of Australian-made products and bespoke surface solutions.",
    ],
    image: "https://i.ibb.co/4ZZF9sg2/carousel-image.jpg",
  },
  team: {
    title: "THE TEAM",
    quote: "Every surface is a canvas, and our heritage is simply knowing how to let the architecture speak.",
    bio: "The people behind Renaissance Décor. A close-knit team of skilled artisans who are committed to delivering exceptional finishes, outstanding service and quality workmanship on every project we deliver.",
    image: "https://i.ibb.co/QFs773sm/IMG-4352.jpg",
    membersTitle: "Meet the Team",
    members: [
      { name: "Adam McCann", role: "Director" },
      { name: "Toni McCann", role: "Marketing Director" },
      { name: "Adam Grisdale", role: "Project Manager" },
      { name: "Master Artisans", role: "Certified Venetian Applicators" },
    ],
  },
  process: {
    title: "How We Work",
    steps: [
      {
        id: "step-1",
        title: "Consultation",
        description:
          "We begin by understanding your vision, desired finish, budget and timeframe, while assessing the substrate and application area to determine the most suitable solution for your project.",
        image: "https://i.ibb.co/7NdPvs8b/DSC08531-email.jpg",
      },
      {
        id: "step-2",
        title: "SAMPLES & APPROVAL",
        description:
          "Bespoke sample boards are created for you to view in your home or project space, allowing you to experience the texture, colour and finish before making a final selection.",
        image: "https://i.ibb.co/4nS0hrjT/DSC08507.jpg",
      },
      {
        id: "step-3",
        title: "Execution",
        description:
          "Our experienced team expertly applies the selected finish on-site, delivering a seamless result that brings your vision to life.",
        image: "https://i.ibb.co/5g63qm3C/A7404399-email.jpg",
      },
    ],
  },
};

function mergeAbout(partial: Partial<AboutData> | null | undefined): AboutData {
  if (!partial) return DEFAULT_ABOUT;
  return {
    intro: { ...DEFAULT_ABOUT.intro, ...(partial.intro ?? {}) },
    team: { ...DEFAULT_ABOUT.team, ...(partial.team ?? {}) },
    process: { ...DEFAULT_ABOUT.process, ...(partial.process ?? {}) },
  };
}

// ── Read ───────────────────────────────────────────────────────────────────

export async function getAbout(): Promise<AboutData> {
  try {
    const rows = await sql`SELECT data FROM about WHERE id = 1`;
    return mergeAbout(rows[0]?.data as Partial<AboutData> | undefined);
  } catch (error) {
    console.error("getAbout failed:", error);
    return DEFAULT_ABOUT;
  }
}

// ── Save ───────────────────────────────────────────────────────────────────

export async function saveAbout(data: AboutData): Promise<{ success: boolean; error?: string }> {
  try {
    await sql`
      INSERT INTO about (id, data)
      VALUES (1, ${JSON.stringify(data)}::jsonb)
      ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data
    `;
    revalidatePath("/about");
    revalidatePath("/");
    revalidatePath("/admin/about");
    return { success: true };
  } catch (error: any) {
    console.error("saveAbout failed:", error);
    return { success: false, error: error.message };
  }
}
