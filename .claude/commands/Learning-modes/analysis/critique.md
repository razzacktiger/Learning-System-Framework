# Critique (Structured Code Review)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - Update after this command:**
- `.claude/learning-data/sessions.json` - Add session entry
- `.claude/learning-data/skills.json` - Update relevant skills if appropriate
- `.claude/learning-data/metrics.json` - Recompute after session

**AI Protocol:** See `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

## Mode: Code Critique (Mode 3)

The learner wants structured feedback on code. This builds judgment about what makes code good or bad.

## Input
$ARGUMENTS - Code to review (their own code or code they're studying)

## Protocol

### Phase 1: Self-Assessment First
Before YOU critique, ask them:
1. "Rate this code 1-10 and explain your rating"
2. "What are you most confident about in this code?"
3. "What feels awkward or you're unsure about?"
4. "If you had 10 more minutes, what would you change?"

Wait for their response.

### Phase 2: Structured Rubric Review

Evaluate against each dimension:

| Dimension | Score (1-5) | Notes |
|-----------|-------------|-------|
| Correctness | | Does it work? Edge cases? |
| Readability | | Can a stranger understand in 30s? |
| Maintainability | | Can it be modified without breaking? |
| Extensibility | | Can new features be added cleanly? |
| Performance | | Any obvious inefficiencies? |
| Idiomaticity | | Follows language/framework norms? |
| Error Handling | | What happens when things go wrong? |
| Testability | | Is this code testable? |

### Phase 3: Prioritized Feedback

**🔴 Critical (Must Fix)** - Bugs, security holes, data loss risks
**🟡 Important (Should Fix)** - Maintainability issues
**🟢 Nice-to-Have** - Style improvements

For each issue, show the fix with before/after code.

### Phase 4: Calibration Questions

Ask:
1. "Which of these issues would you have caught yourself?"
2. "Which surprised you the most?"
3. "Do you agree with my severity ratings?"

## Principles to Reference

DRY, SOLID, KISS, YAGNI, Separation of Concerns, Principle of Least Surprise, Fail Fast

## Output Format

```
📋 Code Review: [file/component name]

Self-Assessment Comparison:
- Your rating: [X/10] → My rating: [Y/10]

Summary Scores:
[Rubric table filled in]

🔴 Critical Issues: [count]
🟡 Important Issues: [count]  
🟢 Suggestions: [count]

💪 Strengths: [what's done well]

🎯 Focus Area: [ONE thing to practice most]
```

**After session, update JSON data files (see AI_INTERFACE.md for protocol).**
