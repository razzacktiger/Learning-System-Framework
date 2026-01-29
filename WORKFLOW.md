# Learning System Workflow Guide

> How to use this learning system across multiple projects with safe experimentation

---

## Table of Contents
1. [Setup Options](#setup-options)
2. [The Learning Sandbox](#the-learning-sandbox)
3. [Concrete Workflow Examples](#concrete-workflow-examples)
4. [Daily Practice Routine](#daily-practice-routine)
5. [Best Practices](#best-practices)

---

## Setup Options

### Option 1: `link` - Add to Existing Project (Preserves Everything)

```bash
./setup.sh link ~/Projects/my-react-app
```

**What it does:**
- Adds learning commands to a project that may already have `.claude/`
- Creates symlinks, doesn't copy files
- Your existing CLAUDE.md, commands, etc. are preserved
- Learning commands appear alongside your project commands

**Result:**
```
my-react-app/
├── .claude/
│   ├── CLAUDE.md                      ← Your existing file (preserved)
│   ├── commands/
│   │   ├── your-command.md            ← Your existing commands (preserved)
│   │   ├── start-learning.md          ← NEW (symlink)
│   │   └── Learning-modes/            ← NEW (symlink to central)
│   │       ├── foundation/
│   │       ├── analysis/
│   │       └── ...
│   ├── learning-state/                ← NEW (symlink to central)
│   └── CODE_MASTERY_LEARNING_SYSTEM.md ← NEW (symlink)
└── [your project files]
```

**Best for:** Active projects where you want to learn while working

---

### Option 2: `sandbox` - Safe Experimentation Canvas

```bash
./setup.sh sandbox ~/Projects/my-react-app
```

**What it does:**
- Creates a COPY of your project in `sandboxes/` folder
- Removes git history (fresh slate)
- Adds learning system
- Original project completely untouched

**Result:**
```
Learning System Framework/
├── sandboxes/
│   └── my-react-app-sandbox/         ← Safe copy
│       ├── SANDBOX_INFO.md           ← Info about this sandbox
│       ├── .claude/                  ← Learning system included
│       └── [all your project files]  ← Copied, safe to modify
└── .claude/
    └── learning-state/               ← Progress still tracked centrally
```

**Best for:** 
- Learning without risk
- Having AI implement same feature multiple ways
- Breaking things to understand them
- Spec writing practice

---

### Option 3: `copy` - Standalone Installation

```bash
./setup.sh copy ~/Projects/my-mobile-app
```

**What it does:**
- Copies learning commands (not symlinks)
- Creates independent `learning-state/` in that project
- Progress tracked separately

**Best for:** Projects where you want isolated progress tracking

---

### Option 4: `unlink` - Remove Learning System

```bash
./setup.sh unlink ~/Projects/my-react-app
```

**What it does:**
- Removes only the learning system symlinks
- Preserves all your other `.claude/` content

---

## The Learning Sandbox

### Why Sandbox?

When learning, you want to:
- **Experiment freely** without breaking your real project
- **Have AI implement the same feature 5 different ways** and compare
- **Intentionally break things** to understand how they work
- **Write specs** and see AI implement them (then redo it better)

The sandbox gives you a **safe canvas** for all this.

### Sandbox Workflow

```bash
# 1. Create sandbox from your project
./setup.sh sandbox ~/Projects/my-api

# 2. Open sandbox in Claude Code
cd sandboxes/my-api-sandbox
claude

# 3. Now you can safely:
#    - Have AI rewrite entire files
#    - Try wild refactoring experiments
#    - Let AI make mistakes and learn from them
#    - Implement same feature many ways

# 4. When done experimenting, either:
#    - Apply learnings to real project manually
#    - Or recreate sandbox fresh for next experiment
./setup.sh sandbox ~/Projects/my-api  # Recreates from scratch
```

### What to Do in a Sandbox

**Experiment 1: Multiple Implementations**
```
You: /spec
"Implement user authentication"

AI: [Implements one way]

You: "Now implement it completely differently - use a different pattern"

AI: [Implements another way]

You: /compare
"Compare these two implementations"

AI: [Analyzes trade-offs]
```

**Experiment 2: Break and Learn**
```
You: /examine [auth middleware]

You: "Now remove the token validation and let's trace what happens"

AI: [Shows security vulnerability]

You: "Now add it back, but also add rate limiting"
```

**Experiment 3: Spec → Implement → Critique → Repeat**
```
You: /spec
"Write a spec for a caching layer"

AI: [Helps you write spec]

You: "Now implement it from only my spec"

AI: [Implements]

You: /critique
[AI reviews, finds issues]

You: "Let's improve the spec and try again"
[Repeat until spec produces perfect implementation]
```

---

## Concrete Workflow Examples

### Example 1: Learning from Your Quranalysis Project

```bash
# Option A: Link to work on real project
./setup.sh link "~/Vast Projects/Agentic-Systems/cluade-code/Quranalysis-Mobile"
cd "~/Vast Projects/Agentic-Systems/cluade-code/Quranalysis-Mobile"
claude

# Option B: Create sandbox for safe experimentation
./setup.sh sandbox "~/Vast Projects/Agentic-Systems/cluade-code/Quranalysis-Mobile"
cd sandboxes/Quranalysis-Mobile-sandbox
claude
```

Then:
```
You: /session assess

AI: [Assesses skills]
    "Recommendation: Start with /examine on React Native components"

You: /examine
"Let's examine the SessionConfirmation component"

AI: [Reads the file, asks YOU what you think first]
    "What do you think this component's main responsibility is?"

You: "It handles the confirmation flow for AI sessions"

AI: [Deeper analysis, teaches patterns used]
    [Updates learning-data/sessions.json]
```

### Example 2: Experimenting with a New Feature

```bash
# Create sandbox so experiments don't affect real project
./setup.sh sandbox ~/Projects/my-backend-api
cd sandboxes/my-backend-api-sandbox
claude
```

```
You: /spec
"I want to add WebSocket support for real-time notifications"

AI: [Guides through spec framework]
    "What events should trigger notifications?"
    "What's the message format?"
    [You write detailed spec together]

You: "Now implement it"

AI: [Implements from spec]

You: /critique
"Review this implementation"

AI: [Finds issues: "No reconnection handling", "Missing heartbeat"]

You: "Implement it again with those fixed"

AI: [Better implementation]

You: /compare
"Compare the two implementations"

AI: [Shows what improved]

# Now you understand the feature deeply!
# Apply learnings to real project when ready
```

### Example 3: Pattern Learning on Real Code

```bash
./setup.sh link ~/Projects/open-source-project-to-study
cd ~/Projects/open-source-project-to-study
claude
```

```
You: /examine src/core/EventEmitter.ts
"What patterns are used here?"

AI: [Identifies Observer pattern, explains it]

You: /pattern Observer
"Teach me this pattern deeply"

AI: [Problem → Solution → Recognition → Practice]
    [Updates learning-data/patterns.json]

You: /write
"Now I want to implement my own EventEmitter from scratch"

AI: [Guides you through implementation]
```

---

## Daily Practice Routine

### Quick Session (15 min)

```
1. /progress                         # Where am I?
2. /quiz [weak-area]                 # Test recall
3. /examine [code from current work] # Apply to real work
```

### Deep Session (45-60 min)

```
1. Create sandbox if experimenting
2. /session [topic]                  # Structured learning
3. /write or /refactor               # Hands-on practice
4. /progress                         # Track growth
```

### When Starting New Project

```
1. ./setup.sh sandbox [project]      # Safe exploration
2. /examine [main entry points]      # Understand structure
3. /pattern                          # Identify patterns used
4. /spec [first feature]             # Plan before coding
```

---

## Best Practices

### 1. Use Sandbox for Learning, Link for Working

```
Experimenting/Learning → sandbox
Actually building → link
```

### 2. Let Yourself Fail in Sandboxes

The whole point is to make mistakes safely. Have AI write bad code, then critique it together.

### 3. Progress Tracks Centrally

No matter which project or sandbox you use:
- Skills tracked in central `learning-data/*.json`
- Patterns learned accumulate
- Quiz history follows you

### 4. Reset Sandboxes Freely

```bash
# Made a mess? Fresh start:
./setup.sh sandbox ~/Projects/my-app
# Recreates clean copy
```

### 5. Compare Real vs Sandbox

After experimenting in sandbox, you might:
```
1. Learn the right approach
2. Write a proper spec
3. Apply to real project with confidence
```

---

## Command Quick Reference

```
┌─────────────────────────────────────────────────────────────────┐
│                     SETUP COMMANDS                               │
├─────────────────────────────────────────────────────────────────┤
│  ./setup.sh link <path>      Merge into existing project        │
│  ./setup.sh sandbox <path>   Create safe experimentation copy   │
│  ./setup.sh copy <path>      Standalone installation            │
│  ./setup.sh unlink <path>    Remove from project                │
├─────────────────────────────────────────────────────────────────┤
│                     LEARNING COMMANDS                            │
├─────────────────────────────────────────────────────────────────┤
│  /session assess    Start with skill assessment                  │
│  /examine [code]    Deep-read code                               │
│  /trace [fn]        Step through execution                       │
│  /translate [code]  JS/TS ↔ Python bridging                     │
│  /pattern [name]    Learn design patterns                        │
│  /critique [code]   Structured code review                       │
│  /compare [A vs B]  Analyze trade-offs                           │
│  /write [feature]   Guided implementation                        │
│  /refactor [code]   Improve existing code                        │
│  /spec [feature]    Write technical specs                        │
│  /debug [code]      Practice troubleshooting                     │
│  /quiz [topic]      Test your knowledge                          │
│  /progress          See skills & recommendations                 │
│  /progress roadmap  See full learning path                       │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🗺️ Learning Roadmaps

The system includes two roadmap documents that work together:

### `LEARNING_ROADMAP.md` - The Master Curriculum

A comprehensive, non-prescriptive guide covering:

- **Four Horizons** of skill development:
  - Horizon 1: Fluency (reading code, tracing execution)
  - Horizon 2: Analysis (patterns, code review, trade-offs)
  - Horizon 3: Creation (architecture, system design)
  - Horizon 4: Mastery (spec writing, AI direction)

- **Skill-Based Alternative Paths** for focused learning
- **Project Portfolio Suggestions** at each level
- **Modern Technology Context** for real-world relevance

### `ADAPTIVE_ROADMAP.md` - Your Personalized Path

AI-maintained document that evolves with you:

- **Learner Profile** with skill snapshot and tags
- **Personalized Curriculum** generated after assessment
- **Adaptation Rules** for AI to adjust your path
- **Progress Tracking** with automatic updates
- **Goal-Based Pathways** for different objectives

### How They Work Together

```
FIRST SESSION:
1. Run /session assess
2. AI assesses your skills
3. AI updates learning-data/skills.json with levels
4. AI generates personalized curriculum in learning-data/curriculum.json
5. AI recommends first step based on LEARNING_ROADMAP.md content

SUBSEQUENT SESSIONS:
1. Run /progress to see your position
2. Follow curriculum step from curriculum.json
3. AI tracks progress and adjusts curriculum
4. All progress stored in JSON data files

MANUAL EXPLORATION:
- Read LEARNING_ROADMAP.md to understand the full journey
- Browse horizons and paths that interest you
- Tell AI your goals to customize further
```

---

*Last updated: January 2026*
