import { createFileRoute } from "@tanstack/react-router";

import { QuizCta } from "@/components/QuizCta";
import { bursasporSections, bursasporStats } from "@/data/content";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/bursaspor")({
  head: () => ({
    meta: pageMeta(
      "Bursaspor",
      "Bursaspor'un kuruluşu, tarihçesi, yeşil-beyaz renkleri, taraftar kültürü ve 2009-10 Süper Lig şampiyonluğu.",
    ),
  }),
  component: BursasporPage,
});

function BursasporPage() {
  const stadium = images.stadyum;
  const flag = images.bayrak;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest-deep text-forest-foreground">
        <div className="stripes-green absolute inset-0 -z-20 opacity-15" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-deep via-forest-deep/90 to-forest-deep/50" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.3em] text-gold">Yeşil-beyaz tutku</p>
          <h1 className="animate-rise mt-4 text-5xl font-semibold sm:text-7xl">Bursaspor</h1>
          <p className="animate-rise mt-5 max-w-2xl text-base leading-relaxed text-forest-foreground/85 sm:text-lg">
            1963'te kurulan Bursaspor, yalnızca bir futbol kulübü değil; Bursa'nın ortak sesi, renkleri ve
            gururudur.
          </p>
        </div>
        <div className="stripes-green h-3" />
      </section>

      <section className="border-b border-border bg-card">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          {bursasporStats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-3xl font-semibold text-primary sm:text-4xl">{stat.value}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
        <div className="space-y-10">
          {bursasporSections.map((section) => (
            <article key={section.title} className="border-l-4 border-primary pl-6">
              <h2 className="text-3xl font-semibold">{section.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{section.text}</p>
            </article>
          ))}
        </div>
        <div className="space-y-6">
          <figure className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <img
              src={stadium.src}
              alt={stadium.alt}
              width={stadium.width}
              height={stadium.height}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full object-cover"
            />
            <figcaption className="px-5 py-4 text-sm text-muted-foreground">
              Timsah biçimindeki Bursa Büyükşehir Belediye Stadyumu 2015'te açıldı.
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <img
              src={flag.src}
              alt={flag.alt}
              width={flag.width}
              height={flag.height}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="px-5 py-4 text-sm text-muted-foreground">
              Bursa sokaklarında yeşil-beyaz bir bayrak.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-forest text-forest-foreground">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Şampiyonluk tarihi</p>
          <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">16 Mayıs 2010</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-forest-foreground/85">
            Teknik direktör Ertuğrul Sağlam yönetimindeki Bursaspor, 2009-10 sezonunun son haftasında
            Beşiktaş'ı 2-1 yenerek Süper Lig şampiyonu oldu. Böylece Trabzonspor'dan sonra İstanbul dışından
            şampiyon olan ikinci kulüp olarak tarihe geçti ve ertesi sezon UEFA Şampiyonlar Ligi gruplarında
            mücadele etti.
          </p>
        </div>
      </section>

      <div className="pt-20">
        <QuizCta />
      </div>
    </>
  );
}
