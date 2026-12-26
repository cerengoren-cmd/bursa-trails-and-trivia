import { images, type ImageKey } from "@/data/images";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image: ImageKey;
}) {
  const img = images[image];
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep text-forest-foreground">
      <img
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full object-cover opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-deep via-forest-deep/60 to-forest-deep/30" />
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <p className="animate-rise text-xs font-semibold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
        <h1 className="animate-rise mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">{title}</h1>
        <p className="animate-rise mt-5 max-w-2xl text-base leading-relaxed text-forest-foreground/85 sm:text-lg">
          {lead}
        </p>
      </div>
    </section>
  );
}
