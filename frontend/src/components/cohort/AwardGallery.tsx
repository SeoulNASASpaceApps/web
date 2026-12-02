import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  awardResourcesPublished, honorableMentions, podium, recognitions, seoulDashboard, submissionUrl,
  type AwardRecipient, type DemoFormat,
} from "@/content/awards";
import type { Locale, LocalizedText } from "@/domain/content";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import { cohortPath, hallNavigation, type HallSection } from "./navigation";

const teamPageLabel: LocalizedText = { ko: "공식 팀 페이지", en: "Official team page" };
const resourcePublicationNote: LocalizedText = {
  ko: "글로벌 심사 기간에는 프로젝트 사이트, 데모·발표 자료, GitHub 및 공식 팀 페이지 링크를 열 수 없습니다. 각 자료의 공개 여부를 확인한 뒤 링크를 안내하겠습니다.",
  en: "Project sites, demos, presentation files, GitHub repositories, and official team pages are unavailable here during Global Judging. We’ll confirm which resources can be shared before enabling links.",
};

const headings = {
  podium: { ko: "1–3위 수상작", en: "Top Three Projects" },
  "honorable-mentions": honorableMentions.title,
  recognitions: { ko: "부문별 수상", en: "Category Awards" },
};
const demoLabels: Record<DemoFormat, LocalizedText> = {
  prototype: { ko: "프로토타입", en: "Prototype" },
  video: { ko: "데모 영상", en: "Demo video" },
  slides: { ko: "발표 슬라이드", en: "Slides" },
  pdf: { ko: "발표 PDF", en: "Presentation PDF" },
  folder: { ko: "데모 자료", en: "Demo files" },
  website: { ko: "데모 사이트", en: "Web demo" },
};
const recognitionCount = recognitions.reduce((n, group) => n + group.recipients.length, 0);
const introductions = {
  podium: {
    ko: "같은 하늘을 다시 보고, 지구의 변화를 듣고, 달에 내릴 곳을 고릅니다. 서울에서 1–3위를 차지한 세 팀의 프로젝트입니다. (글로벌 심사 추천작)",
    en: "Watch the sky change, listen to Earth data and compare landing sites on the Moon. Meet Seoul’s three highest-ranked projects. (Nominated for Global Judging)",
  },
  "honorable-mentions": {
    ko: `서울 우수상을 받은 ${honorableMentions.recipients.length}팀입니다. 달의 빛을 따라가고, 화성에 길을 그리며, 궤도 위의 사람과 지구의 숲을 살핍니다. (글로벌 심사 추천작)`,
    en: `These ${honorableMentions.recipients.length} teams received honorable mentions in Seoul. They follow the light on the Moon, chart routes across Mars, and look out for people in orbit and forests on Earth. (Nominated for Global Judging)`,
  },
  recognitions: {
    ko: `서울에서 ${recognitions.length}개 부문으로 선정한 ${recognitionCount}팀입니다. 각 상의 선정 기준과 팀이 제출한 프로젝트를 살펴보세요.`,
    en: `Explore ${recognitionCount} teams across ${recognitions.length} award categories, with the judging criteria and the projects behind each award.`,
  },
};

export function galleryMetadata(section: HallSection, locale: Locale) {
  return { title: headings[section][locale] + (locale === "ko" ? " · 명예의 전당" : " · Hall of Fame"), description: introductions[section][locale] };
}

function Resource({ href, kind, locale, children }: { href: string; kind: string; locale: Locale; children: ReactNode }) {
  if (!awardResourcesPublished) {
    return <span className="gallery-resource-withheld" data-resource={kind} role="link" aria-disabled="true">{children}</span>;
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" data-resource={kind}>
      {children}<span aria-hidden="true"> ↗</span>
      <span className="cohort-sr-only">{locale === "ko" ? " (새 창)" : " (opens in a new tab)"}</span>
    </a>
  );
}

function ProjectLinks({ entry, locale }: { entry: AwardRecipient; locale: Locale }) {
  const ko = locale === "ko";
  const combined = entry.siteUrl.replace(/\/$/, "") === entry.demo.url.replace(/\/$/, "");
  return (
    <div className="gallery-links">
      <Resource kind="project" href={entry.siteUrl} locale={locale}>
        {combined ? (ko ? "프로젝트 · 데모" : "Project & demo") : (ko ? "프로젝트 열기" : "Open project")}
      </Resource>
      {!combined && <Resource kind="demo" href={entry.demo.url} locale={locale}>{demoLabels[entry.demo.format][locale]}</Resource>}
      {entry.demo.pdfUrl && <Resource kind="pdf" href={entry.demo.pdfUrl} locale={locale}>{demoLabels.pdf[locale]}</Resource>}
      {entry.sourceUrl && <Resource kind="source" href={entry.sourceUrl} locale={locale}>GitHub</Resource>}
      <Resource kind="submission" href={submissionUrl(entry.slug)} locale={locale}>{teamPageLabel[locale]}</Resource>
    </div>
  );
}

function Nomination({ locale }: { locale: Locale }) {
  return <span className="gallery-nomination">{locale === "ko" ? "글로벌 심사 추천 완료" : "Nominated for Global Judging"}</span>;
}

function OrbitMedal({ awardId }: { awardId: string }) {
  return <Image className="orbit-medal" src={`/images/2026/awards/medals/${awardId}.webp`} alt="" width={64} height={64} />;
}

