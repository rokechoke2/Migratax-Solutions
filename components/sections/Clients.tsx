"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { StarIcon } from "@/components/ui/icons";

const { clients } = siteConfig;

const tilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

export function Clients() {
  const { t } = useLanguage();

  return (
    <Section id="clients" stacked className="overflow-hidden bg-background">
      <span
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-secondary/10 blur-3xl"
      />

      <div className="relative flex flex-col items-center text-center">
        <SectionHeading
          eyebrow={clients.eyebrow}
          title={clients.title}
          subtitle={clients.subtitle}
          align="center"
        />
      </div>

      <div className="relative mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
        {clients.stories.map((story, index) => (
          <Reveal key={story.image} delay={index * 0.06}>
            <figure
              className={`mx-auto w-full max-w-[220px] rounded-2xl bg-white p-2.5 shadow-xl ring-1 ring-secondary/15 transition-transform duration-300 hover:rotate-0 ${tilts[index % tilts.length]}`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-accent">
                <Image
                  src={story.image}
                  alt={t(story.caption)}
                  fill
                  sizes="(max-width: 768px) 45vw, 220px"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-center gap-1.5 px-1 py-2.5 text-sm font-bold text-primary">
                <StarIcon className="h-4 w-4 text-secondary" />
                {t(story.caption)}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
