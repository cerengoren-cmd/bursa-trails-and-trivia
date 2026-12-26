import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, XCircle } from "lucide-react";
import { useState, type FormEvent } from "react";

import { quizQuestions } from "@/data/quiz";
import { calculateScore, maxScore, nicknameSchema, resultMessage } from "@/lib/quiz-logic";
import { saveScore } from "@/lib/scores";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/yarisma")({
  head: () => ({
    meta: pageMeta(
      "Bursa'yı ne kadar tanıyorsun?",
      "5 kategori, 25 soruluk Bursa bilgi yarışması. Her doğru cevap 10 puan; skorunu kaydet, sıralamaya gir.",
    ),
  }),
  component: QuizPage,
});

const primaryButton =
  "inline-flex items-center justify-center rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 disabled:opacity-60 disabled:hover:scale-100";

function QuizPage() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);

  const total = quizQuestions.length;
  const question = quizQuestions[index];
  const score = calculateScore(results);

  function restart() {
    setStarted(true);
    setIndex(0);
    setSelected(null);
    setResults([]);
  }

  if (!started) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">Bilgi yarışması</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-6xl">Bursa'yı ne kadar tanıyorsun?</h1>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          5 kategoride toplam 25 soru. Her doğru cevap 10 puan kazandırır, yanlış cevap puan kazandırmaz. Her
          soruya yalnızca bir kez cevap verebilirsin.
        </p>
        <button type="button" className={`${primaryButton} mt-8`} onClick={restart}>
          Yarışmayı Başlat
        </button>
      </section>
    );
  }

  if (!question) {
    return <ResultScreen score={score} total={total} onRestart={restart} />;
  }

  const answered = selected !== null;

  function choose(option: number) {
    if (answered || !question) return;
    setSelected(option);
    setResults((prev) => [...prev, option === question.correct]);
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="rounded-full bg-secondary px-3 py-1 font-semibold text-secondary-foreground">
          {question.category}
        </span>
        <span className="font-semibold text-primary">Puan: {score}</span>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${((index + (answered ? 1 : 0)) / total) * 100}%` }}
        />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Soru {index + 1} / {total}
      </p>

      <div key={question.id} className="animate-rise mt-6 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
        <h1 className="text-2xl font-semibold sm:text-3xl">{question.question}</h1>
        <div className="mt-6 grid gap-3">
          {question.options.map((option, optionIndex) => {
            const isCorrect = optionIndex === question.correct;
            const isChosen = optionIndex === selected;
            const state = !answered
              ? "border-border hover:border-primary hover:bg-accent"
              : isCorrect
                ? "border-success bg-success/10 text-foreground"
                : isChosen
                  ? "border-destructive bg-destructive/10 text-foreground"
                  : "border-border opacity-60";
            return (
              <button
                key={option}
                type="button"
                disabled={answered}
                onClick={() => choose(optionIndex)}
                className={`flex items-center gap-4 rounded-2xl border-2 px-5 py-4 text-left text-base font-medium transition-colors ${state}`}
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                  {"ABCD"[optionIndex]}
                </span>
                <span className="min-w-0 flex-1">{option}</span>
                {answered && isCorrect ? <CheckCircle2 className="size-5 shrink-0 text-success" /> : null}
                {answered && isChosen && !isCorrect ? <XCircle className="size-5 shrink-0 text-destructive" /> : null}
              </button>
            );
          })}
        </div>

        {answered ? (
          <div role="status" className="animate-rise mt-6 rounded-2xl bg-secondary p-5">
            <p className={`font-semibold ${selected === question.correct ? "text-success" : "text-destructive"}`}>
              {selected === question.correct ? "Doğru! +10 puan" : "Yanlış cevap"}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-secondary-foreground">
              Doğru cevap: {question.options[question.correct]}. {question.explanation}
            </p>
            <button
              type="button"
              className={`${primaryButton} mt-5`}
              onClick={() => {
                setSelected(null);
                setIndex((value) => value + 1);
              }}
            >
              {index + 1 === total ? "Sonucu Gör" : "Sonraki Soru"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ResultScreen({ score, total, onRestart }: { score: number; total: number; onRestart: () => void }) {
  const queryClient = useQueryClient();
  const [nickname, setNickname] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const max = maxScore(total);
  const message = resultMessage(score, max);

  const save = useMutation({
    mutationFn: saveScore,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["leaderboard"] }),
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    if (save.isPending || save.isSuccess) return;
    const parsed = nicknameSchema.safeParse(nickname);
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Geçerli bir takma ad yaz.");
      return;
    }
    setFormError(null);
    save.mutate({ nickname: parsed.data, score });
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">Yarışma tamamlandı</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{message.title}</h1>
      <p className="mt-6 font-display text-7xl font-semibold text-primary">
        {score}
        <span className="text-3xl text-muted-foreground"> / {max}</span>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        {score / 10} doğru, {total - score / 10} yanlış
      </p>
      <p className="mx-auto mt-5 max-w-md text-muted-foreground">{message.text}</p>

      <div className="mt-10 rounded-3xl border border-border bg-card p-6 text-left shadow-soft sm:p-8">
        {save.isSuccess ? (
          <div role="status" className="text-center">
            <p className="text-lg font-semibold text-success">Skorun kaydedildi!</p>
            <Link to="/skor-tablosu" className={`${primaryButton} mt-5`}>
              Skor Tablosunu Gör
            </Link>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <label htmlFor="nickname" className="text-sm font-semibold">
              Takma adın
            </label>
            <p className="mt-1 text-xs text-muted-foreground">
              Skor tablosunda herkese görünür. Gerçek adını ya da e-postanı yazma.
            </p>
            <input
              id="nickname"
              value={nickname}
              onChange={(event) => setNickname(event.target.value)}
              maxLength={20}
              autoComplete="off"
              placeholder="Örn. YeşilTimsah16"
              className="mt-3 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-hidden focus:ring-3 focus:ring-ring/40"
            />
            {formError || save.isError ? (
              <p role="alert" className="mt-2 text-sm text-destructive">
                {formError ?? "Skorun kaydedilemedi. Lütfen tekrar dene."}
              </p>
            ) : null}
            <button type="submit" disabled={save.isPending} className={`${primaryButton} mt-5 w-full`}>
              {save.isPending ? "Kaydediliyor…" : "Skorumu Kaydet"}
            </button>
          </form>
        )}
      </div>

      <button type="button" onClick={onRestart} className="mt-8 text-sm font-semibold text-primary underline-offset-4 hover:underline">
        Yarışmayı yeniden başlat
      </button>
    </section>
  );
}
