# AI Interface for Learning Data

> Instructions for AI agents on how to interact with the learning data layer.

---

## Quick Reference

**Always use JSON files for data operations.** Markdown files are for human display only.

```
READ:   learning-data/*.json
WRITE:  learning-data/*.json
DISPLAY: Generate markdown output for user (don't write to files)
```

---

## New Infrastructure (v2.0)

The learning system now includes enhanced tooling for reliable state management:

| Feature | Location | Purpose |
|---------|----------|---------|
| **JSON Schemas** | `learning-data/schemas/` | Validation for all data files |
| **Command Schemas** | `commands/schemas/` | Declare state_reads/state_writes via `x-workflow` |
| **State Manager** | `core/lib/state-manager.ts` | Typed functions for reading/writing state |
| **CLI Tool** | `core/lib/state-cli.ts` | Command-line access to state operations |

### Key Benefits

1. **Schema Validation** - All data writes are validated against JSON schemas before persisting
2. **Explicit Dependencies** - Command schemas declare exactly which files they read/write via `x-workflow`
3. **Type Safety** - State manager provides TypeScript types for all operations
4. **Quick Access** - CLI tool enables rapid queries and updates without writing code

### Recommended Workflow

```
1. Check command schema for state_reads/state_writes
2. Use state-manager functions (not direct JSON manipulation)
3. Validation happens automatically on writes
```

---

## Data Files Location

```
.claude/learning-data/
├── learner-profile.json   # Who the learner is, preferences, tags
├── skills.json            # Skill levels and history
├── sessions.json          # All session records
├── patterns.json          # Pattern vocabulary and mastery
├── quizzes.json           # Quiz history and spaced repetition
├── curriculum.json        # Personalized learning path
├── metrics.json           # Computed analytics
│
├── schemas/               # JSON Schema definitions (v2.0)
│   ├── learner-profile.schema.json
│   ├── skills.schema.json
│   ├── sessions.schema.json
│   ├── patterns.schema.json
│   ├── quizzes.schema.json
│   ├── curriculum.schema.json
│   └── metrics.schema.json
│
├── core/lib/              # State management tooling (v2.0)
│   ├── state-manager.ts   # Typed read/write functions
│   └── state-cli.ts       # CLI tool for quick operations
│
└── commands/schemas/      # Command schemas with x-workflow (v2.0)
    ├── assess.schema.json
    ├── examine.schema.json
    ├── pattern.schema.json
    ├── quiz.schema.json
    ├── session.schema.json
    └── ... (12 total)
```

---

## Standard Operations

### 1. Starting Any Session

```typescript
// Using state-manager (recommended)
import * as sm from './core/lib/state-manager';

async function startSession() {
    const profile = await sm.getLearnerProfile();
    const skills = await sm.getSkills();
    const curriculum = await sm.getCurriculum();
    
    // Check if assessment needed
    if (profile._meta.status === "not_assessed") {
        return "recommend_assessment";
    }
    
    // Get current curriculum step
    const currentStep = await sm.getCurrentCurriculumStep();
    
    return {
        horizon: await sm.getCurrentHorizon(),
        skill_levels: skills.current,
        current_step: currentStep,
        recommendations: await sm.generateRecommendations()
    };
}
```

<details>
<summary>Legacy approach (direct JSON - not recommended)</summary>

```python
# Pseudocode for session start (legacy)
def start_session():
    profile = read_json("learner-profile.json")
    skills = read_json("skills.json")
    curriculum = read_json("curriculum.json")
    
    # Check if assessment needed
    if profile["_meta"]["status"] == "not_assessed":
        return "recommend_assessment"
    
    # Get current curriculum step
    current_step = find_current_step(curriculum["steps"])
    
    return {
        "horizon": skills["computed"]["current_horizon"],
        "skill_levels": skills["current"],
        "current_step": current_step,
        "recommendations": generate_recommendations()
    }
```

</details>

### 2. After Assessment (/session assess)

Update these files:
1. `learner-profile.json` - tags, preferences, background
2. `skills.json` - initial skill levels
3. `curriculum.json` - generate personalized steps
4. `sessions.json` - log assessment session
5. `metrics.json` - initialize tracking

