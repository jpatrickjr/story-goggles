# StoryGoggles Evaluation Plan

## Objective
Assess whether AI-assisted article analysis produces accurate, relevant, and source-grounded information.

## Dataset
Start with two fictional articles containing the same keyword but different relevance to a service-change briefing.

## Evaluation criteria
| Criterion | Passing condition |
| --- | --- |
| Keyword detection | Expected keyword counts match actual counts |
| Attribution | Actions are attributed to the correct organization |
| Summary fidelity | Every factual claim is supported by the source |
| Relevance | Analyst can correctly decide whether to include the story |

## Procedure
1. Record the source article and expected outcomes.
2. Run the article through StoryGoggles.
3. Record the actual output.
4. Compare the output against the expected outcomes.
5. Document failures and the analyst's include/exclude decision.
6. Repeat the tests after future application changes.

## Risk and controls
An unsupported factual claim constitutes a failed summary-fidelity check. Human review is required before using any generated summary in a briefing.

## Baseline limitations
Two fictional cases establish an initial baseline, not a general reliability estimate.

## Future evaluation
Expand the dataset to include ambiguous attribution, missing information, negation, conflicting details, and irrelevant keyword matches.
