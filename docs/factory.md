# Factory reviews

Run this review manually when useful; it does not schedule or automate a review.
Customize the work type before running it, or let Copilot ask for it.

## Reusable prompt

```text
Help me conduct a human-led, low-autonomy Bright Factory Framework review.
First identify the agreed work type, baseline and review periods, sampling
criteria and observation window for deployment outcomes. Ask me for any
unknown definitions before gathering data; do not assume a work type.

For each period, use the same criteria to identify comparable merged PRs.
List their links, opened and merged dates, opened-to-merged turnaround,
and agent-assisted status where documented (otherwise unknown). Report the
median turnaround and sample size for each period, with dates and any sampling
limitations.

For each PR, find linked deployment outcomes and corrective issues within
the agreed observation window. Cite sources and distinguish unknown,
not deployed and not yet observed; do not infer success from missing evidence.
Ask me about review effort, confidence and disputed attribution rather than
guessing. Compare like with like, explain uncertainty, and do not score
individuals or make unsupported causal claims.

Draft a dated update for my review with the definitions, evidence, comparisons,
human input and limitations. Preserve all past records; do not overwrite them.
Do not merge, modify issues or change autonomy without explicit authorization.
```

## Baseline and review records

Once agreed, record the work type, period dates, sampling criteria and
deployment observation window here. Append dated, human-reviewed updates
without changing earlier records; link their supporting evidence.
