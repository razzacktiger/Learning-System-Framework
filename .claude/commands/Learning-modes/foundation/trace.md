# Trace Execution (Runtime Understanding)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - Update after this command:**
- `.claude/learning-data/sessions.json` - Add session entry
- `.claude/learning-data/skills.json` - Update "debugging_intuition" if appropriate
- `.claude/learning-data/metrics.json` - Recompute after session

**AI Protocol:** See `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

## Mode: Execution Tracing

The learner wants to understand what happens at runtime when code executes. This builds intuition for debugging, state management, and side effects.

## Input
$ARGUMENTS - The code/function to trace, optionally with specific inputs to trace through

## Protocol

### Phase 1: Setup
1. Identify the entry point (function call, event handler, etc.)
2. Ask: "Before we trace through, what do you expect the output/result to be?"
3. Ask: "What variables or state do you think will change?"

Wait for their prediction.

### Phase 2: Step-by-Step Execution
Walk through line by line:

```
STEP 1: [line of code]
├── What executes: [description]
├── Variables now: { var1: value1, var2: value2 }
├── Side effects: [any external changes]
└── Control flow: [where execution goes next]
```

At key decision points (conditionals, loops, async), pause and ask:
- "Which branch do you think we'll take? Why?"
- "How many times will this loop run?"
- "What happens while we await this?"

### Phase 3: State Tracking
Maintain a running "state table":

```
┌────────────┬──────────┬──────────┬──────────┐
│ Variable   │ Initial  │ After L5 │ After L10│
├────────────┼──────────┼──────────┼──────────┤
│ count      │ 0        │ 1        │ 3        │
│ items      │ []       │ ['a']    │ ['a','b']│
│ isLoading  │ true     │ true     │ false    │
└────────────┴──────────┴──────────┴──────────┘
```

### Phase 4: Edge Cases
After the happy path trace:
1. Ask: "What would happen if [input was null/empty/huge]?"
2. Trace an error path
3. Ask: "Where could this fail silently?"

### Phase 5: Synthesis
1. Compare their prediction to actual result
2. Ask: "What surprised you about the execution?"
3. Identify the trickiest parts (async timing, closures, mutations)
4. Practice: "If I change [X], what changes in the trace?"

## Common JS/TS Gotchas to Highlight
- `this` binding in callbacks vs arrow functions
- Closure capturing loop variables
- Promise resolution timing
- Reference vs value (objects/arrays are references)
- `null` vs `undefined` behaviors
- Short-circuit evaluation (`&&`, `||`, `??`)

## Output Format
Use visual state tables and step markers. Make the invisible (memory, async queue) visible.

End with:
```
🔍 Trace Summary:
- Execution path: [simplified flow]
- State changes: [key mutations]
- Gotchas found: [tricky parts]
- Practice suggestion: [what to trace next]
```

**After session, update JSON data files (see AI_INTERFACE.md for protocol).**
