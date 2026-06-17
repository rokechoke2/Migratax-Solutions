"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";
import { ShieldIcon, StarIcon } from "@/components/ui/icons";

const { hero, business } = siteConfig;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative scroll-mt-16 overflow-hidden bg-accent">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-secondary/25 blur-3xl"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-14 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-20">
        <Reveal>
          {hero.eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-white/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-primary shadow-sm">
              <ShieldIcon className="h-4 w-4 text-secondary" />
              {t(hero.eyebrow)}
            </span>
          )}
          <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-primary md:text-6xl">
            {t(hero.title)}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/75 md:text-lg">
            {t(hero.subtitle)}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppButton label={t(hero.ctaText)} />
            <span className="text-sm font-semibold text-foreground/70">
              {business.phone}
            </span>
          </div>
        </Reveal>

        {hero.backgroundImage && (
          <Reveal
            delay={0.1}
            className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px]"
          >
            <span
              aria-hidden
              className="absolute inset-0 -rotate-[4deg] rounded-[2.5rem] bg-primary/90"
            />
            <span
              aria-hidden
              className="absolute -inset-x-3 -bottom-3 top-6 rotate-[3deg] rounded-[2.5rem] bg-secondary/30"
            />
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2.25rem] border-[6px] border-white shadow-2xl">
              <Image
                src={hero.backgroundImage}
                alt={t(hero.title)}
                fill
                priority
                sizes="(max-width: 768px) 80vw, 340px"
                className="object-cover object-top"
              />
            </div>
            <span className="absolute -left-4 bottom-6 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 shadow-xl ring-1 ring-secondary/20">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary">
                <StarIcon className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-base font-bold text-primary">CAA</span>
                <span className="text-[11px] font-semibold text-foreground/60">
                  IRS Certified
                </span>
              </span>
            </span>
          </Reveal>
        )}
      </div>
    </section>
  );
}
