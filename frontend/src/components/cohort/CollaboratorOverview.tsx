"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef } from "react";
import { collaboratorCopy, collaboratorOverview } from "@/content/collaborators";
import type { Locale } from "@/domain/content";
import ModulabsCourses from "./ModulabsCourses";

const languageNames = { ko: "한국어", en: "English" };

function CollaboratorCard({
  collaborator,
  locale,
  showWelcomeBenefit,
}: {
  collaborator: (typeof collaboratorOverview)[number];
  locale: Locale;
  showWelcomeBenefit: boolean;
}) {
  const { id, name, label, logo, summary, website } = collaborator;
  const hasCourses = id === "modulabs";
  const profileLocales: Locale[] = locale === "ko" ? ["ko", "en"] : ["en"];
  const dialogId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLElement>(null);

  const openProfile = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    triggerRef.current?.focus({ preventScroll: true });
    dialog.showModal();
    contentRef.current?.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!hasCourses) return;

    function openLinkedCourses() {
      if (window.location.hash === "#modulabs") openProfile();
    }

    openLinkedCourses();
    window.addEventListener("hashchange", openLinkedCourses);
    return () => window.removeEventListener("hashchange", openLinkedCourses);
  }, [hasCourses, openProfile]);

  return (
    <li className="collaborator-overview__item" id={id}>
      <button
        className="collaborator-overview__button"
        type="button"
        ref={triggerRef}
        aria-haspopup="dialog"
        aria-controls={dialogId}
        onClick={openProfile}
      >
        <Image className="collaborator-overview__logo" {...logo} alt="" />
        <strong>{name[locale]}</strong>
        <span>
          {label[locale]}
          {showWelcomeBenefit && hasCourses ? " · Welcome Benefit" : ""}
        </span>
        <span className="collaborator-overview__action">
          {(hasCourses ? collaboratorCopy.profileWithCourses : collaboratorCopy.profile)[locale]}
        </span>
      </button>
      <dialog
        className="collaborator-dialog"
        id={dialogId}
        aria-labelledby={`${dialogId}-title`}
        ref={dialogRef}
      >
        <div className="collaborator-dialog__layout">
          <form method="dialog" className="collaborator-dialog__toolbar">
            <button type="submit">{collaboratorCopy.close[locale]}</button>
          </form>
          <article className="collaborator-content" ref={contentRef}>
            <header className="collaborator-content__intro">
              <Image className="collaborator-dialog__logo" {...logo} alt="" />
              <p className="section-label">{label[locale]}</p>
              <h2 id={`${dialogId}-title`}>{name[locale]}</h2>
              <div className="collaborator-profile">
                {profileLocales.map((language) => (
                  <section className="collaborator-profile__language" key={language} lang={language}>
                    {locale === "ko" && <h3>{languageNames[language]}</h3>}
                    <p>{summary[language]}</p>
                  </section>
                ))}
              </div>
              <a className="text-link" href={website[locale]} target="_blank" rel="noopener noreferrer">
                {collaboratorCopy.website[locale]}
              </a>
            </header>
            {hasCourses && <ModulabsCourses locale={locale} />}
          </article>
        </div>
      </dialog>
    </li>
  );
}

export default function CollaboratorOverview({
  locale,
  showWelcomeBenefit = false,
}: {
  locale: Locale;
  showWelcomeBenefit?: boolean;
}) {
  return (
    <ul className="collaborator-overview" aria-label={collaboratorCopy.title[locale]}>
      {collaboratorOverview.map((collaborator) => (
        <CollaboratorCard
          key={collaborator.id}
          collaborator={collaborator}
          locale={locale}
          showWelcomeBenefit={showWelcomeBenefit}
        />
      ))}
    </ul>
  );
}
