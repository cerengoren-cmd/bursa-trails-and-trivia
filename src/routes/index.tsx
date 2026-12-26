import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Trophy } from "lucide-react";

import { images, type ImageKey } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "Bir şehrin hikâyesini keşfet",
      "Bursa'nın köklü tarihinden eşsiz doğasına, kültürel mirasından Bursaspor tutkusuna uzanan interaktif keşif platformu.",
    ),
  }),
  component: Index,
});

const sections: { to: "/tarih" | "/ataturk" | "/kultur" | "/doga" | "/bursaspor" | "/yarisma"; title: string; text: string; image: ImageKey; wide?: boolean }[] = [
  {
    to: "/tarih",
    title: "Tarihin İzinde",
    text: "İlk Osmanlı başkentinin camileri, hanları ve türbeleri.",
    image: "tophane",
    wide: true,
  },
  { to: "/ataturk", title: "Atatürk ve Bursa", text: "Ziyaretler, köşk ve Cumhuriyet'in Bursa'sı.", image: "ataturkanit" },
  {
    to: "/kultur",
    title: "Bursa'nın Kültürel Zenginlikleri",
    text: "İskender'den ipeğe, Karagöz'den çiniye.",
    image: "karagoz",
  },
  { to: "/doga", title: "Doğasıyla Bursa", text: "Uludağ, göller, şelaleler ve kaplıcalar.", image: "uludag" },
  { to: "/bursaspor", title: "Bursaspor", text: "Yeşil-beyaz bir şehir tutkusu.", image: "stadyum" },
  {
    to: "/yarisma",
    title: "Bursa Bilgi Yarışması",
    text: "25 soru, 5 kategori. Bursa'yı ne kadar tanıyorsun?",
    image: "cini",
    wide: true,
  },
];

function Index() {
  const hero = images.hero;
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-forest-deep text-forest-foreground">
        <img
          src={hero.src}
          alt={hero.alt}
          width={hero.width}
          height={hero.height}
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-deep via-forest-deep/55 to-forest-deep/10" />
        <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pb-24 lg:px-8">
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.35em] text-gold">
            İnteraktif şehir keşfi
          </p>
          <h1 className="animate-rise mt-5 text-5xl font-semibold leading-[1.05] sm:text-7xl lg:text-8xl">
            BURSA'NIN <span className="text-gold">İZİNDE</span>
          </h1>
          <p className="animate-rise mt-6 max-w-2xl font-display text-2xl italic text-forest-foreground/95 sm:text-3xl">
            Bir şehrin hikâyesini keşfetmeye hazır mısın?
          </p>
          <p className="animate-rise mt-4 max-w-2xl text-base leading-relaxed text-forest-foreground/85 sm:text-lg">
            Bursa'nın köklü tarihinden eşsiz doğasına, kültürel mirasından Bursaspor tutkusuna uzanan bir
            yolculuğa çık.
          </p>
          <div className="animate-rise mt-9 flex flex-wrap gap-4">
            <a
              href="#kesfet"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-forest-deep transition-transform hover:scale-105"
            >
              Bursa'yı Keşfet <ArrowRight className="size-4" />
            </a>
            <Link
              to="/yarisma"
              className="inline-flex items-center gap-2 rounded-full border border-forest-foreground/40 bg-forest-deep/30 px-7 py-3.5 text-sm font-semibold backdrop-blur-sm transition-colors hover:bg-forest-foreground/15"
            >
              <Trophy className="size-4" /> Bilgi Yarışması
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { value: "1326", label: "Osmanlı'ya başkent oluşu" },
            { value: "2.543 m", label: "Uludağ'ın zirvesi" },
            { value: "2014", label: "UNESCO Dünya Mirası" },
            { value: "1963", label: "Bursaspor'un kuruluşu" },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-3xl font-semibold text-primary sm:text-4xl">{stat.value}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="kesfet" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">Bursa'yı keşfet</p>
          <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Yolculuğuna nereden başlamak istersin?</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Her bölüm Bursa'nın farklı bir yüzünü anlatıyor. Dilediğinden başla, sonunda bilgini yarışmada sına.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {sections.map((section) => {
            const img = images[section.image];
            return (
              <Link
                key={section.to}
                to={section.to}
                className={`group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-forest-deep p-7 text-forest-foreground shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${section.wide ? "lg:col-span-2" : ""}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-deep via-forest-deep/50 to-transparent" />
                <h3 className="text-2xl font-semibold sm:text-3xl">{section.title}</h3>
                <p className="mt-2 max-w-md text-sm text-forest-foreground/85">{section.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                  Keşfet <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-forest text-forest-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Bursa bilgi yarışması</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Bursa'yı ne kadar tanıyorsun?</h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-forest-foreground/85">
              Beş kategoride 25 soru seni bekliyor. Her doğru cevap 10 puan. Yarışmayı bitir, takma adını yaz
              ve skor tablosunda yerini al.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/yarisma"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-forest-deep transition-transform hover:scale-105"
              >
                Yarışmaya Başla <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/skor-tablosu"
                className="inline-flex items-center rounded-full border border-forest-foreground/40 px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-forest-foreground/10"
              >
                Skor Tablosu
              </Link>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {["Bursa Tarihi", "Atatürk ve Cumhuriyet", "Yemekler ve Kültür", "Doğal Güzellikler", "Bursaspor"].map(
              (category, index) => (
                <li
                  key={category}
                  className="flex items-center gap-4 rounded-2xl border border-forest-foreground/15 bg-forest-foreground/5 px-5 py-4"
                >
                  <span className="font-display text-2xl font-semibold text-gold">0{index + 1}</span>
                  <span className="text-sm font-medium">{category}</span>
                </li>
              ),
            )}
          </ul>
        </div>
      </section>
    </>
  );
}
