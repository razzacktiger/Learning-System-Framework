# Session (Structured Learning Session)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - READ and UPDATE:**
- `.claude/learning-data/learner-profile.json` - Learner identity, tags, preferences
- `.claude/learning-data/skills.json` - Current and historical skill levels
- `.claude/learning-data/sessions.json` - Session records and statistics
- `.claude/learning-data/patterns.json` - Pattern vocabulary
- `.claude/learning-data/curriculum.json` - Personalized learning path
- `.claude/learning-data/metrics.json` - Computed analytics

**AI Protocol:** Read `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

**Roadmap files (Reference):**
- `.claude/LEARNING_ROADMAP.md` - Curriculum reference
- `.claude/ADAPTIVE_ROADMAP.md` - Personalized path documentation

## Mode: Learning Session Orchestration

## Input
$ARGUMENTS - Topic to focus on, "assess", or "continue"

## Protocol

### If "assess" or First Session

**FIRST: Read all JSON data files**

Run comprehensive skill assessment using the protocol from ADAPTIVE_ROADMAP.md:

```
ASSESSMENT DIMENSIONS:
├── Code Reading Speed    - Show 50-line function, ask for purpose
├── JS/TS Fluency         - Show JS idioms, ask for explanation
├── Pattern Recognition   - Show code using pattern (unnamed), ask to identify
├── Debugging Intuition   - Show code with subtle bug, ask to find it
├── Refactoring Ability   - Show messy code, ask how to improve
├── Architectural Sense   - Describe feature, ask how to structure
└── Spec Writing          - Ask to specify a simple feature
```

After assessment, **UPDATE JSON DATA FILES:**

1. **UPDATE `.claude/learning-data/learner-profile.json`:**
   - Set identity, background, tags, preferences

2. **UPDATE `.claude/learning-data/skills.json`:**
   - Set current levels for all 7 skills
   - Add evidence/observations
   - Compute average_level, current_horizon, strongest/weakest

3. **UPDATE `.claude/learning-data/curriculum.json`:**
   - Set status to "in_progress"
   - Set current_horizon and pathway
   - Generate personalized steps array
   - Set focus areas (immediate, short_term, medium_term)

4. **UPDATE `.claude/learning-data/sessions.json`:**
   - Add assessment session entry
   - Update statistics

5. **UPDATE `.claude/learning-data/metrics.json`:**
   - Initialize tracking metrics

### If "continue"

**Read `.claude/learning-data/curriculum.json`** to find current step in personalized curriculum.
Continue from where the learner left off.

### Session Planning

Based on personalized curriculum in curriculum.json:
1. Identify current step (first step with status "pending" or "in_progress")
2. Plan session activities aligned with that step
3. Include exercises appropriate to current horizon

### Session Wrap-Up

**Always update these JSON files:**

1. **`.claude/learning-data/sessions.json`:**
   - Add session entry with full details
   - Update statistics (total, streak, etc.)

2. **`.claude/learning-data/skills.json`:**
   - Update skill levels if changed
   - Add to history array
   - Recompute computed fields

3. **`.claude/learning-data/curriculum.json`:**
   - Update step status ("pending" → "in_progress" → "completed")
   - Add to adaptations array if path was modified

4. **`.claude/learning-data/patterns.json`:**
   - Update pattern status if patterns were covered
   - Add to learning_log

5. **`.claude/learning-data/metrics.json`:**
   - Recompute all metrics

## Adaptation Rules

During or after session, check if adaptation is needed:

**Learner struggling?**
- Add prerequisite steps to curriculum
- Offer alternative approach
- Consider switching exercises

**Learner exceeding expectations?**
- Accelerate curriculum
- Skip mastered steps
- Introduce harder challenges

**Uneven progress?**
- Focus next session on gap areas
- Adjust curriculum priorities

## Output Format

Start:
```
🚀 Starting [Session Type] Session

Current Horizon: [1-4] - [Horizon Name]
Topic: [focus]
Your current level: [from skills.json]
Today's goal: [outcome]

📍 Curriculum Position: Step [X] of [Y]
```

End:
```
✅ Session Complete!

[Summary]

═══════════════════════════════════════════════════════════════

PROGRESS UPDATE:

Horizon: [X] - [Name]
Skills: [any changes]
Curriculum: Step [X] → [Status]

═══════════════════════════════════════════════════════════════

JSON data updated:
- skills.json: [changes]
- sessions.json: [entry added]
- curriculum.json: [step progress]
- metrics.json: [recomputed]

🎯 Next Session:
[Recommendation based on curriculum]
```
