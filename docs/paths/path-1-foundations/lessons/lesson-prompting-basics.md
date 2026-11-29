---
contentType: lesson
lessonId: lesson-prompting-basics
pathId: path-1
moduleId: module-learning-with-ai
title: Prompting basics
objectives:
  - 'Give context: who you are, the language and what you already know'
  - 'State the task, the format you want and any limits'
  - 'Iterate: refine the prompt based on the answer'
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Prompting basics

Module: [Learning with AI](../modules/module-learning-with-ai.md)

_Where this fits: Using AI well starts with asking well. This lesson shows how context, a clear task and an example turn vague answers into useful ones._

A prompt is what you ask an AI model. Clear prompts with context and examples get far better answers than one-line questions.

## Key concepts

- Give context: who you are, the language and what you already know
- State the task, the format you want and any limits
- Iterate: refine the prompt based on the answer

## Diagram

**Improving a prompt.** Each round adds context, a clear task and an example, and the answers get more useful.

```mermaid
flowchart LR
  p1["Explain loops"]
  p2["+ context<br/>I am a C# beginner"]
  p3["+ task and format<br/>three short examples"]
  p4["+ example<br/>like my marks program"]
  answer{{"Useful answer"}}
  p1 --> p2 --> p3 --> p4 --> answer
  class p1 external
  class p2,p3,p4 client
  class answer agent
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

## In the real world

_Real products are simplified here to show the idea._

### A weak and a strong prompt

The second prompt gives context, a task and a format, so the answer fits what you need.

```
Weak:   explain loops

Strong: I am learning C# and know variables and if statements.
        Explain for and while loops with one short example each,
        using a list of student marks. Keep it under 150 words.
```

## Try it

Ask an AI to explain loops three times: a one-line prompt, then with context, then with an example. Compare the three answers.

## Common mistakes

- Vague prompts such as ‘explain coding’
- Giving up after one poor answer instead of refining

## Check your understanding

1. What three things make a prompt clearer?
2. Why iterate on a prompt?

## Learn more from official sources

- [Prompt engineering techniques (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/prompt-engineering)

## Explore further

**From a weak prompt to a strong one**

| Part | Weak | Strong |
| --- | --- | --- |
| Goal | “Fix my code” | “This C# loop should stop at 10 but never ends” |
| Context | No code | The function, the input and the full error message |
| Constraints | None | “Use only a `for` loop; I am a beginner” |
| Output | Whatever comes back | “Explain the cause, then show the fix” |

**Words to search for:** prompt engineering, system prompt, few-shot examples, context, constraints, iterating on a prompt, temperature.

**Further reading:**

- [Prompt engineering overview (Anthropic)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)
- [Prompt engineering for GitHub Copilot Chat (GitHub Docs)](https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-engineering)
- [Prompt engineering guide (OpenAI)](https://developers.openai.com/api/docs/guides/prompt-engineering)

Next: the module lab, [Learn a concept with AI, then prove it](../exercises/exercise-learning-with-ai.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/prompting-basics>
