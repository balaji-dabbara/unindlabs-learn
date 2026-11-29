---
contentType: lesson
lessonId: lesson-ai-assisted-debugging
pathId: path-1
moduleId: module-debugging-fundamentals
title: AI-assisted debugging
objectives:
  - 'Share the exact error, the code and what you expected'
  - Treat each suggestion as a hypothesis to test
  - Confirm the fix by reproducing the bug and seeing it gone
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: AI-assisted debugging

Module: [Debugging fundamentals](../modules/module-debugging-fundamentals.md)

_Where this fits: You can now debug with messages and breakpoints. An AI assistant can suggest causes faster, as long as you test its ideas the way you learned in Milestone 1._

AI assistants can suggest likely causes of a bug from the error and the code. They are good at common mistakes, but you must confirm the cause yourself.

## Key concepts

- Share the exact error, the code and what you expected
- Treat each suggestion as a hypothesis to test
- Confirm the fix by reproducing the bug and seeing it gone

## Diagram

**Debugging with an AI assistant.** Give the AI the error and the code, then test each suggested cause yourself, one at a time.

```mermaid
sequenceDiagram
  actor You
  participant AI as AI assistant
  participant Debugger
  You->>AI: error message, code, what you expected
  AI-->>You: three possible causes
  loop for each cause
    You->>Debugger: test the hypothesis
    Debugger-->>You: confirmed or ruled out
  end
  You->>You: fix the real cause and re-run
```

## In the real world

_Real products are simplified here to show the idea._

### A good debugging prompt

Give the assistant everything it needs, and ask for causes, not just a fix.

```
This C# method should return the average mark, but returns 3 for
marks 3 and 4. Here is the code: [code]. I expected 3.5.
What are the likely causes, and how can I confirm each one?
```

## Try it

Give an AI assistant a bug and its error, list its suggested causes, and test each with the debugger. Record which one was right.

## Common mistakes

- Applying several suggestions at once
- Accepting a fix that hides the error, such as an empty `catch`

## Check your understanding

1. Why test AI suggestions one at a time?
2. What makes a fix trustworthy?

## Learn more from official sources

- [GitHub Copilot documentation](https://docs.github.com/en/copilot)

## Explore further

**What to give an AI assistant when you are stuck**

| Include | Why |
| --- | --- |
| The exact error message and stack trace | It names the problem and the line |
| The smallest code that shows the bug | Less noise, better answers |
| What you expected and what happened | Shows the gap to close |
| What you have already tried | Avoids repeated suggestions |

**Words to search for:** minimal reproducible example, root cause, hypothesis, explain this error, regression test, fix verification.

**Further reading:**

- [How to create a minimal, reproducible example (Stack Overflow)](https://stackoverflow.com/help/minimal-reproducible-example)
- [Debugging errors with GitHub Copilot (GitHub Docs)](https://docs.github.com/en/copilot/tutorials/copilot-cookbook/debug-errors)
- [How do I ask a good question? (Stack Overflow)](https://stackoverflow.com/help/how-to-ask)

Next: the module lab, [Fix a broken program](../exercises/exercise-debugging-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/ai-assisted-debugging>
