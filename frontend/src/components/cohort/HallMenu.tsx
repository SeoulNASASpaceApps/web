"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Locale } from "@/domain/content";
import { cohortPath, hallNavigation } from "./navigation";

export default function HallMenu({ locale, activeSlug }: { locale: Locale; activeSlug: string }) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  return (
    <details
      ref={disclosure}
      className="hall-menu"
      data-current={hallNavigation.some((item) => item.slug === activeSlug) || undefined}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
          event.stopPropagation();
        }
      }}
    >
      <summary>{locale === "ko" ? "명예의 전당" : "Hall of Fame"}<span aria-hidden="true" /></summary>
      <div className="hall-menu__links">
        {hallNavigation.map((item) => (
          <Link
            key={item.section}
            href={cohortPath(2026, locale, item.slug)}
            aria-current={activeSlug === item.slug ? "page" : undefined}
            onNavigate={() => {
              const menu = disclosure.current;
              if (!menu) return;
              const mobile = menu.closest<HTMLDetailsElement>("details.mobile-navigation");
              menu.open = false;
              if (mobile) mobile.open = false;
              (mobile ?? menu).querySelector("summary")?.focus({ preventScroll: true });
            }}
          >{item.label[locale]}</Link>
        ))}
      </div>
    </details>
  );
}
