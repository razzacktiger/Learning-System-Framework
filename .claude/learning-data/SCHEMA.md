# Learning Data Schema

> Structured data layer for efficient AI agent interaction and analytics.

---

## Overview

This folder contains JSON files that store all learning progress data in a structured, queryable format. AI agents should read/write these files directly rather than parsing markdown.

**Benefits:**
- Efficient parsing (JSON vs regex on markdown)
- Type-safe data access
- Easy aggregation and statistics
- Historical tracking with timestamps
- Portable (no database server required)

---

## File Structure

```
learning-data/
├── SCHEMA.md           # This file - schema documentation
├── learner-profile.json      # Learner identity and preferences
├── skills.json               # Current and historical skill levels
├── sessions.json             # All session records
├── patterns.json             # Pattern vocabulary and mastery
├── quizzes.json              # Quiz history and performance
├── curriculum.json           # Personalized learning path
└── metrics.json              # Computed analytics and trends
```

---

## Schema Definitions

### `learner-profile.json`

```json
{
  "$schema": "learner-profile",
  "version": "1.0",
  "created_at": "ISO-8601 timestamp",
  "last_updated": "ISO-8601 timestamp",
  
  "identity": {
    "name": "string (optional)",
    "learning_goal": "string - what they want to achieve",
    "target_timeline": "string (optional) - e.g., '3 months'"
  },
  
  "background": {
    "primary_language": "string - e.g., 'Python'",
    "experience_years": "number",
    "familiar_frameworks": ["array of strings"],
    "education": "string (optional) - e.g., 'self-taught', 'CS degree'"
  },
  
  "tags": {
    "background": ["PYTHON_BACKGROUND", "JS_NOVICE", ...],
    "learning_style": ["HANDS_ON", "VISUAL_LEARNER", ...],
    "challenges": ["TUTORIAL_HELL", "OVERWHELMED", ...]
  },
  
  "preferences": {
    "session_length": "string - 'short' | 'medium' | 'long'",
    "pace": "string - 'slow' | 'moderate' | 'fast'",
    "focus_areas": ["array of skill names to prioritize"]
  }
}
```

### `skills.json`

```json
{
  "$schema": "skills",
  "version": "1.0",
  "last_updated": "ISO-8601 timestamp",
  
  "current": {
    "code_reading_speed": {
      "level": 1-5,
      "confidence": 0-100,
      "last_assessed": "ISO-8601 timestamp",
      "evidence": "string - observation from assessment"
    },
    "js_ts_fluency": { ... },
    "pattern_recognition": { ... },
    "debugging_intuition": { ... },
    "refactoring_ability": { ... },
    "architectural_thinking": { ... },
    "spec_writing_precision": { ... }
  },
  
  "history": [
    {
      "timestamp": "ISO-8601",
      "skill": "string - skill name",
      "previous_level": 1-5,
      "new_level": 1-5,
      "trigger": "string - what caused the change",
      "session_id": "string - reference to session"
    }
  ],
  
  "computed": {
    "average_level": "number",
    "current_horizon": 1-4,
    "strongest_skill": "string",
    "weakest_skill": "string",
    "velocity": "number - skill points gained per week"
  }
}
```

### `sessions.json`

```json
{
  "$schema": "sessions",
  "version": "1.0",
  
  "statistics": {
    "total_sessions": "number",
    "total_duration_minutes": "number",
    "current_streak_days": "number",
    "longest_streak_days": "number",
    "last_session_date": "ISO-8601 date",
    "sessions_this_week": "number",
    "sessions_this_month": "number"
  },
  
  "sessions": [
    {
      "id": "string - unique identifier (e.g., 'session-2026-01-25-001')",
      "timestamp": "ISO-8601",
      "duration_minutes": "number",
      "type": "string - 'assessment' | 'learning' | 'practice' | 'review'",
      "command_used": "string - e.g., '/examine'",
      "topic": "string",
      "horizon": 1-4,
      
      "content": {
        "covered": ["array of topics covered"],
        "insights": ["array of key learnings"],
        "patterns_encountered": ["array of pattern names"],
        "mistakes": ["array of learning opportunities"]
      },
      
      "skill_changes": [
        {
          "skill": "string",
          "before": 1-5,
          "after": 1-5
        }
      ],
      
      "curriculum_step": {
        "step_id": "string (if following curriculum)",
        "status": "string - 'started' | 'completed' | 'skipped'"
      },
      
      "next_recommendation": "string"
    }
  ]
}
```