```json
// Example: Update skills.json after assessment
{
  "current": {
    "code_reading_speed": {
      "level": 2,
      "confidence": 70,
      "last_assessed": "2026-01-25T10:30:00Z",
      "evidence": "Took 2 minutes to grasp 50-line function purpose"
    }
    // ... other skills
  },
  "computed": {
    "average_level": 2.1,
    "current_horizon": 1,
    "strongest_skill": "code_reading_speed",
    "weakest_skill": "spec_writing_precision"
  }
}
```

### 3. After Any Learning Session

```typescript
// Using state-manager (recommended)
import * as sm from './core/lib/state-manager';

async function endSession(sessionData: SessionData) {
    // 1. Add session (auto-generates ID, updates streak)
    await sm.addSession({
        duration_minutes: sessionData.duration,
        type: sessionData.type,
        command_used: sessionData.command,
        topic: sessionData.topic,
        // ... other fields
    });
    
    // 2. Update skills if changed
    if (sessionData.skillChanges) {
        for (const change of sessionData.skillChanges) {
            await sm.updateSkill(change.skill, { level: change.newLevel });
        }
    }
    
    // 3. Update patterns if learned
    if (sessionData.patterns) {
        for (const pattern of sessionData.patterns) {
            await sm.updatePattern(pattern.id, pattern.updates);
        }
    }
    
    // 4. Update curriculum progress
    if (sessionData.curriculumStep) {
        await sm.updateCurriculumStep(sessionData.curriculumStep.id, {
            status: 'completed'
        });
    }
    
    // 5. Recompute metrics (handles all aggregations)
    await sm.recomputeMetrics();
}
```

<details>
<summary>Legacy approach (direct JSON - not recommended)</summary>

```python
def end_session(session_data):
    # 1. Add session to sessions.json
    sessions = read_json("sessions.json")
    sessions["sessions"].append({
        "id": generate_session_id(),
        "timestamp": now_iso(),
        "duration_minutes": session_data["duration"],
        "type": session_data["type"],
        "command_used": session_data["command"],
        "topic": session_data["topic"],
        # ... full session object
    })
    sessions["statistics"]["total_sessions"] += 1
    update_streak(sessions["statistics"])
    write_json("sessions.json", sessions)
    
    # 2. Update skills if changed
    if session_data["skill_changes"]:
        update_skills(session_data["skill_changes"])
    
    # 3. Update patterns if learned
    if session_data["patterns"]:
        update_patterns(session_data["patterns"])
    
    # 4. Update curriculum progress
    if session_data["curriculum_step"]:
        update_curriculum_step(session_data["curriculum_step"])
    
    # 5. Recompute metrics
    recompute_metrics()
```

</details>

### 4. Generating Progress Report

```python
def generate_progress_report():
    skills = read_json("skills.json")
    sessions = read_json("sessions.json")
    patterns = read_json("patterns.json")
    quizzes = read_json("quizzes.json")
    curriculum = read_json("curriculum.json")
    metrics = read_json("metrics.json")
    
    # Generate human-readable markdown (don't save, just display)
    report = f"""
## Progress Report - {today()}

### Current Position
- Horizon: {skills["computed"]["current_horizon"]}
- Average Skill Level: {skills["computed"]["average_level"]}

### Skills
{format_skills_table(skills["current"])}

### Patterns: {patterns["summary"]["confident"]} confident, {patterns["summary"]["familiar"]} familiar

### Sessions: {sessions["statistics"]["total_sessions"]} total, {sessions["statistics"]["current_streak_days"]} day streak

### Curriculum: Step {current_step_number(curriculum)} of {len(curriculum["steps"])}
"""
    return report
```

---

## File-Specific Operations

### learner-profile.json

**Read when:** Starting session, generating recommendations
**Write when:** Assessment, preference changes

```json
// Updating tags after assessment
{
  "tags": {
    "background": ["PYTHON_BACKGROUND", "JS_NOVICE"],
    "learning_style": ["HANDS_ON", "PROJECT_MOTIVATED"],
    "challenges": ["TUTORIAL_HELL", "PATTERN_BLIND"]
  }
}
```

### skills.json

**Read when:** Every session start, progress reports
**Write when:** After assessment, after skill improvement detected

```json
// Adding to history when skill changes
{
  "history": [
    {
      "timestamp": "2026-01-25T14:30:00Z",
      "skill": "code_reading_speed",
      "previous_level": 2,
      "new_level": 3,
      "trigger": "Completed 5 /examine sessions successfully",
      "session_id": "session-2026-01-25-003"
    }
  ]
}
```

### sessions.json

