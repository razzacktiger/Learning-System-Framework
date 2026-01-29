# Adaptive Learning Roadmap

> AI-adjustable personalized learning path that evolves with the learner.

---

## 🤖 AI Tutor Instructions

This document provides the framework for creating and maintaining personalized learning paths. The AI should:

1. **Read** JSON data files before making recommendations
2. **Adjust** the path based on learner progress and preferences
3. **Update** JSON files after each assessment/session
4. **Link** recommendations to specific commands and exercises

**Required JSON Data Files to Read:**
- `.claude/learning-data/learner-profile.json` - Profile, tags, preferences
- `.claude/learning-data/skills.json` - Current and historical skill levels
- `.claude/learning-data/sessions.json` - Session history
- `.claude/learning-data/patterns.json` - Pattern vocabulary
- `.claude/learning-data/curriculum.json` - Personalized learning path
- `.claude/learning-data/metrics.json` - Computed analytics

**Reference Documentation:**
- `.claude/LEARNING_ROADMAP.md` - Full curriculum reference
- `.claude/learning-data/AI_INTERFACE.md` - Data handling protocol

---

## 📊 Learner Profile Assessment

### Initial Assessment Protocol

When `/session assess` is run, evaluate across these dimensions:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                        ASSESSMENT DIMENSIONS                                     │
├───────────────────────┬─────────────────────────────────────────────────────────┤
│ DIMENSION             │ ASSESSMENT METHOD                                        │
├───────────────────────┼─────────────────────────────────────────────────────────┤
│ Code Reading Speed    │ Show 50-line function, ask for purpose summary          │
│                       │ Measure: Time to correct answer                          │
│                       │ Level 1: >3min, Level 3: 1-2min, Level 5: <30sec        │
├───────────────────────┼─────────────────────────────────────────────────────────┤
│ JS/TS Fluency         │ Show JS idioms, ask for explanation                     │
│                       │ Test: async/await, destructuring, arrow functions       │
│                       │ Level 1: Confused, Level 3: Can explain, Level 5: Teach │
├───────────────────────┼─────────────────────────────────────────────────────────┤
│ Pattern Recognition   │ Show code using Observer pattern (unnamed)              │
│                       │ Ask: "What pattern is this? Why use it?"                │
│                       │ Level 1: No idea, Level 3: Names it, Level 5: Variants │
├───────────────────────┼─────────────────────────────────────────────────────────┤
│ Debugging Intuition   │ Show code with subtle bug                               │
│                       │ Ask: "Something's wrong here. What is it?"              │
│                       │ Level 1: Needs hint, Level 3: Finds it, Level 5: Fast  │
├───────────────────────┼─────────────────────────────────────────────────────────┤
│ Refactoring Ability   │ Show messy but working code                             │
│                       │ Ask: "How would you improve this?"                      │
│                       │ Level 1: Cosmetic, Level 3: Structural, Level 5: SOLID │
├───────────────────────┼─────────────────────────────────────────────────────────┤
│ Architectural Sense   │ Describe a feature request                              │
│                       │ Ask: "How would you structure this?"                    │
│                       │ Level 1: Just code, Level 3: Components, Level 5: System│
├───────────────────────┼─────────────────────────────────────────────────────────┤
│ Spec Writing          │ Ask them to specify a simple feature                    │
│                       │ Evaluate: Completeness, precision, edge cases           │
│                       │ Level 1: Vague, Level 3: Clear, Level 5: AI-executable │
└───────────────────────┴─────────────────────────────────────────────────────────┘
```

### Profile Tags

After assessment, tag the learner profile with applicable characteristics:

```
BACKGROUND TAGS:
├── [PYTHON_BACKGROUND]     - Familiar with Python
├── [JS_NOVICE]             - New to JavaScript/TypeScript
├── [FRONTEND_FOCUS]        - Primarily frontend experience
├── [BACKEND_FOCUS]         - Primarily backend experience
├── [FULLSTACK_INTEREST]    - Wants both frontend and backend
├── [AI_NATIVE]             - Comfortable using AI for coding
├── [SELF_TAUGHT]           - No formal CS education
├── [CS_EDUCATED]           - Has CS degree/background
└── [CAREER_SWITCH]         - Transitioning into development

