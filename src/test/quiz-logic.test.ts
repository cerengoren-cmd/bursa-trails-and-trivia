import { describe, expect, it } from "vitest";

import { QUIZ_CATEGORIES, quizQuestions } from "@/data/quiz";
import { calculateScore, maxScore, nicknameSchema, rankScores } from "@/lib/quiz-logic";

describe("quiz rules", () => {
  it("has 5 categories with 5 four-option questions each, 25 in total", () => {
    expect(quizQuestions).toHaveLength(25);
    for (const category of QUIZ_CATEGORIES) {
      expect(quizQuestions.filter((q) => q.category === category)).toHaveLength(5);
    }
    for (const q of quizQuestions) {
      expect(new Set(q.options).size).toBe(4);
      expect(q.explanation.length).toBeGreaterThan(0);
    }
  });

  it("gives 10 points per correct answer and none for a wrong one", () => {
    expect(calculateScore([true, false, true, false, false])).toBe(20);
    expect(calculateScore([false, false])).toBe(0);
    expect(maxScore(25)).toBe(250);
  });

  it("puts the highest score first and lets equal scores share a rank", () => {
    const ranked = rankScores([{ score: 250 }, { score: 200 }, { score: 200 }, { score: 90 }]);
    expect(ranked.map((r) => r.rank)).toEqual([1, 2, 2, 4]);
  });

  it("accepts a short nickname and rejects e-mails, markup and bad lengths", () => {
    expect(nicknameSchema.parse("  Yeşil Timsah  ")).toBe("Yeşil Timsah");
    expect(nicknameSchema.safeParse("a").success).toBe(false);
    expect(nicknameSchema.safeParse("x".repeat(21)).success).toBe(false);
    expect(nicknameSchema.safeParse("ali@ornek.com").success).toBe(false);
    expect(nicknameSchema.safeParse("<b>ali</b>").success).toBe(false);
  });
});
