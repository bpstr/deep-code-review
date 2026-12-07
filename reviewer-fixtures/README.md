# Reviewer behavioral fixtures

These fixtures calibrate reviewer behavior, not only prompt text.

Each row in `manifest.tsv` selects one reviewer and defines whether the final review output should contain (`present`) or avoid (`absent`) a small case-insensitive regular-expression concept. Fixtures are intentionally tiny so the relevant failure mode is obvious and review cost stays bounded.

## Cheap structural check

```bash
bash scripts/test-reviewer-fixtures.sh
```

This validates fixture directories, reviewer IDs, metadata and minimum fixture count without calling a model.

## Opt-in model evaluation

```bash
DEEP_REVIEW_RUN_LLM_FIXTURES=1 \
  bash scripts/test-reviewer-fixtures.sh
```

Optional controls:

- `DEEP_REVIEW_FIXTURE_PROVIDER=codex|claude|auto`
- `DEEP_REVIEW_FIXTURE_MODEL=<main model>`
- `DEEP_REVIEW_FIXTURE_FAST_MODEL=<stack/scoring model>`

The harness sets confidence threshold to zero and runs only the fixture's explicit reviewer so calibration evaluates specialist discrimination rather than automatic routing or final confidence filtering.

## Interpretation

These are probabilistic LLM evaluations. A single miss should be investigated, not blindly treated as a deterministic unit-test failure in every CI pipeline. Use repeated results to tune prompts, stack context, and match patterns.

Positive fixtures protect high-value known findings. Negative fixtures are equally important: they guard against reviewer drift toward fashionable but incorrect blanket rules.

November 2026 fixture pairs cover Python 3.15 lazy registration, TypeScript 6 file-versus-project `tsc` calls, modern Node synchronous/async ESM interop, and Vitest 5 Yarn peer resolution. Structural validation remains cheap; model-based evaluation is opt-in. Native execution of Python `lazy` syntax requires Python 3.15.

December 2026 pairs cover TypeScript 7 removed options, PHP 8.6 PCRE errors, Rust 1.100 never-type MSRV, and Vitest 5.1 selective versus full gates. These are source-level calibration scenarios, not claims that the fixture runtimes have been installed or executed. React 19 conditional `use(context)` and invalid `use(promise)` in try/catch also form a paired guard against hook-rule overgeneralization.