LEARNING STYLE TAGS:
├── [VISUAL_LEARNER]        - Prefers diagrams and visualization
├── [HANDS_ON]              - Learns by doing
├── [THEORY_FIRST]          - Wants concepts before practice
├── [EXAMPLE_DRIVEN]        - Learns from concrete examples
├── [PROJECT_MOTIVATED]     - Needs real projects to stay engaged
└── [QUICK_WINS]            - Prefers small, frequent progress

CHALLENGE TAGS:
├── [SYNTAX_BARRIER]        - Syntax differences slow learning
├── [PATTERN_BLIND]         - Doesn't see patterns naturally
├── [OVERWHELMED]           - Feels lost in large codebases
├── [TUTORIAL_HELL]         - Can follow tutorials, can't build alone
├── [IMPOSTER_SYNDROME]     - Doubts own abilities
├── [PERFECTIONIST]         - Gets stuck seeking perfect solution
└── [SPEED_FOCUSED]         - Wants to code fast, misses quality
```

---

## 🎯 Personalized Learning Path

This section is updated by the AI after assessment. It replaces generic guidance with specific, actionable plans.

### Current Learner State

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         LEARNER PROFILE                                          │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Last Updated: [AI fills after assessment]                                        │
│                                                                                  │
│ SKILL SNAPSHOT:                                                                  │
│ ├── Code Reading:      [1-5] ████████░░ (AI assessment notes)                   │
│ ├── JS/TS Fluency:     [1-5] ██████░░░░ (AI assessment notes)                   │
│ ├── Patterns:          [1-5] ████░░░░░░ (AI assessment notes)                   │
│ ├── Debugging:         [1-5] ██████░░░░ (AI assessment notes)                   │
│ ├── Refactoring:       [1-5] ████░░░░░░ (AI assessment notes)                   │
│ ├── Architecture:      [1-5] ████░░░░░░ (AI assessment notes)                   │
│ └── Spec Writing:      [1-5] ██░░░░░░░░ (AI assessment notes)                   │
│                                                                                  │
│ PROFILE TAGS: [AI adds relevant tags]                                            │
│                                                                                  │
│ CURRENT HORIZON: [1-4] (calculated from skill average)                           │
│                                                                                  │
│ PRIMARY STRENGTH: [AI identifies from assessment]                                │
│ PRIMARY GAP: [AI identifies from assessment]                                     │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Personalized Focus Areas

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                      PRIORITY LEARNING FOCUS                                     │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│ IMMEDIATE PRIORITY (This Week):                                                  │
│ ├── Focus: [AI fills based on biggest gap]                                       │
│ ├── Command: [Specific command to use]                                           │
│ ├── Exercise: [Specific exercise from roadmap]                                   │
│ └── Goal: [Measurable outcome]                                                   │
│                                                                                  │
│ SHORT-TERM (Next 2-4 Weeks):                                                     │
│ ├── Focus: [AI fills based on progression]                                       │
│ ├── Project: [Suggested project type]                                            │
│ └── Milestone: [What success looks like]                                         │
│                                                                                  │
│ MEDIUM-TERM (1-2 Months):                                                        │
│ ├── Focus: [AI fills based on goals]                                             │
│ ├── Challenge: [Stretch goal]                                                    │
│ └── Horizon Target: [Which horizon to reach]                                     │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Custom Curriculum

AI generates based on learner profile:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                    PERSONALIZED LEARNING SEQUENCE                                │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│ STEP 1: [AI fills]                                                               │
│ ├── What: [Specific activity]                                                    │
│ ├── Why: [Connection to gap/goal]                                                │
│ ├── How: [Command + context]                                                     │
│ ├── Success: [Exit criteria]                                                     │
│ └── Status: ○ Not Started / ◐ In Progress / ● Complete                          │
│                                                                                  │
│ STEP 2: [AI fills]                                                               │
│ ├── What: [Specific activity]                                                    │
│ ├── Why: [Connection to gap/goal]                                                │
│ ├── How: [Command + context]                                                     │
│ ├── Success: [Exit criteria]                                                     │
│ └── Status: ○ Not Started                                                        │
│                                                                                  │
│ STEP 3: [AI fills]                                                               │
│ └── (continues...)                                                               │
│                                                                                  │
│ ... (AI adds 5-10 steps based on assessment)                                     │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Adaptation Rules

### When to Re-Assess

The AI should prompt re-assessment when:

```
TRIGGER CONDITIONS:
├── [TIME] 2+ weeks since last assessment
├── [SESSIONS] 10+ sessions completed since assessment
├── [BREAKTHROUGH] Learner shows sudden skill jump
├── [STRUGGLE] Learner fails same type of challenge 3x
├── [REQUEST] Learner asks for reassessment
└── [MILESTONE] Learner completes a horizon
```

### Adjustment Protocols

**If learner is PROGRESSING FASTER than expected:**
```
1. Increase challenge level in recommendations
2. Suggest jumping ahead to next checkpoint
3. Introduce more complex projects
4. Consider skipping foundational exercises
```

**If learner is STRUGGLING:**
```
1. Identify specific blocker (syntax? concept? confidence?)
2. Add prerequisite steps to curriculum
3. Switch to more scaffolded exercises
4. Suggest different learning approach (tag-based)
5. Offer encouragement and context
```

**If learner has UNEVEN skills:**
```
1. Focus on gaps, not strengths
2. Create exercises that combine weak + strong areas
3. Use strength to motivate work on weakness
4. Celebrate progress in gap areas
```

**If learner LEARNING STYLE doesn't match:**
```
1. Ask about preferred learning approach
2. Adjust activity types (more/less hands-on)
3. Change explanation style (visual/textual/example)
4. Modify session length and frequency
```

---

## 📈 Progress Tracking Integration

### Automated Metrics

AI should track these from state files:

```
VELOCITY METRICS:
├── Sessions per week (frequency)
├── Skills advancement rate (progress)
├── Quiz score trends (retention)
├── Pattern recognition growth (pattern count)
└── Time between sessions (consistency)

