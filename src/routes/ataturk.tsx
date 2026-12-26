import { createFileRoute } from "@tanstack/react-router";

import { InfoCardGrid } from "@/components/InfoCardGrid";
import { PageHero } from "@/components/PageHero";
import { QuizCta } from "@/components/QuizCta";
import { SectionHeading } from "@/components/SectionHeading";
import { ataturkTimeline, ataturkTopics, bursaNutku } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/ataturk")({
  head: () => ({
    meta: pageMeta(
      "Atatürk ve Bursa",
      "Mustafa Kemal Atatürk'ün Bursa ziyaretleri, Atatürk Köşkü, Cumhuriyet döneminde Bursa ve Bursa Nutku'nun tarihsel bağlamı.",
    ),
  }),
  component: AtaturkPage,
});

function AtaturkPage() {
  return (
    <>
      <PageHero
        eyebrow="Atatürk ve Bursa"
        title="Cumhuriyet'in Bursa'daki izleri"
        lead="Kurtuluşun hemen ardından başlayan ziyaretler, Bursa'yı Cumhuriyet'in sanayi ve kültür şehirlerinden biri yapan yolun ilk adımlarıydı."
        image="ataturkmuze"
      />
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Zaman çizelgesi"
          title="Atatürk'ün Bursa ziyaretlerinden öne çıkanlar"
          text="Atatürk 1922 ile 1938 arasında Bursa'ya defalarca geldi. Aşağıda bu ziyaretlerin belgelenmiş dönüm noktaları yer alıyor."
        />
        <ol className="relative border-l-2 border-gold/60 pl-8">
          {ataturkTimeline.map((item) => (
            <li key={item.date} className="relative pb-10 last:pb-0">
              <span className="absolute -left-[2.6rem] top-1 size-4 rounded-full border-4 border-background bg-gold-deep" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{item.date}</p>
              <h3 className="mt-1 text-2xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Hatıralar ve gelişim" title="Bursa'da Atatürk'ün hatırası" />
        <InfoCardGrid items={ataturkTopics} columns={2} />
      </section>
      <section className="bg-secondary">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">Tarihsel bağlam</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{bursaNutku.title}</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-secondary-foreground">
            {bursaNutku.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <div className="pt-20">
        <QuizCta />
      </div>
    </>
  );
}
