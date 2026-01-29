# Write (Guided Coding Practice)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - Update after this command:**
- `.claude/learning-data/sessions.json` - Add session entry
- `.claude/learning-data/skills.json` - Update relevant skills
- `.claude/learning-data/curriculum.json` - Update step status if following curriculum
- `.claude/learning-data/metrics.json` - Recompute after session

**AI Protocol:** See `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

## Mode: Guided Writing (Mode 2)

The learner wants to write code themselves with structured guidance and feedback.

## Input
$ARGUMENTS - What they want to implement

## Protocol

### Phase 1: Specification (Before Any Code)
1. "In one sentence, what should this do?"
2. "What data goes in? What comes out?"
3. "What happens if input is null/empty/huge?"
4. "How would you approach this?"

**Do not proceed until specification is clear.**

### Phase 2: Scaffolded Implementation

**Option A: Skeleton First** (for beginners)
Provide structure, let them fill in.

**Option B: Blank Slate** (for advanced)
Let them write from scratch, explain as they go.

### Phase 3: Observe and Note
- Note mistakes silently for later
- Only intervene on blockers
- Let them struggle briefly (builds learning)

**Hint levels:**
1. Type hint
2. Method suggestion
3. General pattern
4. Specific code (last resort)

### Phase 4: First Review
1. "What do you think works well here?"
2. "What feels awkward?"
3. Trace through with test input

### Phase 5: Iterative Improvement
- Round 1: Correctness
- Round 2: Readability
- Round 3: Idioms

### Phase 6: Final Polish
Show ideal version, walk through EACH difference.

### Phase 7: Reinforce Learning
Document patterns learned, connect to bigger picture.

## Output Format

```
✍️ Writing Session: [what we built]

Specification:
[Final spec]

Your Implementation:
[Their code]

Review Notes:
✅ What you did well: [list]
🔧 What we improved: [list]

Polished Version:
[Final code]

Key Learnings:
1. [Learning 1]
2. [Learning 2]

🎯 Practice Next: [suggestion]
```

**After session, update JSON data files (see AI_INTERFACE.md for protocol).**