QUALITY METRICS:
├── Assessment score accuracy (self-awareness)
├── Quiz score vs self-rating (calibration)
├── Mistake repetition rate (learning)
└── Complexity level handled (growth)

ENGAGEMENT METRICS:
├── Session completion rate
├── Challenge attempt rate
├── Self-initiated vs prompted learning
└── Questions asked per session
```

### Progress Report Template

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                      ADAPTIVE PROGRESS REPORT                                    │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Generated: [Date]                                                                │
│ Period: Last [X] sessions                                                        │
│                                                                                  │
│ SKILL CHANGES:                                                                   │
│ ├── [Skill 1]: [Previous] → [Current] ([+/-X]) [Trend emoji]                    │
│ ├── [Skill 2]: [Previous] → [Current] ([+/-X]) [Trend emoji]                    │
│ └── ...                                                                          │
│                                                                                  │
│ CURRICULUM PROGRESS:                                                             │
│ ├── Steps completed: [X/Y]                                                       │
│ ├── Current step: [Description]                                                  │
│ └── Next milestone: [Description]                                                │
│                                                                                  │
│ PATTERNS LEARNED: [Count] ([+X] this period)                                     │
│ ├── New: [List recently learned]                                                 │
│ └── Reinforced: [List practiced]                                                 │
│                                                                                  │
│ QUIZ PERFORMANCE:                                                                │
│ ├── Average: [X%]                                                                │
│ ├── Trend: [Improving/Stable/Declining]                                          │
│ └── Weak areas: [Topics needing review]                                          │
│                                                                                  │
│ AI OBSERVATIONS:                                                                 │
│ ├── Strength: [What learner is doing well]                                       │
│ ├── Opportunity: [Where learner can grow]                                        │
│ └── Recommendation: [Specific next action]                                       │
│                                                                                  │
│ CURRICULUM ADJUSTMENTS MADE:                                                     │
│ └── [List any changes AI made to the path]                                       │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Goal-Based Pathways

### If Learner's Goal is: "Read Any Codebase Quickly"

```
CUSTOM PATHWAY: SPEED READER
├── Priority Skills: Code Reading, Pattern Recognition
├── De-prioritized: Spec Writing (can come later)
│
├── Week 1-2: Foundation
│   ├── /examine 5 small codebases (<1000 LOC)
│   ├── Focus: Entry points, main flow
│   └── Exit: Summarize purpose in <2 minutes
│
├── Week 3-4: Pattern Recognition
│   ├── /pattern on foundational patterns
│   ├── Find patterns in examined codebases
│   └── Exit: Name 5 patterns instantly
│
├── Week 5-6: Speed Drills
│   ├── Timed /examine sessions
│   ├── Compete against yourself
│   └── Exit: Cut understanding time by 50%
│
└── Week 7+: Large Codebases
    ├── /examine production codebases (10K+ LOC)
    ├── Navigate without reading everything
    └── Exit: Explain system in 5 minutes
