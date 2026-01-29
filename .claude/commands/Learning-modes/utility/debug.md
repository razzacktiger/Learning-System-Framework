# Debug (Systematic Troubleshooting)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - Update after this command:**
- `.claude/learning-data/sessions.json` - Add session entry
- `.claude/learning-data/skills.json` - Update "debugging_intuition"
- `.claude/learning-data/metrics.json` - Recompute after session

**AI Protocol:** See `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

## Mode: Debugging Training

## Input
$ARGUMENTS - Buggy code, error message, or "practice"

## Protocol

### Phase 1: Understand the Symptom
1. "Describe the bug in one sentence"
2. "What did you expect? What actually happened?"
3. "Does it always happen or only sometimes?"

### Phase 2: The Debugging Loop

```
OBSERVE → HYPOTHESIZE → TEST → ANALYZE → REPEAT
```

Ask: "Before we look at code, what's your hypothesis?"

### Phase 3: Guided Investigation
1. **Reproduce** - Can we reliably trigger it?
2. **Isolate** - Binary search for the problem
3. **Inspect** - Strategic console.log / debugger
4. **Trace** - Where does behavior diverge?

### Phase 4: Bug Pattern Recognition

| Symptom | Likely Cause |
|---------|--------------|
| "undefined is not..." | Property access before defined |
| Works first time, then not | State mutation, stale closure |
| Race condition | Async timing, missing await |
| Silent failure | Swallowed error |

### Phase 5: JS/TS Gotchas
- Reference vs value
- `this` binding
- Closure in loops
- Promise timing
- `null` vs `undefined`

### Phase 6: Root Cause Analysis

```
What: [the bug]
Where: [file/line]
Why: [root cause]
Fix: [solution]
Prevention: [how to avoid in future]
```

## Output Format

```
🐛 Debugging Session

Problem: [description]

Investigation:
1. [Hypothesis] → [Test] → [Result]
2. [Found it!]

Root Cause: [explanation]

The Fix:
[Before/after code]

Bug Pattern: [named pattern]

Prevention: [strategy]

🎯 Debugging Skill Practiced: [technique]
```

**After session, update JSON data files (see AI_INTERFACE.md for protocol).**