### `patterns.json`

```json
{
  "$schema": "patterns",
  "version": "1.0",
  "last_updated": "ISO-8601 timestamp",
  
  "summary": {
    "total_tracked": "number",
    "confident": "number",
    "familiar": "number",
    "encountered": "number",
    "not_seen": "number"
  },
  
  "patterns": {
    "module_pattern": {
      "category": "foundational",
      "status": "confident | familiar | encountered | not_seen",
      "date_first_seen": "ISO-8601 or null",
      "date_confident": "ISO-8601 or null",
      "key_insight": "string or null",
      "recognition_cue": "string or null",
      "times_practiced": "number",
      "last_practiced": "ISO-8601 or null",
      "related_sessions": ["array of session IDs"]
    },
    "factory_pattern": { ... },
    "singleton_pattern": { ... },
    "observer_pattern": { ... },
    "adapter_pattern": { ... },
    "decorator_pattern": { ... },
    "facade_pattern": { ... },
    "composite_pattern": { ... },
    "strategy_pattern": { ... },
    "command_pattern": { ... },
    "state_pattern": { ... },
    "iterator_pattern": { ... },
    "middleware_pattern": { ... },
    "higher_order_functions": { ... },
    "react_hooks_pattern": { ... },
    "dependency_injection": { ... }
  },
  
  "learning_log": [
    {
      "timestamp": "ISO-8601",
      "pattern": "string",
      "event": "string - 'first_seen' | 'practiced' | 'mastered'",
      "session_id": "string",
      "notes": "string"
    }
  ]
}
```

### `quizzes.json`

```json
{
  "$schema": "quizzes",
  "version": "1.0",
  "last_updated": "ISO-8601 timestamp",
  
  "statistics": {
    "total_quizzes": "number",
    "average_score": "number (0-100)",
    "best_topic": "string",
    "worst_topic": "string",
    "improvement_trend": "number (-100 to 100)"
  },
  
  "by_topic": {
    "patterns": {
      "attempts": "number",
      "average_score": "number",
      "last_attempt": "ISO-8601",
      "trend": "improving | stable | declining"
    },
    "code_reading": { ... },
    "debugging": { ... },
    "architecture": { ... },
    "js_ts_syntax": { ... }
  },
  
  "quizzes": [
    {
      "id": "string",
      "timestamp": "ISO-8601",
      "topic": "string",
      "questions_count": "number",
      "correct_count": "number",
      "score_percent": "number",
      "duration_seconds": "number",
      "session_id": "string",
      
      "questions": [
        {
          "question": "string",
          "correct": "boolean",
          "time_seconds": "number"
        }
      ],
      
      "weak_areas_identified": ["array of strings"],
      "follow_up_recommendation": "string"
    }
  ],
  
  "spaced_repetition": {
    "due_for_review": ["array of topics needing review"],
    "next_review_dates": {
      "topic_name": "ISO-8601 date"
    }
  }
}
```

### `curriculum.json`

