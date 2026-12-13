export const experiments = {
  retrieval: {
    title: 'Retrieval quality, nDCG@10, legal test set',
    note: 'The same questions written in four scripts. Click a column to plot it.',
    columns: ['Cyrillic', 'Informal Latin', 'Latin-2021', 'No Kazakh letters'],
    rows: [
      { name: 'BM25', values: [0.452, 0.0, 0.0, 0.154] },
      { name: 'BGE-M3', values: [0.737, 0.12, 0.144, 0.59] },
      { name: 'BGE-M3 + normalization', values: [0.736, 0.614, 0.737, 0.59] },
      { name: 'Derekköz (hybrid)', values: [0.824, 0.784, 0.823, 0.744] },
    ],
  },
  generation: {
    title: 'Answer generation, 120 legal questions',
    note: 'Judged by a local LLM; a human check of a sample is planned.',
    columns: ['Gyro (125B MoE)', 'Qwen 27B'],
    rows: [
      { name: 'Cites the right article', values: [85.9, 71.7] },
      { name: 'Correct answer', values: [83.8, 73.7] },
      { name: 'Grounded in citations', values: [92.9, 76.8] },
      { name: 'Refuses when there is no answer', values: [80.0, 92.9] },
      { name: 'Median time', values: [11, 24], unit: 's' },
    ],
  },
}
