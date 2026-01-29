# Skill Levels Tracker

> ⚠️ **VIEW ONLY** - This file is for human readability only.
> 
> **AI Agents:** Do NOT read or write this file. Use `learning-data/skills.json` instead.
> 
> This markdown view can be regenerated from JSON data on request.

---

## Current Skill Levels

*Data source: `learning-data/skills.json`*

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ SKILL                    │ LEVEL │ LAST UPDATED │ NOTES                      │
├──────────────────────────┼───────┼──────────────┼────────────────────────────┤
│ Code Reading Speed       │  -    │      -       │ Not yet assessed           │
│ JS/TS Fluency            │  -    │      -       │ Not yet assessed           │
│ Pattern Recognition      │  -    │      -       │ Not yet assessed           │
│ Debugging Intuition      │  -    │      -       │ Not yet assessed           │
│ Refactoring Ability      │  -    │      -       │ Not yet assessed           │
│ Architectural Thinking   │  -    │      -       │ Not yet assessed           │
│ Spec Writing Precision   │  -    │      -       │ Not yet assessed           │
└──────────────────────────┴───────┴──────────────┴────────────────────────────┘
```

## Level Definitions

| Level | Meaning | Indicators |
|-------|---------|------------|
| 1 | Needs significant guidance | Can't proceed without help |
| 2 | Can do with hints | Needs prompts and suggestions |
| 3 | Can do independently (slowly) | Gets there but takes time |
| 4 | Quick and reliable | Fast and consistent |
| 5 | Can teach others | Deep understanding, can explain |

---

## What's Tracked in JSON

The `learning-data/skills.json` file stores:

- Current level for each skill (1-5)
- Confidence percentage per skill
- Last assessment timestamp
- Evidence/observations from assessment
- Full history of skill changes with timestamps
- Computed metrics (average, horizon, velocity)

---

*Run `/session assess` to populate skill data.*
