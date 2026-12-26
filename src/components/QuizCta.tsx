import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function QuizCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start gap-6 rounded-3xl bg-forest px-8 py-10 text-forest-foreground shadow-lift sm:flex-row sm:items-center sm:justify-between sm:px-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Sıra sende</p>
          <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Öğrendiklerini test etmeye hazır mısın?</h2>
        </div>
        <Link
          to="/yarisma"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest-deep transition-transform hover:scale-105"
        >
          Yarışmaya Başla <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