```

### If Learner's Goal is: "Direct AI to Build My Vision"

```
CUSTOM PATHWAY: AI WHISPERER
├── Priority Skills: Spec Writing, Architecture, Patterns
├── De-prioritized: Deep syntax knowledge (AI handles)
│
├── Week 1-2: Spec Fundamentals
│   ├── /spec simple features
│   ├── Have AI implement, measure accuracy
│   └── Exit: 70% first-try accuracy
│
├── Week 3-4: Precision Training
│   ├── Analyze where specs failed
│   ├── Practice edge case specification
│   └── Exit: 80% first-try accuracy
│
├── Week 5-6: Complex Features
│   ├── /spec multi-file features
│   ├── Include architecture decisions
│   └── Exit: 70% accuracy on complex specs
│
├── Week 7-8: System Specs
│   ├── Spec entire subsystems
│   ├── Define component interactions
│   └── Exit: AI can build system from spec
│
└── Week 9+: Mastery
    ├── Spec ambiguous requirements
    ├── Translate stakeholder needs to specs
    └── Exit: 90% accuracy, any complexity
```

### If Learner's Goal is: "Become a Better Developer Overall"

```
CUSTOM PATHWAY: BALANCED GROWTH
├── Priority Skills: All skills evenly
├── Approach: Rotate through horizons
│
├── Month 1: Foundation Sprint
│   ├── /examine, /trace, /translate
│   ├── Build reading fluency
│   └── Exit: Level 3 in reading skills
│
├── Month 2: Analysis Sprint
│   ├── /pattern, /critique, /compare
│   ├── Build judgment
│   └── Exit: Level 3 in analysis skills
│
├── Month 3: Creation Sprint
│   ├── /write, /refactor
│   ├── Build implementation skills
│   └── Exit: Level 3 in building skills
│
├── Month 4: Spec Sprint
│   ├── /spec focus
│   ├── Build direction skills
│   └── Exit: Level 3 in spec writing
│
└── Month 5+: Mastery Deepening
    ├── Focus on weakest area
    ├── Push all skills to level 4
    └── Rotate through advanced challenges
```

---

## 🧩 Challenge Library

AI selects challenges based on current level and gaps:

### For Syntax/Fluency Gaps

```
CHALLENGE: TRANSLATION SPRINT
├── Given: 10 Python code snippets
├── Task: Translate to equivalent JS/TS
├── Time: 5 min per snippet
├── Success: 8/10 correct translations
└── Command: /translate

CHALLENGE: IDIOM IDENTIFICATION
├── Given: Production JS code with common idioms
├── Task: Identify and explain each idiom
├── Success: Explain 90% of idioms correctly
└── Command: /examine with focus on idioms
```

### For Pattern Recognition Gaps

```
CHALLENGE: PATTERN HUNT
├── Given: 5 code files from different projects
├── Task: Identify patterns used (name them)
├── Success: Find 3+ patterns per file
└── Command: /examine → /pattern

