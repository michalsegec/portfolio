import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Preview } from "../_components/Preview";
import { allSlugs, getFirm } from "../data";

// Previews (mockups) for real firms, linked only from one e-mail each. Never indexed.
// Only slugs listed in data/index.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allSlugs().map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const firm = getFirm((await params).slug);
  if (!firm) return {};
  return {
    title: `Návrh webu: ${firm.name}, ${firm.metaTitle}`,
    description: "Ukázka návrhu webu od Michala Segeče. Nejde o oficiální web firmy.",
    robots: { index: false, follow: false },
  };
}

export default async function PreviewPage({ params }: Props) {
  const firm = getFirm((await params).slug);
  if (!firm) notFound();
  return <Preview firm={firm} />;
}
