import { notFound } from "next/navigation";
import AwardGallery, { galleryMetadata } from "@/components/cohort/AwardGallery";
import { hallNavigation } from "@/components/cohort/navigation";
import { isLocale } from "@/data/content";
import "../../../awards.css";

type Props = { params: Promise<{ locale: string; section: string }> };
const sections = hallNavigation.filter((item) => item.section !== "podium");
export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map(({ section }) => ({ section }));
}

async function resolveSection({ params }: Props) {
  const { locale, section } = await params;
  const item = sections.find((page) => page.section === section);
  if (!item || !isLocale(locale)) notFound();
  return { section: item.section, locale };
}

export async function generateMetadata(props: Props) {
  const { section, locale } = await resolveSection(props);
  return galleryMetadata(section, locale);
}

export default async function Page(props: Props) {
  const { section, locale } = await resolveSection(props);
  return <AwardGallery section={section} locale={locale} />;
}
