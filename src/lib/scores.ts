import { queryOptions } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

import { nicknameSchema } from "./quiz-logic";

export type ScoreRow = { id: string; nickname: string; score: number; created_at: string };

export async function fetchLeaderboard(limit = 50): Promise<ScoreRow[]> {
  const { data, error } = await supabase
    .from("quiz_scores")
    .select("id, nickname, score, created_at")
    .order("score", { ascending: false })
    .order("created_at", { ascending: true })
    .order("id", { ascending: true })
    .limit(limit);
  if (error) throw new Error("Skor tablosu şu anda yüklenemedi.");
  return data;
}

export const leaderboardQuery = queryOptions({
  queryKey: ["leaderboard"],
  queryFn: () => fetchLeaderboard(),
  refetchInterval: 15_000,
  refetchOnWindowFocus: true,
});

export async function saveScore(input: { nickname: string; score: number }): Promise<void> {
  const nickname = nicknameSchema.parse(input.nickname);
  // Satır geri okunmadan eklenir; id istemcide üretilmez, veritabanı kuralları puanı denetler.
  const { error } = await supabase.from("quiz_scores").insert({ nickname, score: input.score });
  if (error) throw new Error("Skorun kaydedilemedi. Lütfen tekrar dene.");
}
