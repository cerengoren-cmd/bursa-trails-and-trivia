import { createFileRoute } from "@tanstack/react-router";

import { InfoCardGrid } from "@/components/InfoCardGrid";
import { PageHero } from "@/components/PageHero";
import { QuizCta } from "@/components/QuizCta";
import { SectionHeading } from "@/components/SectionHeading";
import { kulturItems } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/kultur")({
  head: () => ({
    meta: pageMeta(
      "Bursa'nın Kültürü",
      "İskender kebap, İnegöl köfte, kestane şekeri, Kemalpaşa tatlısı, Bursa ipeği, Karagöz ve Hacivat ile geleneksel el sanatları.",
    ),
  }),
  component: KulturPage,
});

function KulturPage() {
  return (
    <>
      <PageHero
        eyebrow="Kültürel zenginlikler"
        title="Sofrada, perdede ve tezgâhta Bursa"
        lead="Yüzyılların birikimi; Bursa'nın mutfağında, ipeğinde ve gölge oyununda yaşamaya devam ediyor."
        image="iskender"
      />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Lezzet ve miras"
          title="Bursa'yı Bursa yapan değerler"
          text="Meşhur lezzetlerden ipekçiliğe, Karagöz perdesinden çini atölyelerine sekiz kültürel hazine."
        />
        <InfoCardGrid items={kulturItems} />
      </section>
      <QuizCta />
    </>
  );
}
