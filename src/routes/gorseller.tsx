import { createFileRoute } from "@tanstack/react-router";

import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/gorseller")({
  head: () => ({
    meta: pageMeta(
      "Görsel kaynakları",
      "Bursa'nın İzinde sitesinde kullanılan fotoğrafların fotoğrafçı, lisans ve kaynak bilgileri.",
    ),
  }),
  component: CreditsPage,
});

function CreditsPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold">Görsel kaynakları</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Sitedeki tüm fotoğraflar Wikimedia Commons'ta özgür lisanslarla paylaşılmış gerçek fotoğraflardır.
        Fotoğraflar yalnızca boyut olarak küçültülmüştür.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {Object.values(images).map((img) => (
          <li key={img.src} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-card p-3">
            <img src={img.src} alt="" width={80} height={80} loading="lazy" className="size-20 rounded-xl object-cover" />
            <div className="min-w-0 text-sm">
              <p className="font-medium text-foreground">{img.alt}</p>
              <p className="mt-1 truncate text-muted-foreground">
                {img.artist} · {img.license}
              </p>
              <a href={img.source} target="_blank" rel="noreferrer" className="text-primary underline-offset-4 hover:underline">
                Kaynak sayfası
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
