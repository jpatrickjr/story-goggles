# StoryGoggles: AI-Assisted Media Analysis Case Study

## User and problem
Communications analysts review news coverage to identify stories relevant to their organization. Manual review is time-consuming, and simple keyword matching can surface unrelated stories.

## Design objective
Reduce repetitive article review while preserving analyst judgment and factual accuracy.

## Before and after
### Manual workflow
1. Open and read articles.
2. Identify relevant keywords and context.
3. Summarize relevant coverage.
4. Prepare a briefing.

### AI-assisted workflow
1. Submit an article for analysis.
2. Generate a summary and identify keyword matches.
3. Review context, attribution, and factual accuracy.
4. Decide whether to include or exclude the story.

## Evaluation approach
Use fictional articles with known expected outcomes to compare the application output against the source material.

## Initial finding
Two articles matched the same delivery keyword, but only one was relevant to a service-change briefing. One generated summary also contained an unsupported factual claim requiring human correction.

## Success measures
- Time required per reviewed article
- Relevant stories correctly identified
- Unsupported claims in summaries
- Human correction and review effort

Performance improvements have not yet been quantified through a controlled evaluation.

## Next steps
Expand the test dataset, document expected and observed outcomes, and improve factual fidelity through regression testing.
