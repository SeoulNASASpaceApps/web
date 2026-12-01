import Image from "next/image";
import Link from "next/link";
import { awardSummary } from "@/content/awards";
import { collaboratorCopy, collaboratorOverview } from "@/content/collaborators";
import { promoContent } from "@/content/promo";
import { getBulletins } from "@/data/content";
import type { Locale } from "@/domain/content";
import BulletinCard from "./BulletinCard";
import EmptyState from "./EmptyState";
import PromoInteractions from "./PromoInteractions";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import { cohortPath } from "./navigation";
import PromoChallenges from "./promo/PromoChallenges";
import PromoHero from "./promo/PromoHero";
import {
  PromoClosing,
  PromoConnect,
  PromoFaq,
  PromoGlobalStage,
  PromoInvitation,
  PromoJoin,
  PromoSchedule,
} from "./promo/PromoSections";

export default function PromoHome({ locale }: { locale: Locale }) {
  const bulletins = getBulletins(2026).slice(0, 3);
  const collaborators = collaboratorOverview.filter((item) => !item.placeholder);
  const ui = promoContent.ui;

  return (
    <div className="cohort-site promo-home" lang={locale}>
      <a className="promo-skip-link" href="#promo-main">{ui.skipLink[locale]}</a>
      <SiteHeader year={2026} locale={locale} activeSlug="" />
      <nav className="section-nav" aria-label={promoContent.nav.ariaLabel[locale]}>
        <div className="nav-inner">
          {promoContent.nav.items.map((item) => (
            <a href={`#${item.id}`} key={item.id}>{item.label[locale]}{"count" in item ? <span>{item.count}</span> : null}</a>
          ))}
        </div>
        <div className="reading-progress" aria-hidden="true" />
      </nav>
      <main className="promo-main" id="promo-main">
        <section className="award-banner section-wrap" aria-labelledby="award-banner-title">
          <div className="award-banner__photo">
            <Image src="/images/2026/hero/2026-event-01-earth-data.webp" alt="" fill priority sizes="(max-width: 700px) 100vw, 55vw" />
          </div>
          <div className="award-banner__copy">
            <h2 id="award-banner-title">
              <span>{promoContent.awardBanner.event[locale]}</span>{" "}
              {promoContent.awardBanner.title[locale]}
            </h2>
            <p>{awardSummary[locale]}</p>
            <Link className="award-banner__link" href={cohortPath(2026, locale, "hall-of-fame")}>
              {promoContent.awardBanner.link[locale]} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
        <PromoHero locale={locale} />
        <PromoInvitation locale={locale} />
        <PromoChallenges locale={locale} />
        <PromoJoin locale={locale} />
        <PromoSchedule locale={locale} />
        <PromoGlobalStage locale={locale} />
        <PromoFaq locale={locale} />
        <PromoClosing locale={locale} />
        <PromoConnect locale={locale} />

        <div className="promo-cohort-sections section-wrap">
          <section className="cohort-section">
            <div className="section-heading section-heading--inline">
              <div><p className="section-label">{ui.latestKicker[locale]}</p><h2>{ui.latestTitle[locale]}</h2></div>
              <Link href={cohortPath(2026, locale, "bulletin")}>{ui.viewAll[locale]}</Link>
            </div>
            {bulletins.length ? (
              <div className="bulletin-grid bulletin-grid--latest">
                {bulletins.map((post) => <BulletinCard key={post.id} post={post} locale={locale} />)}
              </div>
            ) : <EmptyState title={locale === "ko" ? "Coming Soon" : "Updates Coming Soon"} />}
          </section>

          <section className="cohort-section two-column-section promo-collaborators">
            <div>
              <p className="section-label">{ui.collaboratorKicker[locale]}</p>
              <h2>{collaboratorCopy.title[locale]}</h2>
              <p>{collaboratorCopy.description[locale]}</p>
              <ul className="collaborator-overview promo-collaborator-list" aria-label={collaboratorCopy.title[locale]}>
                {collaborators.map((item) => (
                  <li className="collaborator-overview__item" key={item.id}>
                    <strong>{item.name[locale]}</strong>
                    <span>
                      {item.label[locale]}
                      {item.id === "modulabs" ? " · Welcome Benefit" : ""}
                    </span>
                  </li>
                ))}
              </ul>
              <Link className="text-link promo-collaborator-link" href={cohortPath(2026, locale, "partners")}>{ui.collaboratorLink[locale]} <span aria-hidden="true">→</span></Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter locale={locale} />
      <PromoInteractions />
    </div>
  );
}
