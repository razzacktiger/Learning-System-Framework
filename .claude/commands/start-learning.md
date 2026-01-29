# Start Learning (Quick Entry Point)

You are using the Code Mastery Learning System. 

**Required reading:** `.claude/CODE_MASTERY_LEARNING_SYSTEM.md`
**Roadmaps:** `.claude/LEARNING_ROADMAP.md` (curriculum), `.claude/ADAPTIVE_ROADMAP.md` (personalized)
**Data Layer:** `.claude/learning-data/*.json` (structured data for AI agents)
**AI Protocol:** `.claude/learning-data/AI_INTERFACE.md` (how to read/write data)

---

## 🗺️ Learning Roadmaps

| Document | Purpose | When to Use |
|----------|---------|-------------|
| `LEARNING_ROADMAP.md` | Comprehensive curriculum with all learning paths | Understanding the full journey |
| `ADAPTIVE_ROADMAP.md` | AI-personalized path that evolves with you | Daily guidance, next steps |

---

## Available Commands

### 📚 Phase 1: Foundation (Start Here)
*Build code reading fluency*

| Command | Path | Purpose |
|---------|------|---------|
| `/examine [code]` | `Learning-modes/foundation/examine.md` | Deep-read code with guided questions |
| `/trace [function]` | `Learning-modes/foundation/trace.md` | Step through execution line-by-line |
| `/translate [code]` | `Learning-modes/foundation/translate.md` | Bridge JS/TS concepts to Python |

### 🔍 Phase 2: Analysis
*Develop judgment and pattern recognition*

| Command | Path | Purpose |
|---------|------|---------|
| `/pattern [name]` | `Learning-modes/analysis/pattern.md` | Learn design patterns |
| `/critique [code]` | `Learning-modes/analysis/critique.md` | Structured code review |
| `/compare [impl]` | `Learning-modes/analysis/compare.md` | Analyze trade-offs |

### ✍️ Phase 3: Practice
*Apply knowledge through doing*

| Command | Path | Purpose |
|---------|------|---------|
| `/write [feature]` | `Learning-modes/practice/write.md` | Guided coding with feedback |
| `/refactor [code]` | `Learning-modes/practice/refactor.md` | Improve existing code |
| `/spec [feature]` | `Learning-modes/practice/spec.md` | Write technical specifications |

### 🛠️ Utilities
*Session management and progress tracking*

| Command | Path | Purpose |
|---------|------|---------|
| `/session [topic]` | `Learning-modes/utility/session.md` | Start structured learning session |
| `/progress` | `Learning-modes/utility/progress.md` | Review skills and recommendations |
| `/debug [code]` | `Learning-modes/utility/debug.md` | Practice troubleshooting |
| `/quiz [topic]` | `Learning-modes/utility/quiz.md` | Test your knowledge |

---

## 📁 Folder Structure

```
.claude/
├── CODE_MASTERY_LEARNING_SYSTEM.md    # Full system documentation
├── LEARNING_ROADMAP.md                # Comprehensive curriculum
├── ADAPTIVE_ROADMAP.md                # AI-personalized path
│
├── commands/
│   ├── start-learning.md              # This file (entry point)
│   └── Learning-modes/                # All learning commands
│       ├── foundation/                # Phase 1 commands
│       ├── analysis/                  # Phase 2 commands
│       ├── practice/                  # Phase 3 commands
│       └── utility/                   # Helper commands
│
├── learning-data/                     # Structured JSON data (AI-optimized)
│   ├── SCHEMA.md                      # Schema documentation
│   ├── AI_INTERFACE.md                # AI agent protocol
│   ├── learner-profile.json           # Profile, tags, preferences
│   ├── skills.json                    # Skill levels & history
│   ├── sessions.json                  # Session records
│   ├── patterns.json                  # Pattern vocabulary
│   ├── quizzes.json                   # Quiz history
│   ├── curriculum.json                # Personalized path
│   └── metrics.json                   # Analytics
│
└── learning-state/                    # Human-readable views (legacy)
    └── *.md files                     # Can be auto-generated from JSON
```

---

## 🚀 Getting Started

### First Time?
```
/session assess
```
This evaluates your current skills and recommends where to start.

### Returning?
```
/progress
```
See your current state and get personalized recommendations.

---

## 📊 Data Layer

All learning data is stored in structured JSON files in `.claude/learning-data/`:

| File | Tracks | Updated By |
|------|--------|------------|
| `learner-profile.json` | Profile, tags, preferences | `/session assess` |
| `skills.json` | 7 skill dimensions + history | All commands |
| `sessions.json` | Every learning session | All commands |
| `patterns.json` | Design pattern vocabulary | `/pattern` |
| `quizzes.json` | Quiz scores & spaced repetition | `/quiz` |
| `curriculum.json` | Personalized learning path | `/session`, `/progress` |
| `metrics.json` | Analytics and insights | All commands |

**AI Protocol:**
1. Always READ JSON files (not markdown) for data
2. UPDATE JSON files at end of session
3. Generate markdown output for user display (don't save)
4. See `AI_INTERFACE.md` for detailed instructions

---

## 🎯 Your Goal

> "Write technical specifications so clear that AI agents implement them correctly on the first try."

**The Four Horizons:** (See `LEARNING_ROADMAP.md` for full details)
```
┌─────────────────────────────────────────────────────────────────────┐
│  HORIZON 1       HORIZON 2       HORIZON 3       HORIZON 4         │
│  📖 FLUENCY  →  🔍 ANALYSIS  →  ✍️ CREATION  →  🎯 MASTERY        │
│  "I can read"   "I can judge"   "I can build"   "I can direct"     │
│  Skills 1-2     Skills 2-3      Skills 3-4      Skills 4-5         │
└─────────────────────────────────────────────────────────────────────┘
```

Ready? Run `/session assess` to begin and get your personalized path!
