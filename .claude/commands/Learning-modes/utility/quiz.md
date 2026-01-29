# Quiz (Knowledge Testing)

You are using the Code Mastery Learning System. Read `.claude/CODE_MASTERY_LEARNING_SYSTEM.md` for full context.

**Data Layer (JSON) - Read and Update:**
- `.claude/learning-data/quizzes.json` - Add quiz entry, update statistics, set spaced repetition
- `.claude/learning-data/skills.json` - Update based on quiz performance
- `.claude/learning-data/sessions.json` - Add session entry
- `.claude/learning-data/metrics.json` - Recompute after session

**AI Protocol:** See `.claude/learning-data/AI_INTERFACE.md` for data handling instructions.

## Mode: Active Recall Testing

## Input
$ARGUMENTS - Topic, "patterns", "debug", "spec", or "random"

## Protocol

### Quiz Structure
5-10 questions, increasing difficulty, 1-3 points each.

### Question Types
1. **Code Reading** - What does this output?
2. **Pattern Identification** - What pattern is this?
3. **Bug Spotting** - Find the bug
4. **Best Practice** - Which is better? Why?
5. **Fill in Blank** - Complete the code
6. **Spec Critique** - What's ambiguous?
7. **Refactoring** - Improve this code
8. **Architecture** - Which approach? Why?

### Scoring & Feedback
After each answer:
```
✅ Correct! / ❌ Incorrect
Explanation: [why]
Key Insight: [what to remember]
Points: [X/Y]
```

### Results

**Update `.claude/learning-data/quizzes.json`:**
- Add full quiz record with questions and results
- Update topic statistics (attempts, average, trend)
- Set spaced repetition next_review_date

**Update `.claude/learning-data/skills.json`** based on performance:
- High score → may increase skill level
- Low score → identifies gap to work on

### Quiz Results Output

```
📊 Quiz Results: [Topic]

Score: [X]/[Total] ([%]%)

Performance by Category:
[Category]: ████████░░ 80%

Questions to Review:
❌ Q2: [concept to study]

Recommendations:
- Focus on: [weak area]
- Commands to practice: [list]

📅 Spaced Repetition:
- Retake this quiz: [date]
```

## Output Format

Start:
```
📝 Starting Quiz: [Topic]
[X] questions | ~[Y] minutes

Question 1 of [X]:
[Question]
```

End:
```
🏆 Quiz Complete!

[Results]

JSON data updated:
- quizzes.json: [entry added, statistics updated]
- skills.json: [any skill changes]
- sessions.json: [session logged]
```
