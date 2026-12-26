import type { InfoCard } from "@/data/content";
import { images } from "@/data/images";

export function InfoCardGrid({ items, columns = 3 }: { items: InfoCard[]; columns?: 2 | 3 }) {
  return (
    <div className={columns === 2 ? "grid gap-8 md:grid-cols-2" : "grid gap-8 md:grid-cols-2 xl:grid-cols-3"}>
      {items.map((item) => {
        const img = images[item.image];
        return (
          <article
            key={item.title}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-forest-deep/85 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-sm">
                {item.tag}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-2xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              {item.facts ? (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {item.facts.map((fact) => (
                    <li key={fact} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                      {fact}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