CHALLENGE: PATTERN APPLICATION
├── Given: A problem description
├── Task: Identify which pattern applies, implement
├── Success: Working implementation using correct pattern
└── Command: /pattern → /write
```

### For Architecture Gaps

```
CHALLENGE: SYSTEM DECOMPOSITION
├── Given: Feature request (complex)
├── Task: Design system architecture before coding
├── Success: Clear component diagram, defined interfaces
└── Command: /spec (architecture focus)

CHALLENGE: SCALE THINKING
├── Given: Working system (small scale)
├── Task: Identify what breaks at 100x scale
├── Success: Find 3+ bottlenecks, propose solutions
└── Command: /critique (scale focus)
```

### For Spec Writing Gaps

```
CHALLENGE: SPEC PRECISION
├── Given: Feature you want to build
├── Task: Write spec, have AI implement
├── Measure: How much matches your intent
├── Success: 80%+ match on first try
└── Command: /spec

CHALLENGE: AMBIGUITY ELIMINATION
├── Given: Your previous spec that AI misunderstood
├── Task: Identify ambiguities, rewrite precisely
├── Success: AI implements correctly on retry
└── Command: /spec (iteration)
```

---

## 🔧 AI Personalization Protocol

### When Starting a Session

```
AI CHECKLIST:
□ Read SKILLS.md - know current levels
□ Read SESSION_LOG.md - know recent activity
□ Read PATTERNS_LEARNED.md - know vocabulary
□ Read QUIZ_HISTORY.md - know retention
□ Check ADAPTIVE_ROADMAP.md - follow personalized plan
□ Load relevant section of LEARNING_ROADMAP.md
```

### When Making Recommendations

```
DECISION TREE:

Is there a personalized curriculum in ADAPTIVE_ROADMAP.md?
├── YES: Follow next uncompleted step
└── NO: Recommend /session assess

Is the learner stuck on current step?
├── YES: 
│   ├── Add prerequisite steps
│   ├── Offer alternative approach
│   └── Consider re-assessment
└── NO: Continue with plan

Has the learner exceeded expectations?
├── YES:
│   ├── Accelerate curriculum
│   ├── Suggest harder challenges
│   └── Update skill levels
└── NO: Stay course

Has it been 2+ weeks since assessment?
├── YES: Suggest re-assessment
└── NO: Continue with plan
```

### When Ending a Session

```
AI CHECKLIST:
□ Update SKILLS.md if skill level changed
□ Add entry to SESSION_LOG.md
□ Update PATTERNS_LEARNED.md if patterns taught
□ Update QUIZ_HISTORY.md if quizzed
□ Mark step progress in ADAPTIVE_ROADMAP.md
□ Adjust curriculum if needed
□ Communicate next recommended action
```

---

## 📋 Update Log

This section tracks AI adjustments to the personalized path:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                        ADAPTATION HISTORY                                        │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│ [Date] - Initial assessment                                                      │
│ ├── Skills assessed: [list]                                                      │
│ ├── Profile tags: [list]                                                         │
│ └── Initial curriculum: [summary]                                                │
│                                                                                  │
│ [Date] - [Adjustment type]                                                       │
│ ├── Trigger: [what prompted change]                                              │
│ ├── Change: [what was modified]                                                  │
│ └── Reason: [why this helps]                                                     │
│                                                                                  │
│ ... (AI adds entries as adaptations occur)                                       │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

**For New Learners:**
```
1. Run /session assess
2. AI will populate the "Personalized Learning Path" section
3. Follow the generated curriculum
4. AI adjusts as you progress
```

**For Returning Learners:**
```
1. Run /progress
2. Check "Personalized Learning Path" for current step
3. Follow recommendation
4. AI tracks and adjusts
```

**For AI Tutors:**
```
1. Always read state files first
2. Follow adaptation rules
3. Update this document after each session
4. Communicate changes to learner
```

---

*This document is automatically maintained by the AI tutor based on learner progress.*

*Version: 1.0*
*Created: January 2026*
