import { createFileRoute } from "@tanstack/react-router";

import { InfoCardGrid } from "@/components/InfoCardGrid";
import { PageHero } from "@/components/PageHero";
import { QuizCta } from "@/components/QuizCta";
import { SectionHeading } from "@/components/SectionHeading";
import { tarihIntro, tarihPlaces } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/tarih")({
  head: () => ({
    meta: pageMeta(
      "Tarihi Bursa",
      "İlk Osmanlı başkenti Bursa'nın tarihi: Ulu Cami, Yeşil Türbe, Koza Han, Tophane, Cumalıkızık ve Muradiye Külliyesi.",
    ),
  }),
  component: TarihPage,
});

function TarihPage() {
  return (
    <>
      <PageHero
        eyebrow="Tarihin izinde"
        title="Bir imparatorluğun doğduğu şehir"
        lead="Bursa, Osmanlı Devleti'nin ilk başkenti olarak yüzyılların mirasını camilerinde, hanlarında ve türbelerinde taşıyor."
        image="kozahan"
      />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Kuruluş yılları" title="Osmanlı'nın kuruluşunda Bursa" />
        <div className="grid gap-6 md:grid-cols-3">
          {tarihIntro.map((item, index) => (
            <article key={item.title} className="rounded-2xl border border-border bg-card p-7 shadow-soft">
              <span className="font-display text-4xl font-semibold text-gold-deep">0{index + 1}</span>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Görülmesi gerekenler"
          title="Bursa'nın tarihî yapıları"
          text="Şehrin kimliğini oluşturan altı durak; her biri farklı bir dönemin hikâyesini anlatıyor."
        />
        <InfoCardGrid items={tarihPlaces} />
      </section>
      <QuizCta />
    </>
  );
}
