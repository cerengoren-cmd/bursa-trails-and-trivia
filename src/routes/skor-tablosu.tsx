import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";

import { rankScores } from "@/lib/quiz-logic";
import { leaderboardQuery } from "@/lib/scores";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/skor-tablosu")({
  head: () => ({
    meta: pageMeta("Skor Tablosu", "Bursa bilgi yarışmasında en yüksek puanı alan oyuncuların sıralaması."),
  }),
  component: LeaderboardPage,
});

function LeaderboardPage() {
  const { data, isPending, isError } = useQuery(leaderboardQuery);
  const rows = rankScores(data ?? []);

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">Bursa bilgi yarışması</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Skor Tablosu</h1>
      <p className="mt-4 text-muted-foreground">
        En yüksek puanı alan oyuncular en üstte yer alır. Tabloda yalnızca takma adlar görünür.
      </p>

      <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
        {isPending ? (
          <p className="p-8 text-center text-muted-foreground">Skorlar yükleniyor…</p>
        ) : isError ? (
          <p role="alert" className="p-8 text-center text-destructive">
            Skor tablosu şu anda yüklenemedi. Lütfen sayfayı yenile.
          </p>
        ) : rows.length === 0 ? (
          <p className="p-8 text-center text-muted-foreground">Henüz kayıtlı skor yok. İlk sen ol!</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-forest text-forest-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Sıra</th>
                <th scope="col" className="px-5 py-3 font-semibold">Takma ad</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Puan</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-border transition-colors hover:bg-accent">
                  <td className="px-5 py-3 font-display text-lg font-semibold text-gold-deep">{row.rank}</td>
                  <td className="max-w-0 truncate px-5 py-3 font-medium">{row.nickname}</td>
                  <td className="px-5 py-3 text-right font-semibold text-primary">{row.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Link
        to="/yarisma"
        className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
      >
        Yarışmaya katıl
      </Link>
    </section>
  );
}
