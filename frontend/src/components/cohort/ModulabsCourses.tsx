import { modulabs } from "@/content/collaborators";
import type { Locale } from "@/domain/content";

const highlightedBenefits = [
  "Early Registration Welcome Benefit",
  "New Joiner Catch-up Welcome Benefit",
] as const;

export default function ModulabsCourses({ locale }: { locale: Locale }) {
  return (
    <>
      <section aria-labelledby="modulabs-welcome-title">
        <h3 id="modulabs-welcome-title">{modulabs.welcomeTitle[locale]}</h3>
        <p>{modulabs.welcomeDescription[locale]}</p>
        <div className="collaborator-course-grid">
          {modulabs.welcomeCourses.map((course) => (
            <article key={course.title.en} className="collaborator-course">
              <h4>{course.title[locale]}</h4>
              <p>{course.description[locale]}</p>
            </article>
          ))}
        </div>
        <p className="collaborator-content__note">{modulabs.courseNote[locale]}</p>
        <div className="collaborator-content__operation">
          {modulabs.operationNote[locale].split("\n\n").map((paragraph) => (
            <p key={paragraph}>
              {paragraph.split(/(Early Registration Welcome Benefit|New Joiner Catch-up Welcome Benefit)/g).map((part, index) =>
                highlightedBenefits.includes(part as (typeof highlightedBenefits)[number]) ? (
                  <mark className="collaborator-benefit-highlight" key={`${part}-${index}`}>{part}</mark>
                ) : (
                  <span key={`${part}-${index}`}>{part}</span>
                ),
              )}
            </p>
          ))}
        </div>
      </section>

      <section aria-labelledby="modulabs-subsidy-title">
        <div className="collaborator-subsidy-heading">
          <h3 id="modulabs-subsidy-title">{modulabs.subsidyTitle[locale]}</h3>
          <span className="collaborator-subsidy-heading__divider" aria-hidden="true" />
          <p>{modulabs.subsidyIntro[locale]}</p>
        </div>
        <div className="collaborator-course-grid">
          {modulabs.subsidyCourses.map((course) => (
            <article key={course.href} className="collaborator-course">
              <h4>{course.title[locale]}</h4>
              <p>{course.description[locale]}</p>
              <a className="text-link" href={course.href} target="_blank" rel="noopener noreferrer">
                {locale === "ko" ? "과정 안내 보기 (새 창) ↗" : "View course (new tab) ↗"}
              </a>
            </article>
          ))}
        </div>
        <p className="collaborator-content__note">{modulabs.optionalNote[locale]}</p>
      </section>
    </>
  );
}
