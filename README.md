# Code Mastery Learning System

> An AI-assisted learning framework for developing deep code comprehension, architectural thinking, and technical specification skills.

---

## Quick Start

### 1. Open this folder in Claude Code or Cursor
```bash
cd "path/to/Learning System Framework"
claude
# or
cursor .
```

### 2. Run your first session
```
/session assess
```

This evaluates your current skills and recommends where to start.

### 3. Start learning
```
/examine [paste some code you want to understand]
```

---

## What's This?

A structured learning system with:

- **13 slash commands** organized by learning phase
- **Persistent state tracking** that remembers your progress
- **Active learning methodology** that asks YOU questions first
- **Sandbox mode** for safe experimentation on real projects

### Commands Overview

| Phase | Commands | Purpose |
|-------|----------|---------|
| **Foundation** | `/examine`, `/trace`, `/translate` | Build code reading fluency |
| **Analysis** | `/pattern`, `/critique`, `/compare` | Develop judgment |
| **Practice** | `/write`, `/refactor`, `/spec` | Apply through doing |
| **Utility** | `/session`, `/progress`, `/debug`, `/quiz` | Track and test |

### Learning Roadmaps

Two roadmap documents guide your journey:

| Document | Purpose |
|----------|---------|
| `LEARNING_ROADMAP.md` | Comprehensive curriculum with four horizons of skill development |
| `ADAPTIVE_ROADMAP.md` | AI-personalized path that evolves with your progress |

### Data Layer

Your progress is stored in structured JSON files for efficient AI processing:

```
.claude/learning-data/
├── learner-profile.json   # Your profile, preferences, tags
├── skills.json            # Skill levels and history
├── sessions.json          # All session records
├── patterns.json          # Pattern vocabulary
├── quizzes.json           # Quiz history
├── curriculum.json        # Your personalized path
└── metrics.json           # Analytics and insights
```

**Why JSON?**
- Efficient for AI agents to read/write
- Structured queries and aggregations
- Historical tracking with timestamps
- No parsing errors from markdown
- Portable (no database server needed)

---

## Using With Other Projects

### Option 1: Link to Existing Project (Merge-Friendly)
```bash
./setup.sh link ~/path/to/your/project
```
- Works with projects that already have `.claude` folders
- Your existing commands/config preserved
- Learning commands added alongside them
- Progress tracked centrally

### Option 2: Create a Learning Sandbox (Best for Experimentation)
```bash
./setup.sh sandbox ~/path/to/your/project
```
- Creates a **safe copy** of your project
- Experiment freely, break things, learn
- Have AI implement same feature multiple ways
- Original project untouched

### Option 3: Copy (Standalone)
```bash
./setup.sh copy ~/path/to/your/project
```
- Full copy with independent progress tracking
- Project-specific learning history

### To Remove
```bash
./setup.sh unlink ~/path/to/your/project
```

See **[WORKFLOW.md](./WORKFLOW.md)** for detailed usage examples.

---

## 🧪 Learning Sandbox

The sandbox is perfect for:
- **Experimenting** without fear of breaking things
- **Having AI implement the same feature multiple ways** and comparing
- **Practicing refactoring** on real code
- **Writing specs** and seeing AI implement them (repeatedly)

```bash
# Create sandbox from any project
./setup.sh sandbox ~/Projects/my-app

# Work in sandbox
cd sandboxes/my-app-sandbox
claude

# Experiment, break things, learn!
# Original project is completely safe
```

---

## Folder Structure

```
Learning System Framework/
├── README.md                    # This file
├── WORKFLOW.md                  # Detailed usage guide
├── setup.sh                     # Setup & sandbox script
│
├── sandboxes/                   # Your learning sandboxes (created by setup.sh)
│   └── [project]-sandbox/       # Safe copies of projects
│
└── .claude/
    ├── CODE_MASTERY_LEARNING_SYSTEM.md  # Full documentation
    ├── LEARNING_ROADMAP.md              # Comprehensive curriculum (4 horizons)
    ├── ADAPTIVE_ROADMAP.md              # AI-personalized learning path
    │
    ├── commands/
    │   ├── start-learning.md            # Command reference
    │   └── Learning-modes/              # All learning commands
    │       ├── foundation/
    │       ├── analysis/
    │       ├── practice/
    │       └── utility/
    │
    ├── learning-data/                   # Structured JSON data (AI-optimized)
    │   ├── SCHEMA.md                    # Schema documentation
    │   ├── AI_INTERFACE.md              # AI agent instructions
    │   ├── learner-profile.json         # Profile, tags, preferences
    │   ├── skills.json                  # Skill levels and history
    │   ├── sessions.json                # Session records
    │   ├── patterns.json                # Pattern vocabulary
    │   ├── quizzes.json                 # Quiz history
    │   ├── curriculum.json              # Personalized path
    │   └── metrics.json                 # Analytics
    │
    └── learning-state/                  # Human-readable views (legacy)
        ├── SKILLS.md
        ├── SESSION_LOG.md
        ├── PATTERNS_LEARNED.md
        └── QUIZ_HISTORY.md
```

---

## Your Learning Journey

### The Four Horizons

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           CODE MASTERY JOURNEY                                   │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│  HORIZON 1              HORIZON 2             HORIZON 3           HORIZON 4      │
│  📖 FLUENCY      →    🔍 ANALYSIS     →    ✍️ CREATION    →    🎯 MASTERY      │
│                                                                                  │
│  "I can read"         "I can judge"         "I can build"       "I can direct"  │
│                                                                                  │
│  /examine             /pattern              /write              /spec            │
│  /trace               /critique             /refactor           AI Direction     │
│  /translate           /compare              Architecture        Teaching         │
│                                                                                  │
│  Skills 1-2           Skills 2-3            Skills 3-4          Skills 4-5       │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Getting Started

```
1. /session assess     ← AI evaluates your skills
                         AI creates personalized curriculum in learning-data/curriculum.json

2. /progress           ← See your current horizon and next steps
                         Follow your personalized learning path

3. [Learning Command]  ← Work through curriculum
                         AI tracks progress in JSON data files and adapts as you grow
```

### Alternative Entry Points

- **Just want to browse?** Read `LEARNING_ROADMAP.md` for the full curriculum
- **Know your weakness?** Pick a specific horizon and dive in
- **Have a goal?** Tell AI during assessment for goal-specific path

---

## Goal

> "Write technical specifications so clear that AI agents implement them correctly on the first try."

---

*Created: January 2026*