**Read when:** Progress reports, streak calculation, metrics
**Write when:** After every learning session

```json
// Session entry structure
{
  "id": "session-2026-01-25-001",
  "timestamp": "2026-01-25T10:30:00Z",
  "duration_minutes": 45,
  "type": "learning",
  "command_used": "/examine",
  "topic": "React component architecture",
  "horizon": 2,
  "content": {
    "covered": ["Component composition", "Props drilling", "Context usage"],
    "insights": ["Context is for cross-cutting concerns, not all state"],
    "patterns_encountered": ["observer_pattern", "composite_pattern"],
    "mistakes": ["Initially confused Context with global state"]
  },
  "skill_changes": [
    {"skill": "pattern_recognition", "before": 2, "after": 2}
  ],
  "curriculum_step": {
    "step_id": "step-003",
    "status": "completed"
  },
  "next_recommendation": "Practice /pattern observer to solidify understanding"
}
```

### patterns.json

**Read when:** Pattern commands, progress reports
**Write when:** After /pattern sessions, when mastery changes

```json
// Updating a pattern status
{
  "observer_pattern": {
    "status": "familiar",  // was "encountered"
    "date_first_seen": "2026-01-20T09:00:00Z",
    "key_insight": "Decouples event producers from consumers",
    "recognition_cue": "Look for subscribe/publish or addEventListener patterns",
    "times_practiced": 3,
    "last_practiced": "2026-01-25T10:30:00Z",
    "related_sessions": ["session-2026-01-20-001", "session-2026-01-25-001"]
  }
}
```

### curriculum.json

**Read when:** Session start, progress reports
**Write when:** After assessment (generate), after step completion (update status)

```json
// Adding a step
{
  "steps": [
    {
      "id": "step-001",
      "order": 1,
      "title": "Code Reading Foundations",
      "description": "Build rapid code comprehension",
      "why": "Weakest skill, foundation for all other learning",
      "how": "/examine on 3 different small codebases",
      "success_criteria": "Can summarize 50-line function in <1 minute",
      "status": "completed",
      "started_at": "2026-01-20T09:00:00Z",
      "completed_at": "2026-01-25T10:30:00Z",
      "related_sessions": ["session-2026-01-20-001", "session-2026-01-22-001"],
      "notes": "Took longer than expected, but showed good progress"
    }
  ]
}
```

### metrics.json

**Read when:** Progress reports, predictions
**Write when:** After every session (recompute)

```json
// Recompute after session
{
  "engagement": {
    "sessions_per_week_avg": 4.2,
    "session_duration_avg_minutes": 38,
    "days_since_last_session": 0,
    "completion_rate": 60,
    "consistency_score": 75
  },
  "progress": {
    "days_since_start": 5,
    "skill_velocity": {
      "weekly_average": 0.8,
      "trend": "accelerating"
    }
  },
  "weekly_snapshots": [
    {
      "week_start": "2026-01-20",
      "sessions_count": 5,
      "total_duration_minutes": 190,
      "skills_snapshot": {
        "code_reading_speed": 2,
        "js_ts_fluency": 2,
        "pattern_recognition": 2
      },
      "patterns_count": 2,
      "quiz_average": 70
    }
  ]
}
```

---

## Using the State Manager

The state manager (`core/lib/state-manager.ts`) provides typed access to all learning data with automatic validation.

### Import

```typescript
import * as sm from './core/lib/state-manager';
```

### Read Operations

```typescript
// Get full data
const profile = await sm.getLearnerProfile();
const skills = await sm.getSkills();
const sessions = await sm.getSessions();
const patterns = await sm.getPatterns();
const quizzes = await sm.getQuizzes();
const curriculum = await sm.getCurriculum();
const metrics = await sm.getMetrics();

// Filtered/computed reads
const recentSessions = await sm.getSessions({ limit: 5 });
const currentHorizon = await sm.getCurrentHorizon();
const currentStep = await sm.getCurrentCurriculumStep();
const dueQuizzes = await sm.getDueQuizzes();
const skillByName = await sm.getSkill('code_reading_speed');
```

### Write Operations

