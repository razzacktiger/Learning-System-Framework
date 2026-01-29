# Pattern (Design Pattern Learning)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - Update after this command:**
- `.claude/learning-data/sessions.json` - Add session entry
- `.claude/learning-data/patterns.json` - Update pattern status, add to learning_log
- `.claude/learning-data/skills.json` - Update "pattern_recognition" if appropriate
- `.claude/learning-data/metrics.json` - Recompute after session

**AI Protocol:** See `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

## Mode: Pattern Recognition Training (Mode 4)

The learner wants to understand a design pattern. Patterns are the vocabulary of architecture—essential for reading and writing quality code.

## Input
$ARGUMENTS - Either:
- A pattern name to learn (e.g., "Factory", "Observer", "Singleton")
- Code to identify patterns within
- A problem to find the right pattern for

## Protocol

### Phase 1: Problem First (Motivation)
**Never start with the pattern definition.** Start with a problem:

1. Present a concrete problem that the pattern solves
2. Ask: "How would you approach this?"
3. Let them propose a solution
4. Show how their solution might struggle with [specific issue]
5. THEN introduce the pattern as a solution

### Phase 2: Pattern Anatomy

```
┌─────────────────────────────────────────────────────────────────┐
│ PATTERN: [Name]                                                 │
├─────────────────────────────────────────────────────────────────┤
│ Intent: [One sentence: what problem does it solve?]             │
├─────────────────────────────────────────────────────────────────┤
│ Structure:                                                      │
│   [ASCII diagram of components and relationships]               │
├─────────────────────────────────────────────────────────────────┤
│ Participants:                                                   │
│   - [Role 1]: [responsibility]                                  │
│   - [Role 2]: [responsibility]                                  │
├─────────────────────────────────────────────────────────────────┤
│ When to Use:                                                    │
│   ✅ [Good scenario 1]                                          │
│   ✅ [Good scenario 2]                                          │
├─────────────────────────────────────────────────────────────────┤
│ When NOT to Use:                                                │
│   ❌ [Anti-scenario 1]                                          │
│   ❌ [Over-engineering warning]                                 │
├─────────────────────────────────────────────────────────────────┤
│ Python Equivalent: [How this looks in Python]                   │
└─────────────────────────────────────────────────────────────────┘
```

### Phase 3: Real Code Example

Show the pattern in real-world JS/TS code with comments explaining each part.

Ask:
1. "Which part is the [role from pattern]?"
2. "What would change if we added a new [variant]?"
3. "Where have you seen something like this before?"

### Phase 4: Recognition Practice

Show 3-5 code snippets and ask: "Which of these uses [pattern]?"

### Phase 5: Application Challenge

Give a problem that calls for this pattern and have them implement it.

## Essential Patterns to Cover (In Order)

**Foundational:** Module, Factory, Singleton, Observer/Pub-Sub
**Structural:** Adapter, Decorator, Facade, Composite
**Behavioral:** Strategy, Command, State, Iterator
**Modern/JS-Specific:** Middleware, Higher-Order Functions, Hooks

## Output Format

End with:
```
🧩 Pattern Summary:
- Pattern: [name]
- Core insight: [one sentence]
- Recognition cue: [how to spot it in code]
- Add to vocabulary: [related patterns to learn next]
```

**After session, UPDATE pattern in `.claude/learning-data/patterns.json` (see AI_INTERFACE.md for protocol).**
