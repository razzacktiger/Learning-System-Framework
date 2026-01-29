# Spec (Technical Specification Writing)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - Update after this command:**
- `.claude/learning-data/sessions.json` - Add session entry
- `.claude/learning-data/skills.json` - Update "spec_writing_precision"
- `.claude/learning-data/curriculum.json` - Update step status if following curriculum
- `.claude/learning-data/metrics.json` - Recompute after session

**AI Protocol:** See `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

## Mode: Spec Writing Training (Mode 5)

This is the END GOAL skill. Write specs so clear that AI agents implement them correctly first try.

## Input
$ARGUMENTS - Feature to spec, spec to review, or "practice"

## Protocol

### Phase 1: Understand the Skill

**Effective Spec = Precision + Completeness - Ambiguity**

Common failures: Vague goal, missing constraints, implicit assumptions, no error cases, no examples.

### Phase 2: Spec Framework

```markdown
# [Feature Name] Specification

## 1. Context
- System, existing state, dependencies, constraints

## 2. Objective
- Goal (ONE sentence), success criteria, out of scope

## 3. Requirements
- Functional: The system shall...
- Non-functional: Performance, security, accessibility

## 4. Interface Contract
- Inputs (type, required, validation, default)
- Outputs (type, description)
- Errors (code, condition, response)

## 5. Examples
- Happy path, edge cases, error scenarios

## 6. Implementation Notes (Optional)
- Suggested approach, patterns, libraries, pitfalls
```

### Phase 3: Exercises
1. Fill-in-the-blanks specs
2. Spot the ambiguity
3. Write from scratch

### Phase 4: Review Checklist
- Can I understand the goal in < 30 seconds?
- All inputs/outputs fully specified?
- Error cases handled?
- Concrete examples?
- "Out of scope" defined?
- Any ambiguous words?

### Phase 5: The Ultimate Test
Take their spec, implement it literally as an AI would, show gaps between intent and result.

## Output Format

```
📝 Spec Writing Session

Feature: [what]

Your Spec:
[Their spec]

Review Results:
✅ Strong points
⚠️ Ambiguities found
❌ Missing sections

AI Implementation Test:
[What went wrong when interpreted literally]

Refined Spec:
[Improved version]

🎯 Spec Writing Progress:
- Precision: [rating]
- Completeness: [rating]
- Ambiguity avoidance: [rating]
```

**After session, update JSON data files (see AI_INTERFACE.md for protocol).**
