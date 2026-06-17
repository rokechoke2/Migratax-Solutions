"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import type { Offering } from "@/config/site.types";
import { ui } from "@/config/i18n";
import { useLanguage } from "@/hooks/useLanguage";
import { offeringSlug } from "@/lib/slug";
import {
  ArrowRightIcon,
  CheckIcon,
  LandmarkIcon,
  ReceiptIcon,
  StampIcon,
} from "@/components/ui/icons";

const iconRegistry: Record<string, ComponentType<{ className?: string }>> = {
  immigration: LandmarkIcon,
  taxes: ReceiptIcon,
  notary: StampIcon,
};

export function ServicePillarCard({ item }: { item: Offering }) {
  const { t } = useLanguage();
  const Icon = item.icon ? iconRegistry[item.icon] : undefined;

  return (
    <Link
      href={`/oferta/${offeringSlug(item)}`}
      className="group flex h-full flex-col rounded-3xl border border-secondary/30 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-secondary md:p-7"
    >
      {Icon && (
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary shadow-lg">
          <Icon className="h-6 w-6" />
        </span>
      )}
      <h3 className="mt-5 font-heading text-xl font-bold text-primary-foreground md:text-2xl">
        {t(item.name)}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">
        {t(item.description)}
      </p>

      {item.features && (
        <ul className="mt-5 flex-1 space-y-2.5">
          {t(item.features).map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm text-primary-foreground/85"
            >
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              {feature}
            </li>
          ))}
        </ul>
      )}

      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-secondary transition-transform group-hover:translate-x-0.5">
        {t(ui.offerings.viewAll)}
        <ArrowRightIcon className="h-4 w-4" />
      </span>
    </Link>
  );
}
