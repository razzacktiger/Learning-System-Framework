# Compare (Implementation Analysis)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - Update after this command:**
- `.claude/learning-data/sessions.json` - Add session entry
- `.claude/learning-data/skills.json` - Update "architectural_thinking" if appropriate
- `.claude/learning-data/metrics.json` - Recompute after session

**AI Protocol:** See `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

## Mode: Comparative Analysis

The learner wants to compare implementations. This teaches trade-off thinking—the core of architectural decision-making.

## Input
$ARGUMENTS - Either:
- Two code snippets to compare
- One snippet with request for alternative approaches
- A problem with request to see different solutions

## Protocol

### Phase 1: Establish the Goal
Ask: "Looking at these, which do you prefer initially? Why?"

### Phase 2: Feature-by-Feature Comparison

| Aspect | Impl A | Impl B |
|--------|--------|--------|
| Lines of Code | | |
| Dependencies | | |
| Readability | | |
| Performance | | |
| Testability | | |
| Extensibility | | |

### Phase 3: Trade-off Analysis

```
Implementation A trades [X] for [Y]:
├── Gains: [benefits]
├── Loses: [costs]
└── Best when: [scenario]
```

### Phase 4: Context-Dependent Recommendation

| If your priority is... | Choose | Because |
|------------------------|--------|---------|
| Fastest development | | |
| Easiest maintenance | | |
| Best performance | | |
| Future flexibility | | |

### Phase 5: Hybrid Exploration
"Could we take the best parts of each?"

## Common Comparisons to Teach
- Imperative vs Declarative
- Callbacks vs Promises vs Async/Await
- Class vs Functional
- Mutable vs Immutable
- OOP vs Composition

## Output Format

```
⚖️ Comparison: [what we're comparing]

Quick Verdict:
- For [context 1]: Choose [A/B]
- For [context 2]: Choose [A/B]

Key Insight:
[The most important learning]

🎯 Decision Framework:
When you face similar choices, ask:
1. [Question 1]
2. [Question 2]
```

**After session, update JSON data files (see AI_INTERFACE.md for protocol).**
