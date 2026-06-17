"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ShieldIcon } from "@/components/ui/icons";

const { about } = siteConfig;

export function AboutSplit() {
  const { t } = useLanguage();

  return (
    <Section id="about" className="overflow-hidden bg-accent">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 top-4 h-72 w-72 rounded-full bg-secondary/15 blur-3xl"
      />

      <div className="relative grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <Reveal delay={0.05} className="order-last md:order-first">
          <div className="relative mx-auto w-full max-w-md">
            <span
              aria-hidden
              className="absolute inset-0 -rotate-3 rounded-[2.5rem] bg-primary/90"
            />
            <span
              aria-hidden
              className="absolute -inset-x-3 -bottom-3 top-5 rotate-2 rounded-[2.5rem] bg-secondary/30"
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2.25rem] border-[6px] border-white shadow-2xl">
              {about.image && (
                <Image
                  src={about.image}
                  alt={t(about.title)}
                  fill
                  sizes="(max-width: 768px) 90vw, 45vw"
                  className="object-cover"
                />
              )}
            </div>
            <span className="absolute -bottom-5 -right-3 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 shadow-xl ring-1 ring-secondary/20 md:-right-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary">
                <ShieldIcon className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-sm font-bold text-primary">
                  Ana Calderón
                </span>
                <span className="text-[11px] font-semibold text-foreground/60">
                  Migratax Solutions
                </span>
              </span>
            </span>
          </div>
        </Reveal>

        <Reveal>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-5 space-y-4">
            {t(about.body).map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-foreground/80 md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {about.highlights && about.highlights.length > 0 && (
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {about.highlights.map((highlight) => (
                <div
                  key={highlight.value}
                  className="rounded-2xl border border-secondary/20 bg-white p-3.5 text-center shadow-sm"
                >
                  <dt className="font-heading text-xl font-bold text-secondary md:text-2xl">
                    {highlight.value}
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-foreground/70">
                    {t(highlight.label)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
