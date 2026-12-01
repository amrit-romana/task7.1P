import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { FadeIn } from "@/components/ui/FadeIn";
import { EnquirySection } from "@/components/home/EnquirySection";
import { getFinishes } from "@/actions/finishes";
import { getServices } from "@/actions/services";
import { SERVICE_COPY_DEFAULTS, SERVICE_COPY_FALLBACK } from "@/lib/serviceDefaults";
import { toSlug } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { incrementPageView } from "@/actions/analytics";
import { after } from "next/server";

export const metadata: Metadata = {
  title: "Our Services | Decorative Finishes Melbourne — Renaissance Decor",
  description:
    "Renaissance Decor's services span Venetian plaster, microcement, clay plaster, tadelakt, metal coatings and textured plaster — hand-applied by Melbourne's artisan specialists for residential and commercial interiors.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  after(() => incrementPageView("/services"));
  const [finishes, services] = await Promise.all([getFinishes(), getServices()]);

  return (
    <main className="flex flex-col min-h-screen bg-[var(--color-parchment)]">
      <Header theme="dark" />

      {/* Intro */}
      <section className="pt-36 md:pt-48 pb-20 px-6 md:px-12 w-full max-w-[1000px] mx-auto flex flex-col items-center text-center">
        <FadeIn direction="up" duration={1.2}>
          <h1 className="font-futura font-light text-4xl md:text-5xl lg:text-6xl text-[#000000] tracking-widest uppercase mb-10">
            {services.heroTitle}
          </h1>
        </FadeIn>
        <FadeIn delay={0.15} direction="up">
          <p className="font-futura text-sm md:text-base text-[#000000]/70 leading-relaxed font-light max-w-2xl whitespace-pre-line">
            {services.heroIntro}
          </p>
        </FadeIn>
      </section>

      {/* Alternating service sections */}
      <section className="w-full flex flex-col">
        {finishes.map((finish, idx) => {
          const copy = services.overrides[finish.id] ?? SERVICE_COPY_DEFAULTS[finish.name] ?? SERVICE_COPY_FALLBACK;
          const reverse = idx % 2 === 1;
          return (
            <div
              key={finish.id}
              className={`w-full py-16 md:py-24 px-6 md:px-12 ${idx % 2 === 1 ? "bg-[var(--color-linen)]" : ""}`}
            >
              <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">
                <div className={`lg:col-span-7 order-1 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                  <FadeIn direction={reverse ? "right" : "left"} duration={1.1}>
                    <div className="relative w-full aspect-[16/11] overflow-hidden bg-[var(--color-stone)]">
                      <Image
                        src={finish.image}
                        alt={finish.name}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                      />
                    </div>
                  </FadeIn>
                </div>

                <div className={`lg:col-span-5 order-2 ${reverse ? "lg:order-1" : "lg:order-2"} flex flex-col gap-6`}>
                  <FadeIn direction="up" delay={0.1}>
                    <span className="font-futura text-[9px] uppercase tracking-[0.25em] text-[var(--color-bark)]">
                      {copy.eyebrow}
                    </span>
                  </FadeIn>
                  <FadeIn direction="up" delay={0.15}>
                    <h2 className="font-futura font-bold text-2xl md:text-3xl text-[#000000] uppercase tracking-[0.1em]">
                      {finish.name}
                    </h2>
                  </FadeIn>
                  <FadeIn direction="up" delay={0.2}>
                    <p className="font-futura font-light text-sm md:text-base text-[#000000]/75 leading-relaxed">
                      {copy.desc}
                    </p>
                  </FadeIn>
                  <FadeIn direction="up" delay={0.25}>
                    <Link
                      href={`/materials/${toSlug(finish.name)}`}
                      className="inline-block mt-2 font-futura font-bold text-[10px] uppercase tracking-[0.25em] text-[#000000] border-b border-[#000000] pb-1 hover:opacity-50 transition-opacity w-fit"
                    >
                      Explore {finish.name} →
                    </Link>
                  </FadeIn>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Why Renaissance Decor */}
      <section className="w-full bg-[#000000] text-parchment py-28 md:py-32 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto flex flex-col items-center text-center gap-10">
          <FadeIn direction="up">
            <span className="font-futura text-[10px] uppercase tracking-[0.3em] text-parchment/50">
              {services.whyLabel}
            </span>
          </FadeIn>
          <FadeIn delay={0.15} direction="up" duration={1.2}>
            <p className="font-serif italic text-2xl md:text-3xl lg:text-4xl leading-snug">
              &ldquo;{services.whyQuote}&rdquo;
            </p>
          </FadeIn>
          <FadeIn delay={0.3} direction="up">
            <p className="font-futura font-light text-sm md:text-base text-parchment/70 leading-relaxed max-w-2xl whitespace-pre-line">
              {services.whyBody}
            </p>
          </FadeIn>
        </div>
      </section>

      <EnquirySection />
    </main>
  );
}
