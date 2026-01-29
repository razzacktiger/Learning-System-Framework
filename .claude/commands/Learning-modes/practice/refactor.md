# Refactor (Code Improvement Practice)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - Update after this command:**
- `.claude/learning-data/sessions.json` - Add session entry
- `.claude/learning-data/skills.json` - Update "refactoring_ability"
- `.claude/learning-data/metrics.json` - Recompute after session

**AI Protocol:** See `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

## Mode: Refactoring Practice

The learner wants to take working code and improve it systematically.

## Input
$ARGUMENTS - Code to refactor

## Protocol

### Phase 1: Establish Baseline
1. "Does this code work correctly?"
2. "What must NOT change?"
3. "What bothers you most about this code?"

### Phase 2: Code Smell Detection

| Smell | Signs |
|-------|-------|
| Long function | > 20-30 lines |
| Deep nesting | > 3 levels |
| Duplicate code | Same logic repeated |
| Magic numbers | Unexplained literals |
| Long parameter list | > 3-4 params |
| Missing error handling | Happy path only |

Ask: "Which of these do you see?"

### Phase 3: Prioritize Refactorings
- **High Impact:** Extract functions, error handling, remove duplication
- **Medium:** Renaming, simplify conditionals
- **Low:** Formatting, types, docs

### Phase 4: Step-by-Step Refactoring
One change at a time, verify behavior unchanged.

### Phase 5: Before/After Comparison
Show metrics: lines, nesting depth, complexity.

### Phase 6: Learning Extraction
Document smells identified, techniques used, principles applied.

## Key Refactoring Techniques
- Extract Function
- Inline Function
- Extract Variable
- Rename
- Replace Conditional with Guard Clauses
- Decompose Conditional

## Output Format

```
🔧 Refactoring Session: [code name]

Smells Detected:
1. [Smell]: [where]

Refactorings Applied:
1. [Technique]: [benefit]

Before/After:
[Comparison]

🎯 Key Takeaways:
[Recognition cue → refactoring to apply]
```

**After session, update JSON data files (see AI_INTERFACE.md for protocol).**
