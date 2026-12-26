CREATE TABLE public.quiz_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nickname text NOT NULL,
  score integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT quiz_scores_nickname_length CHECK (char_length(nickname) BETWEEN 2 AND 20),
  CONSTRAINT quiz_scores_nickname_clean CHECK (nickname = btrim(nickname) AND nickname !~ '[<>[:cntrl:]]'),
  CONSTRAINT quiz_scores_score_range CHECK (score BETWEEN 0 AND 250 AND score % 10 = 0)
);

CREATE INDEX quiz_scores_ranking_idx ON public.quiz_scores (score DESC, created_at ASC, id);

GRANT SELECT, INSERT ON public.quiz_scores TO anon, authenticated;
GRANT ALL ON public.quiz_scores TO service_role;

ALTER TABLE public.quiz_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read the leaderboard"
  ON public.quiz_scores FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can submit a valid quiz score"
  ON public.quiz_scores FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(nickname) BETWEEN 2 AND 20
    AND score BETWEEN 0 AND 250
    AND score % 10 = 0
  );