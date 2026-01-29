# Translate (JS/TS ↔ Python Bridge)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - Update after this command:**
- `.claude/learning-data/sessions.json` - Add session entry
- `.claude/learning-data/skills.json` - Update "js_ts_fluency" if appropriate
- `.claude/learning-data/metrics.json` - Recompute after session

**AI Protocol:** See `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

## Mode: Language Bridge

The learner knows Python and is learning JavaScript/TypeScript. Bridge their existing knowledge to accelerate comprehension.

## Input
$ARGUMENTS - Either:
- JS/TS code to translate to Python mental model
- A JS/TS concept to explain via Python
- Python code to show the JS/TS equivalent

## Protocol

### Phase 1: Identify the Concept
1. What JS/TS concept is central here?
2. Ask: "Have you seen anything like this in Python?"

### Phase 2: Side-by-Side Translation

Show equivalent code in both languages:

```javascript
// JavaScript
const users = data
  .filter(user => user.active)
  .map(user => user.name)
  .slice(0, 10);
```

```python
# Python equivalent
users = [user.name for user in data if user.active][:10]
```

**Key differences:**
- JS chains methods, Python uses comprehensions
- JS `filter` then `map`, Python combines in one comprehension
- Both `slice` similarly

### Phase 3: Concept Mapping Table

For the specific code/concept, build a mapping:

| JavaScript/TypeScript | Python | Gotcha |
|----------------------|--------|--------|
| `const x = ...` | `x = ...` | `const` doesn't make objects immutable |
| `let x` | `x = ...` | `let` is block-scoped, Python is function-scoped |
| `x => x * 2` | `lambda x: x * 2` | JS arrows can have bodies `=> { ... }` |
| `async/await` | `async/await` | Nearly identical! |
| `obj?.prop` | `getattr(obj, 'prop', None)` | JS is more ergonomic here |
| `{...obj, new: val}` | `{**obj, 'new': val}` | Same concept, different syntax |

### Phase 4: The "Why" Behind Differences
Explain philosophical differences:
- JS: prototype-based OOP, Python: class-based
- JS: event loop is core, Python: added later
- JS: everything is an expression, Python: statements matter
- JS: `null` AND `undefined`, Python: just `None`

### Phase 5: Practice Both Ways
1. Show JS, ask them to write Python equivalent
2. Show Python, ask them to write JS equivalent
3. Discuss which language handles the case more elegantly

## Output Format

Always show side-by-side comparisons. Highlight:
- ✅ What transfers directly
- ⚠️ What looks similar but behaves differently
- ❌ What has no direct equivalent

End with:
```
🌉 Translation Summary:
- Direct equivalents: [list concepts that map 1:1]
- Tricky differences: [list gotchas]
- Practice: [suggest code to translate]
```

**After session, update JSON data files (see AI_INTERFACE.md for protocol).**