```typescript
// Update specific items
await sm.updateSkill('code_reading_speed', { 
    level: 3, 
    confidence: 85,
    evidence: 'Completed 5 examine sessions successfully'
});

await sm.updatePattern('observer_pattern', {
    status: 'familiar',
    times_practiced: 4
});

await sm.updateCurriculumStep('step-003', {
    status: 'completed',
    completed_at: new Date().toISOString()
});

// Add new entries
await sm.addSession({
    type: 'learning',
    command_used: '/examine',
    topic: 'React hooks',
    duration_minutes: 30
});

await sm.addQuizResult({
    pattern_id: 'observer_pattern',
    score: 90,
    questions_count: 5
});
```

### Computed/Utility Operations

```typescript
// Recompute all metrics (call after any data changes)
await sm.recomputeMetrics();

// Check milestones
const milestones = await sm.checkMilestones();

// Generate recommendations
const recs = await sm.generateRecommendations();

// Validate all data files
const validation = await sm.validateAll();
```

---

## Using the CLI

The CLI tool (`core/lib/state-cli.ts`) provides command-line access for quick operations.

### Quick Queries

```bash
# Get current state
node state-cli.js status                    # Overview of learner state
node state-cli.js get-profile               # Learner profile
node state-cli.js get-skills                # All skills with levels
node state-cli.js get-skill code_reading_speed  # Specific skill
node state-cli.js get-sessions --limit 5    # Recent sessions
node state-cli.js get-horizon               # Current horizon level
node state-cli.js get-current-step          # Current curriculum step
```

### Updates

```bash
# Update skill
node state-cli.js update-skill code_reading_speed --level 3 --confidence 85

# Update pattern
node state-cli.js update-pattern observer_pattern --status familiar

# Complete curriculum step
node state-cli.js complete-step step-003

# Add session (interactive or with flags)
node state-cli.js add-session --type learning --command examine --duration 30
```

### Utilities

```bash
# Validate all data against schemas
node state-cli.js validate-all

# Recompute metrics
node state-cli.js recompute-metrics

# Check milestones
node state-cli.js check-milestones

# Export data (for backup)
node state-cli.js export --format json --output backup.json
```

---

## Command Schemas (x-workflow)

Each command has a JSON Schema at `commands/schemas/<command>.schema.json` that includes an `x-workflow` extension declaring state dependencies.

### Example: assess.schema.json

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Assess Command",
  "x-workflow": {
    "state_reads": [
      "learner-profile.json",
      "skills.json"
    ],
    "state_writes": [
      "learner-profile.json",
      "skills.json",
      "curriculum.json",
      "sessions.json",
      "metrics.json"
    ]
  },
  "type": "object",
  "properties": {
    // ... command parameters
  }
}
```

### Why This Matters

Before executing any command, AI agents should:

1. **Read the command schema** at `commands/schemas/<command>.schema.json`
2. **Check `x-workflow.state_reads`** to know which files to load
3. **Check `x-workflow.state_writes`** to know which files will be modified
4. **Use state-manager functions** that correspond to those files

### Available Command Schemas

| Command | Schema File | Key State Operations |
|---------|-------------|---------------------|
| `/session assess` | `assess.schema.json` | Writes: profile, skills, curriculum |
| `/session start` | `session-start.schema.json` | Reads: profile, skills, curriculum |
| `/session end` | `session-end.schema.json` | Writes: sessions, skills, metrics |
| `/examine` | `examine.schema.json` | Writes: sessions, skills, patterns |
| `/pattern` | `pattern.schema.json` | Writes: patterns, sessions |
| `/quiz` | `quiz.schema.json` | Writes: quizzes, sessions, metrics |
| `/progress` | `progress.schema.json` | Reads: all files |
| `/horizon` | `horizon.schema.json` | Reads: skills; Writes: curriculum |
| `/adapt` | `adapt.schema.json` | Writes: curriculum |
| `/milestone` | `milestone.schema.json` | Reads: curriculum, skills |
| `/recommend` | `recommend.schema.json` | Reads: all files |
| `/export` | `export.schema.json` | Reads: all files |

---

## Adaptation Protocol

When to adjust curriculum (read curriculum.json, update):

### Learner Struggling
```json
{
  "adaptations": [
    {
      "timestamp": "2026-01-25T11:00:00Z",
      "type": "added_step",
      "reason": "Learner failed same pattern recognition 3x",
      "details": {
        "added_step_id": "step-002a",
        "position": "before step-003",
        "content": "Foundational pattern practice"
      }
    }
  ]
}
```

### Learner Accelerating
```json
{
  "adaptations": [
    {
      "timestamp": "2026-01-25T11:00:00Z",
      "type": "accelerated",
      "reason": "Completed 3 steps ahead of expected pace",
      "details": {
        "skipped_steps": ["step-004", "step-005"],
        "reason": "Skills already at target level"
      }
    }
  ]
}
```

---

## Utility Functions (Conceptual)

```python
def generate_session_id():
    """Generate unique session ID"""
    return f"session-{date.today()}-{session_count_today + 1:03d}"

