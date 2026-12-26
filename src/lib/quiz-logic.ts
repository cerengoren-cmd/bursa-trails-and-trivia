import { z } from "zod";

export const POINTS_PER_CORRECT = 10;

/** Her doğru cevap 10 puan, yanlış cevap 0 puan kazandırır. */
export function calculateScore(results: boolean[]): number {
  return results.filter(Boolean).length * POINTS_PER_CORRECT;
}

export function maxScore(questionCount: number): number {
  return questionCount * POINTS_PER_CORRECT;
}

export function resultMessage(score: number, max: number): { title: string; text: string } {
  const ratio = max === 0 ? 0 : score / max;
  if (ratio >= 0.9) {
    return {
      title: "Gerçek bir Bursa uzmanısın!",
      text: "Tarihinden doğasına, Bursa'yı avucunun içi gibi biliyorsun. Rehberlik yapabilirsin!",
    };
  }
  if (ratio >= 0.7) {
    return {
      title: "Harika bir sonuç!",
      text: "Bursa'yı çok iyi tanıyorsun. Birkaç ayrıntıyı daha keşfedersen zirve senin.",
    };
  }
  if (ratio >= 0.4) {
    return {
      title: "İyi bir başlangıç!",
      text: "Bursa hakkında epey şey biliyorsun. Sayfalarımızı gezip tekrar denemeye ne dersin?",
    };
  }
  return {
    title: "Keşfedecek çok şey var!",
    text: "Üzülme, Bursa'nın hikâyesi uzun. Bölümlerimizi gezdikten sonra yeniden dene.",
  };
}

export const nicknameSchema = z
  .string()
  .trim()
  .min(2, "Takma ad en az 2 karakter olmalı.")
  .max(20, "Takma ad en fazla 20 karakter olabilir.")
  .regex(/^[\p{L}\p{N} _.-]+$/u, "Yalnızca harf, rakam, boşluk, nokta, tire ve alt çizgi kullanabilirsin.")
  .refine((value) => !value.includes("@"), "Lütfen e-posta adresi yazma.");

export type RankedScore<T> = T & { rank: number };

/** Aynı puana sahip oyuncular aynı sırayı paylaşır (1, 2, 2, 4 ...). */
export function rankScores<T extends { score: number }>(rows: T[]): RankedScore<T>[] {
  let lastScore: number | null = null;
  let lastRank = 0;
  return rows.map((row, index) => {
    const rank = row.score === lastScore ? lastRank : index + 1;
    lastScore = row.score;
    lastRank = rank;
    return { ...row, rank };
  });
}
