import { notFound } from "next/navigation";
import AwardGallery, { galleryMetadata } from "@/components/cohort/AwardGallery";
import { isLocale } from "@/data/content";
import "../../awards.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return isLocale(locale) ? galleryMetadata("podium", locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <AwardGallery section="podium" locale={locale} />;
}