function ProjectTitle({ entry, locale, children }: { entry: AwardRecipient; locale: Locale; children?: ReactNode }) {
  if (!awardResourcesPublished) return <>{children ?? entry.project}</>;

  return (
    <a className="gallery-title-link" href={submissionUrl(entry.slug)} target="_blank" rel="noopener noreferrer"
      aria-label={`${entry.project} · ${teamPageLabel[locale]} (${locale === "ko" ? "새 창" : "opens in a new tab"})`}>
      {children ?? entry.project}
    </a>
  );
}

function Podium({ locale }: { locale: Locale }) {
  return (
    <ol className="gallery-features">
      {podium.map((award, index) => {
        const [entry] = award.recipients;
        const [name, subtitle] = entry.project.split(" – ");
        return (
          <li className={`gallery-feature gallery-feature--${entry.slug}`} key={entry.slug}>
            <header className="gallery-feature__heading">
              <p className="gallery-byline">
                <strong><OrbitMedal awardId={award.id} />{award.title[locale]}</strong>
                <span>{entry.team === "🐱" ? <span role="img" aria-label={locale === "ko" ? "고양이 이모지 팀" : "Cat emoji team"}>🐱</span> : entry.team}</span>
              </p>
              <h2><ProjectTitle entry={entry} locale={locale}>{name}{subtitle && <small> – {subtitle}</small>}</ProjectTitle></h2>
            </header>
            <figure className="gallery-feature__visual">
              <div><Image src={`/images/2026/awards/${entry.slug}.webp`} alt={award.imageAlt[locale]} fill priority={index === 0} sizes="(max-width: 760px) 100vw, (max-width: 1440px) 54vw, 720px" /></div>
              <figcaption><span>{locale === "ko" ? "챌린지" : "Challenge"}</span>{entry.challenge}</figcaption>
            </figure>
            <div className="gallery-feature__story">
              <p>{award.summary[locale]}</p>
              {entry.nominated && <Nomination locale={locale} />}
              <ProjectLinks entry={entry} locale={locale} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function Honors({ locale }: { locale: Locale }) {
  return (
    <ul className="gallery-honors">
      {honorableMentions.recipients.map((entry) => (
        <li key={entry.slug}>
          <div className="gallery-honors__visual">
            <Image src={`/images/2026/awards/${entry.slug}.webp`} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 1020px) 45vw, 420px" />
          </div>
          <div className="gallery-honors__copy">
            <p className="gallery-team">{entry.team}</p>
            <h2><ProjectTitle entry={entry} locale={locale} /></h2>
            <p className="gallery-challenge">{entry.challenge}</p>
            {entry.nominated && <Nomination locale={locale} />}
            <ProjectLinks entry={entry} locale={locale} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Recognitions({ locale }: { locale: Locale }) {
  return (
    <div className="gallery-categories">
      {recognitions.map((award) => (
        <section key={award.id} aria-labelledby={award.id}>
          <header>
            <h2 id={award.id}>{award.title[locale]}</h2>
            {award.criteria && <><p>{award.criteria[locale]}</p><small lang="en">{award.criteria.axes}</small></>}
          </header>
          <ul>
            {award.recipients.map((entry) => (
              <li key={entry.slug}>
                <p className="gallery-team">{entry.team}</p>
                <h3><ProjectTitle entry={entry} locale={locale} /></h3>
                <p className="gallery-challenge">{entry.challenge}</p>
                <ProjectLinks entry={entry} locale={locale} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default function AwardGallery({ section, locale }: { section: HallSection; locale: Locale }) {
  const current = hallNavigation.find((item) => item.section === section)!;
  const ko = locale === "ko";
  const medalIds = section === "podium" ? podium.map((award) => award.id) : [section];
  return (
    <div className={`cohort-site hall-gallery hall-gallery--${section}`} lang={locale}>
      <SiteHeader year={2026} locale={locale} activeSlug={current.slug} />
      <nav className="gallery-subnav" aria-label={ko ? "명예의 전당 하위 메뉴" : "Hall of Fame sections"}>
        <div>{hallNavigation.map((item) => (
          <Link key={item.section} href={cohortPath(2026, locale, item.slug)} aria-current={section === item.section ? "page" : undefined}>
            {item.label[locale]}
          </Link>
        ))}</div>
      </nav>
      <main className="gallery-main">
        <header className="gallery-intro">
          <div className="gallery-intro__identity">
            <div className="gallery-intro__medals" aria-hidden="true">
              {medalIds.map((id) => <OrbitMedal key={id} awardId={id} />)}
            </div>
            <p>2026 NASA SPACE APPS SEOUL <span>/</span> {ko ? "명예의 전당" : "Hall of Fame"}</p>
            <h1>{headings[section][locale]}</h1>
          </div>
          <p className="gallery-intro__note">{introductions[section][locale]}</p>
        </header>
        {!awardResourcesPublished && <p className="gallery-publication-note">{resourcePublicationNote[locale]}</p>}
        {section === "podium" ? <Podium locale={locale} /> : section === "honorable-mentions" ? <Honors locale={locale} /> : <Recognitions locale={locale} />}
        <aside className="gallery-source">
          <p>{ko ? `서울 등록 ${seoulDashboard.registered}팀 · 최종 제출 ${seoulDashboard.submitted}팀` : `Seoul: ${seoulDashboard.registered} teams registered · ${seoulDashboard.submitted} submitted`} <time dateTime={seoulDashboard.date}>({seoulDashboard.date})</time></p>
          <Resource kind="dashboard" href={seoulDashboard.url} locale={locale}>{ko ? "비공식 서울 대시보드" : "Unofficial Seoul dashboard"}</Resource>
        </aside>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