def update_streak(stats):
    """Update session streak based on dates"""
    last_date = parse_date(stats["last_session_date"])
    if (today() - last_date).days == 1:
        stats["current_streak_days"] += 1
    elif (today() - last_date).days > 1:
        stats["current_streak_days"] = 1
    stats["longest_streak_days"] = max(
        stats["longest_streak_days"], 
        stats["current_streak_days"]
    )
    stats["last_session_date"] = today().isoformat()

def compute_horizon(skills):
    """Determine current horizon from skill levels"""
    avg = statistics.mean([s["level"] for s in skills.values() if s["level"]])
    if avg < 2: return 1
    elif avg < 3: return 2
    elif avg < 4: return 3
    else: return 4

def check_milestones(curriculum, skills, patterns):
    """Check and update milestone achievements"""
    for milestone in curriculum["milestones"]:
        if not milestone["achieved"]:
            if evaluate_criteria(milestone["criteria"], skills, patterns):
                milestone["achieved"] = True
                milestone["achieved_at"] = now_iso()
```

---

## Integration with Markdown (Optional)

The old `learning-state/*.md` files can be kept as human-readable views:

```python
def sync_markdown_views():
    """Generate markdown from JSON (optional, for humans)"""
    skills = read_json("skills.json")
    
    markdown = f"""# Skill Levels Tracker
    
Last updated: {skills["last_updated"]}

## Current Skill Levels

{generate_skills_table(skills["current"])}

## Skill History

{generate_history_list(skills["history"])}
"""
    write_file("learning-state/SKILLS.md", markdown)
```

**Important:** Never read from markdown for data. Always use JSON.

---

## Error Handling

```python
def safe_read_json(filepath):
    """Read JSON with fallback"""
    try:
        return json.load(open(filepath))
    except FileNotFoundError:
        return get_default_schema(filepath)
    except json.JSONDecodeError:
        # File corrupted, backup and reset
        backup_file(filepath)
        return get_default_schema(filepath)

def safe_write_json(filepath, data):
    """Write JSON atomically"""
    temp_path = filepath + ".tmp"
    with open(temp_path, 'w') as f:
        json.dump(data, f, indent=2)
    os.rename(temp_path, filepath)  # Atomic on most systems
```

---

## Checklist for AI Agents

### Before any learning command:
- [ ] **Check command schema** at `commands/schemas/<command>.schema.json`
- [ ] Review `x-workflow.state_reads` to know which files to load
- [ ] Review `x-workflow.state_writes` to know which files will be modified
- [ ] **Use state-manager functions** for typed access (not direct JSON manipulation)
- [ ] Verify learner profile status (assessed vs not_assessed)

### During command execution:
- [ ] Access data via state-manager typed functions
- [ ] Schema validation happens automatically on writes
- [ ] Log any errors for debugging

### After any learning command:
- [ ] Call `sm.addSession()` with session entry
- [ ] Call `sm.updateSkill()` if levels changed
- [ ] Call `sm.updatePattern()` if patterns covered
- [ ] Call `sm.updateCurriculumStep()` if step completed
- [ ] Call `sm.recomputeMetrics()` to update aggregations
- [ ] Call `sm.checkMilestones()` for achievement updates

### For progress display:
- [ ] Generate markdown dynamically from JSON
- [ ] Display to user (don't save markdown)
- [ ] Include actionable recommendations from `sm.generateRecommendations()`

### Quick Reference: State Manager vs Direct JSON

| Task | State Manager (✓) | Direct JSON (✗) |
|------|-------------------|-----------------|
| Read skills | `sm.getSkills()` | `read_json("skills.json")` |
| Update skill | `sm.updateSkill(id, data)` | Manual parse, modify, write |
| Add session | `sm.addSession(data)` | Manual ID generation, append |
| Validate | Automatic on write | Manual schema check |
| Recompute | `sm.recomputeMetrics()` | Manual calculation |

---

*This interface ensures consistent data handling across all AI agents working with the learning system. Use state-manager functions for all operations to benefit from automatic validation and type safety.*
