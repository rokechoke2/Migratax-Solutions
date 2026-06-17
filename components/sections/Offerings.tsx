"use client";

import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServicePillarCard } from "@/components/ui/ServicePillarCard";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { useDragScroll } from "@/hooks/useDragScroll";

const { offerings, hero } = siteConfig;

export function Offerings() {
  const { t } = useLanguage();
  const scrollRef = useDragScroll<HTMLDivElement>();

  return (
    <Section id="offerings" className="overflow-hidden bg-primary">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-secondary/15 blur-3xl"
      />

      <div className="relative">
        <SectionHeading
          title={offerings.title}
          subtitle={offerings.subtitle}
          tone="onColor"
        />

        <div
          ref={scrollRef}
          className="mt-10 -mx-6 flex snap-x snap-proximity scroll-px-6 gap-5 overflow-x-auto px-6 pb-4 select-none md:mx-auto md:grid md:max-w-none md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:scroll-px-0 md:cursor-auto md:select-auto cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {offerings.items.map((item, index) => (
            <Reveal
              key={item.name.es}
              delay={index * 0.05}
              className="h-full w-[78vw] shrink-0 snap-start sm:w-[58vw] md:w-auto"
            >
              <ServicePillarCard item={item} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <WhatsAppButton label={t(hero.ctaText)} variant="secondary" />
        </div>
      </div>
    </Section>
  );
}
