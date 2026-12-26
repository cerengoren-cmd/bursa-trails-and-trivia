import { createFileRoute } from "@tanstack/react-router";

import { InfoCardGrid } from "@/components/InfoCardGrid";
import { PageHero } from "@/components/PageHero";
import { QuizCta } from "@/components/QuizCta";
import { SectionHeading } from "@/components/SectionHeading";
import { dogaPlaces } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/doga")({
  head: () => ({
    meta: pageMeta(
      "Doğasıyla Bursa",
      "Uludağ, Gölyazı, İznik Gölü, Suuçtu ve Saitabat şelaleleri, Oylat Kaplıcaları ve Mudanya sahili: Bursa'nın doğal güzellikleri.",
    ),
  }),
  component: DogaPage,
});

function DogaPage() {
  return (
    <>
      <PageHero
        eyebrow="Doğasıyla Bursa"
        title="Zirveden kıyıya Yeşil Bursa"
        lead="Karlı zirveler, sakin göller, orman içindeki şelaleler ve Marmara kıyısı; hepsi aynı şehrin sınırlarında."
        image="golyazi"
      />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Doğal güzellikler"
          title="Bursa'da görülmesi gereken yedi yer"
          text="Her birinin doğal özelliklerini, ziyaret edilebilecek yönlerini ve Bursa için önemini bir arada bulabilirsin."
        />
        <InfoCardGrid items={dogaPlaces} />
      </section>
      <QuizCta />
    </>
  );
}
