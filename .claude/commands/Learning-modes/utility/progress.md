# Progress (Skill Tracking & Recommendations)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - READ:**
- `.claude/learning-data/skills.json` - Current and historical skill levels
- `.claude/learning-data/sessions.json` - Session history and statistics
- `.claude/learning-data/patterns.json` - Pattern vocabulary and mastery
- `.claude/learning-data/quizzes.json` - Quiz performance
- `.claude/learning-data/curriculum.json` - Personalized learning path
- `.claude/learning-data/metrics.json` - Computed analytics

**AI Protocol:** Read `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

**Roadmap files (Reference):**
- `.claude/LEARNING_ROADMAP.md` - Full curriculum reference
- `.claude/ADAPTIVE_ROADMAP.md` - Personalized path documentation

## Mode: Progress Review & Planning

## Input
$ARGUMENTS - Empty (general review), specific skill, "roadmap", or "adapt"

## Protocol

### Step 1: Load Data
**Read all JSON data files** to understand current progress and personalized path.

### Step 2: Generate Progress Report

```
📈 Code Mastery Progress Report
Generated: [date]

═══════════════════════════════════════════════════════════════

CURRENT HORIZON POSITION

┌─────────────────────────────────────────────────────────────────────┐
│  HORIZON 1       HORIZON 2       HORIZON 3       HORIZON 4         │
│  📖 FLUENCY  →  🔍 ANALYSIS  →  ✍️ CREATION  →  🎯 MASTERY        │
│      [●]            [ ]            [ ]            [ ]              │
│   ▲ You are here (based on skill average)                          │
└─────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════

SKILL LEVELS (from skills.json)

┌────────────────────────────┬───┬───┬───┬───┬───┬──────────┐
│ Skill                      │ 1 │ 2 │ 3 │ 4 │ 5 │ Trend    │
├────────────────────────────┼───┼───┼───┼───┼───┼──────────┤
│ Code Reading Speed         │   │   │ ● │   │   │ [↑/→/↓]  │
│ JS/TS Fluency              │   │ ● │   │   │   │ [↑/→/↓]  │
│ ... etc                    │   │   │   │   │   │          │
└────────────────────────────┴───┴───┴───┴───┴───┴──────────┘

═══════════════════════════════════════════════════════════════

PERSONALIZED PATH STATUS (from curriculum.json)

If personalized curriculum exists:
- Current Step: [Step X of Y] - [Description]
- Status: [In Progress / Completed]
- Next Step: [Description]

If no personalized curriculum:
- Status: Not yet assessed
- Action: Run `/session assess` to create personalized path

═══════════════════════════════════════════════════════════════

SESSION HISTORY (from sessions.json)
- Sessions completed: [count]
- Recent topics: [list]
- Last session: [date]
- Streak: [X days]

═══════════════════════════════════════════════════════════════

PATTERNS LEARNED (from patterns.json)
- Total patterns: [count]/16
- Confident (🟢): [count]
- Familiar (🟡): [count]
- Recent additions: [list]

═══════════════════════════════════════════════════════════════

QUIZ PERFORMANCE (from quizzes.json)
- Quizzes taken: [count]
- Average score: [%]
- Strongest topic: [topic]
- Weakest topic: [topic]

═══════════════════════════════════════════════════════════════
```

### Step 3: Recommendations

Based on JSON data AND curriculum.json:
- If personalized curriculum exists: recommend next step from curriculum
- If no curriculum: recommend /session assess
- Identify gaps (low skill levels, untested areas)
- Suggest specific commands aligned with current horizon

### If "roadmap"

Show full learning path from LEARNING_ROADMAP.md:
```
THE FOUR HORIZONS

HORIZON 1: FLUENCY      HORIZON 2: ANALYSIS     HORIZON 3: CREATION     HORIZON 4: MASTERY
├─ Reading Code         ├─ Pattern ID           ├─ Architecture         ├─ Spec Writing
├─ Tracing Flow         ├─ Code Review          ├─ System Design        ├─ AI Direction
├─ Syntax Comfort       ├─ Trade-offs           ├─ Best Practices       ├─ Team Lead
└─ Basic Debugging      └─ Quality Sense        └─ Performance          └─ Teaching

Current position: Horizon [X]
Your skill average: [X.X]
Next horizon at: [skill level needed]
```

### If "adapt"

Check if re-assessment is needed:
- Time since last assessment
- Sessions since assessment
- Skill changes since assessment
Recommend re-assessment if any triggers are met (see ADAPTIVE_ROADMAP.md)

## Output Format

```
📊 Progress Review

Current Horizon: [X] - [Name]
Skill Average: [X.X]/5

═══════════════════════════════════════════════════════════════

PERSONALIZED PATH:
[Current step from curriculum.json or "Not yet created"]

═══════════════════════════════════════════════════════════════

Strengths: [from data]
Growth Areas: [from data]

🎯 Recommended Next:
Command: [specific command from curriculum or roadmap]
Reason: [why based on data and personalized path]

From Roadmap: [Reference to specific section in LEARNING_ROADMAP.md]
```
