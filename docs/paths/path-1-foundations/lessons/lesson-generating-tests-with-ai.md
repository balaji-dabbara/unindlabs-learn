---
contentType: lesson
lessonId: lesson-generating-tests-with-ai
pathId: path-1
moduleId: module-ai-assisted-development
title: Generating tests with AI
objectives:
  - 'Ask for tests of normal, edge and error cases'
  - Check each generated test asserts real behaviour
  - Delete or fix tests that are wrong or meaningless
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Generating tests with AI

Module: [AI-assisted development](../modules/module-ai-assisted-development.md)

_Where this fits: Your team workflow is in place. Now you bring the AI assistant into it, starting with drafting tests, while you stay in charge of what correct means._

AI assistants can suggest test cases quickly, including edge cases you might miss. You still decide which tests are correct and useful.

## Key concepts

- Ask for tests of normal, edge and error cases
- Check each generated test asserts real behaviour
- Delete or fix tests that are wrong or meaningless

## Diagram

**Generating tests with AI.** The assistant proposes tests; you run them and keep only the ones that check real, correct behaviour.

```mermaid
flowchart LR
  fn["Function to test"]
  ai{{"AI suggests tests"}}
  run["Run the tests"]
  review{"Correct and<br/>meaningful?"}
  keep[("Keep the test")]
  drop["Fix or delete it"]
  fn --> ai --> run --> review
  review -->|"yes"| keep
  review -->|"no"| drop
  class fn client
  class ai agent
  class run service
  class keep data
  class drop external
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

### Tests an assistant might suggest

Keep the ones that check real rules; fix any that encode a bug.

```csharp
[Fact]
public void Task_with_empty_title_is_invalid()
{
    var task = new TaskItem(Title: "", DueOn: DateOnly.FromDateTime(DateTime.Today));
    Assert.False(task.IsValid());
}
```

**Try it yourself:**

1. Create a test project: `dotnet new xunit -o TryTests`, then `cd TryTests`.
2. Add a `TaskItem` record with an `IsValid()` method (or reference your Task Tracker project), and paste the test into `UnitTest1.cs`.
3. Run `dotnet test` and check the test passes for the right reason.

## Try it

Ask an assistant for unit tests for one function, run them, and keep only the ones that are correct and useful.

## Common mistakes

- Tests that pass because they test nothing
- Accepting tests that encode a bug as expected behaviour

## Check your understanding

1. How can a test pass but prove nothing?
2. Who decides what the correct behaviour is?

## Learn more from official sources

- [Unit testing with dotnet test (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-with-dotnet-test)

## Explore further

**Asking AI for tests, and checking them**

| Ask for | Then check |
| --- | --- |
| Boundary cases (0, 39, 40, 100) | Each expected value against the rules yourself |
| Invalid input | The test fails if you break the code on purpose |
| One behaviour per test | Test names say what is being proved |

**Words to search for:** test generation, edge case, boundary value, test oracle, mutation testing, flaky test, AAA pattern (arrange, act, assert).

**Further reading:**

- [Writing tests with GitHub Copilot (GitHub Docs)](https://docs.github.com/en/copilot/tutorials/write-tests)
- [Boundary-value analysis (Wikipedia)](https://en.wikipedia.org/wiki/Boundary-value_analysis)
- [Mutation testing (Wikipedia)](https://en.wikipedia.org/wiki/Mutation_testing)

Next: the module lab, [Improve code with an AI assistant](../exercises/exercise-ai-assisted-development.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/generating-tests-with-ai>