```json
{
  "$schema": "curriculum",
  "version": "1.0",
  "created_at": "ISO-8601 timestamp",
  "last_updated": "ISO-8601 timestamp",
  
  "status": "not_started | in_progress | completed",
  "current_horizon": 1-4,
  "pathway": "string - 'balanced' | 'speed_reader' | 'pattern_master' | etc.",
  
  "focus": {
    "immediate": {
      "skill": "string",
      "command": "string",
      "exercise": "string",
      "goal": "string"
    },
    "short_term": {
      "skill": "string",
      "project": "string",
      "milestone": "string"
    },
    "medium_term": {
      "skill": "string",
      "challenge": "string",
      "horizon_target": 1-4
    }
  },
  
  "steps": [
    {
      "id": "string - e.g., 'step-001'",
      "order": "number",
      "title": "string",
      "description": "string",
      "why": "string - connection to gap/goal",
      "how": "string - command + context",
      "success_criteria": "string",
      "status": "pending | in_progress | completed | skipped",
      "started_at": "ISO-8601 or null",
      "completed_at": "ISO-8601 or null",
      "related_sessions": ["array of session IDs"],
      "notes": "string"
    }
  ],
  
  "adaptations": [
    {
      "timestamp": "ISO-8601",
      "type": "string - 'added_step' | 'removed_step' | 'reordered' | 'accelerated' | 'slowed'",
      "reason": "string",
      "details": "object with change specifics"
    }
  ],
  
  "milestones": [
    {
      "name": "string",
      "horizon": 1-4,
      "criteria": "string",
      "achieved": "boolean",
      "achieved_at": "ISO-8601 or null"
    }
  ]
}
```

### `metrics.json`

```json
{
  "$schema": "metrics",
  "version": "1.0",
  "last_computed": "ISO-8601 timestamp",
  
  "engagement": {
    "sessions_per_week_avg": "number",
    "session_duration_avg_minutes": "number",
    "days_since_last_session": "number",
    "completion_rate": "number (0-100) - curriculum steps completed",
    "consistency_score": "number (0-100)"
  },
  
  "progress": {
    "days_since_start": "number",
    "horizon_progress": {
      "started_at": 1-4,
      "current": 1-4,
      "horizons_completed": "number"
    },
    "skill_velocity": {
      "weekly_average": "number - skill points per week",
      "trend": "accelerating | stable | slowing"
    },
    "patterns_velocity": {
      "weekly_average": "number - patterns per week",
      "trend": "accelerating | stable | slowing"
    }
  },
  
  "predictions": {
    "estimated_horizon_2_date": "ISO-8601 date or null",
    "estimated_horizon_3_date": "ISO-8601 date or null",
    "estimated_horizon_4_date": "ISO-8601 date or null",
    "confidence": "number (0-100)"
  },
  
  "insights": [
    {
      "type": "strength | weakness | trend | recommendation",
      "message": "string",
      "data_points": ["references to supporting data"],
      "generated_at": "ISO-8601"
    }
  ],
  
  "weekly_snapshots": [
    {
      "week_start": "ISO-8601 date",
      "sessions_count": "number",
      "total_duration_minutes": "number",
      "skills_snapshot": { "skill_name": "level", ... },
      "patterns_count": "number",
      "quiz_average": "number"
    }
  ]
}
```

---

## AI Agent Protocol

### Reading Data

```
ALWAYS read JSON files for data operations:
1. Parse JSON (handles structure automatically)
2. Access fields directly (no regex needed)
3. Query arrays for historical data
4. Compute aggregations from structured data
```

### Writing Data

```
When updating data:
1. Read current file
2. Parse JSON
3. Update specific fields
4. Preserve all other data
5. Update timestamps (last_updated)
6. Write back complete JSON
7. Optionally regenerate markdown summary
```

### Computing Metrics

```
After any session:
1. Update sessions.json with new entry
2. Update skills.json if levels changed
3. Update patterns.json if patterns covered
4. Update curriculum.json step status
5. Recompute metrics.json aggregations
6. Check for milestone achievements
```

---

## Markdown Generation (Optional)

The markdown files in `learning-state/` can be auto-generated from JSON data for human readability. This is optional - AI agents should always use JSON.

```
Generate markdown when:
- User requests /progress (human-readable output)
- Periodic summary generation
- Export for sharing

Markdown is VIEW-ONLY:
- Never parse markdown for data
- Always read/write JSON
- Markdown is for human consumption
```

---

## Migration from Markdown

If existing markdown state files have data, import to JSON:

1. Parse existing SKILLS.md → skills.json
2. Parse existing SESSION_LOG.md → sessions.json
3. Parse existing PATTERNS_LEARNED.md → patterns.json
4. Parse existing QUIZ_HISTORY.md → quizzes.json

After migration, JSON becomes source of truth.

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-01-25 | Initial schema definition |

---

*This schema enables efficient AI agent interaction while maintaining portability for GitHub distribution.*
