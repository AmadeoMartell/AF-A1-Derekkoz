const stems = (text) =>
  new Set(
    text
      .toLowerCase()
      .match(/\p{L}+/gu)
      ?.filter((w) => w.length > 2)
      .map((w) => w.slice(0, 5)) ?? [],
  )

export function answer(sources, question) {
  const started = performance.now()
  const query = stems(question)
  const ranked = sources
    .filter((s) => s.type === 'answerable')
    .map((s) => {
      const doc = stems(`${s.sourceTitle} ${s.evidence} ${s.answer}`)
      return { source: s, score: [...query].filter((t) => doc.has(t)).length }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)

  const best = ranked[0]
  const refused = !best || best.score < Math.max(2, query.size * 0.3)
  return {
    refused,
    text: refused ? 'Берілген дереккөздерде бұл сұраққа жауап жоқ.' : `${best.source.answer} [1]`,
    citations: refused
      ? []
      : ranked
          .filter((r) => r.score * 2 >= best.score)
          .map(({ source, score }) => ({
          sourceId: source.sourceId,
          sourceTitle: source.sourceTitle,
          evidence: source.evidence,
          score,
        })),
    tookMs: Math.round(performance.now() - started),
  }
}
