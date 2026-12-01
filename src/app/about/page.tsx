import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { FadeIn } from "@/components/ui/FadeIn";
import { getAbout } from "@/actions/about";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Renaissance Decor | Melbourne's Venetian Plaster Specialists",
  description:
    "Founded by Adam McCann and trained in Venetian plastering in London, Renaissance Decor is a Melbourne-based team of artisans with over 20 years of experience in decorative finishes.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const about = await getAbout();

  return (
    <main className="flex flex-col min-h-screen bg-[var(--color-parchment)]">
      <Header theme="dark" />

      {/* 1. Foundation & Accolades */}
      <section className="pt-36 md:pt-48 pb-24 px-6 md:px-12 w-full max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 overflow-hidden">
        <div className="lg:col-span-5 flex flex-col gap-12">
          <FadeIn delay={0.1} direction="up" duration={1.2}>
            <h1 className="font-futura font-light text-5xl md:text-6xl text-[#000000] tracking-widest uppercase">
              {about.intro.title}
            </h1>
          </FadeIn>

          <div className="flex flex-col gap-6 font-sans text-sm md:text-base text-[#000000]/80 leading-loose">
            {about.intro.paragraphs.map((paragraph, idx) => (
              <FadeIn key={idx} delay={0.2 + idx * 0.1} direction="up">
                <p className="whitespace-pre-line">{paragraph}</p>
              </FadeIn>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 flex items-center">
          <FadeIn delay={0.5} direction="left" className="w-full">
            <div className="relative w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={about.intro.image}
                alt="Renaissance Decor Application"
                className="w-full h-auto block object-contain"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. About Team (Dark Section) */}
      <section className="py-32 px-6 md:px-12 w-full bg-[#000000] text-[var(--color-parchment)] overflow-hidden">
        <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="w-full">
            <FadeIn delay={0.1} direction="right">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={about.team.image}
                alt="The Renaissance Decor Team"
                className="w-full h-auto block filter grayscale contrast-125 brightness-90"
              />
            </FadeIn>
          </div>

          <div className="flex flex-col gap-12 lg:pl-12">
            <FadeIn delay={0.2} direction="up" duration={1.2}>
              <h2 className="font-futura font-light text-4xl md:text-5xl tracking-widest uppercase">
                {about.team.title}
              </h2>
            </FadeIn>
            <FadeIn delay={0.3} direction="up">
              <p className="font-serif italic text-2xl md:text-3xl lg:text-4xl leading-snug">
                &ldquo;{about.team.quote}&rdquo;
              </p>
            </FadeIn>

            <FadeIn delay={0.4} direction="up">
              <div className="flex flex-col gap-6 font-sans text-sm md:text-base text-[var(--color-parchment)]/80 leading-loose max-w-xl">
                <p className="whitespace-pre-line">{about.team.bio}</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.5} direction="up">
              <div className="mt-8">
                <h3 className="font-futura font-bold text-lg uppercase tracking-widest mb-6">
                  {about.team.membersTitle}
                </h3>
                <ul className="flex flex-col gap-2 font-sans text-sm text-[var(--color-parchment)]/70 max-w-md">
                  {about.team.members.map((member, idx) => (
                    <li
                      key={idx}
                      className="grid grid-cols-[1fr_2fr] border-b border-[var(--color-parchment)]/20 pb-3 pt-3 first:pt-0"
                    >
                      <span className="font-bold text-[var(--color-parchment)] tracking-wide">{member.name}</span>
                      <span>{member.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3. How We Work Timeline */}
      <section className="py-32 px-6 md:px-12 w-full max-w-[1400px] mx-auto flex flex-col relative overflow-hidden">
        <FadeIn direction="up" duration={1.2}>
          <h2 className="text-center font-futura font-light text-4xl md:text-5xl text-[#000000] tracking-widest uppercase mb-32">
            {about.process.title}
          </h2>
        </FadeIn>

        {/* Absolute vertical line */}
        <div className="absolute left-1/2 top-48 bottom-0 w-[1px] bg-[#000000]/20 hidden md:block transform -translate-x-1/2" />

        <div className="flex flex-col gap-32">
          {about.process.steps.map((step, idx) => {
            const reverse = idx % 2 === 1;
            const aspect = idx % 2 === 0 ? "aspect-[4/5]" : "aspect-[4/3]";
            const badge = String(idx + 1).padStart(2, "0");
            return (
              <div
                key={step.id}
                className={`flex flex-col items-center w-full relative z-10 justify-between ${
                  reverse ? "md:flex-row-reverse" : "md:flex-row"
                }`}
              >
                <div className={`md:w-1/2 flex w-full ${reverse ? "justify-start md:pl-24" : "justify-end md:pr-24"}`}>
                  <FadeIn direction={reverse ? "left" : "right"} className="w-full max-w-[400px]">
                    <div className={`relative w-full ${aspect} bg-stone-200`}>
                      <Image src={step.image} alt={step.title} fill className="object-cover" />
                    </div>
                  </FadeIn>
                </div>

                <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#000000]" />

                <div
                  className={`md:w-1/2 flex flex-col gap-4 mt-8 md:mt-0 w-full ${
                    reverse
                      ? "md:pr-24 items-start md:items-end text-left md:text-right"
                      : "md:pl-24"
                  }`}
                >
                  <FadeIn
                    delay={0.2}
                    direction="up"
                    className={reverse ? "flex flex-col items-start md:items-end w-full" : ""}
                  >
                    <span className="font-serif text-6xl text-[#000000]/20">{badge}</span>
                    <h3 className="font-futura font-bold text-xl uppercase tracking-widest text-[#000000] mt-4">
                      {step.title}
                    </h3>
                    <p className="font-sans text-sm text-[#000000]/80 leading-loose max-w-sm mt-4 whitespace-pre-line">
                      {step.description}
                    </p>
                  </FadeIn>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
