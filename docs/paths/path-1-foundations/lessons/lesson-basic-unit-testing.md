---
contentType: lesson
lessonId: lesson-basic-unit-testing
pathId: path-1
moduleId: module-testing-fundamentals
title: Basic unit testing
objectives:
  - 'Arrange, act, assert'
  - 'One behaviour per test, with a descriptive name'
  - Running tests with `dotnet test`
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Basic unit testing

Module: [Testing fundamentals](../modules/module-testing-fundamentals.md)

_Where this fits: Manual tests are quick to start but slow to repeat. Unit tests automate the important ones so they run every time the code changes._

Unit tests are small pieces of code that check one behaviour automatically. They let you change code with confidence.

## Key concepts

- Arrange, act, assert
- One behaviour per test, with a descriptive name
- Running tests with `dotnet test`

## Diagram

**Arrange, act, assert.** A unit test sets up what it needs, does one thing and checks the result, automatically, every time it runs.

```mermaid
flowchart LR
  arrange["Arrange<br/>create a task with<br/>an empty title"]
  act["Act<br/>call Validate()"]
  assert["Assert<br/>result is invalid"]
  runner(["dotnet test<br/>passed"])
  arrange --> act --> assert --> runner
  class arrange,act,assert service
  class runner user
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

### An xUnit test

Arrange, act, assert, run with `dotnet test`.

```csharp
public class DeliveryFeeTests
{
    [Theory]
    [InlineData(250, 0)]
    [InlineData(199, 0)]
    [InlineData(150, 30)]
    public void Fee_depends_on_basket(decimal basket, decimal expected)
    {
        Assert.Equal(expected, Pricing.DeliveryFee(basket));
    }
}
```

**Try it yourself:**

1. Create a test project: `dotnet new xunit -o TryTests`, then `cd TryTests`.
2. Add a `Pricing` class with `public static decimal DeliveryFee(decimal basket) => basket >= 199m ? 0m : 30m;` and paste the test class into `UnitTest1.cs`.
3. Run `dotnet test`: all three cases should pass. Change the rule to see them fail.

## Try it

Create an xUnit project and write three tests for your task rules, such as ‘a task with an empty title is rejected’.

## Common mistakes

- Tests that depend on each other
- Test names that do not say what is tested

## Check your understanding

1. What are the three steps of a unit test?
2. Why should each test check one behaviour?

## Learn more from official sources

- [Unit testing with dotnet test (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-with-dotnet-test)
- [xUnit.net](https://xunit.net/)

## Explore further

**Unit test frameworks by language**

| Language | Popular frameworks | Run with |
| --- | --- | --- |
| C# | xUnit, NUnit, MSTest | `dotnet test` |
| Java | JUnit | `mvn test` or `gradle test` |
| Python | pytest, unittest | `pytest` |
| JavaScript | Vitest, Jest, Node test runner | `npm test` |

**Words to search for:** unit test, assertion, test runner, test fixture, arrange, act, assert, code coverage, test double (mock, stub).

**Further reading:**

- [Unit testing C# with xUnit (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-csharp-with-xunit)
- [unittest: unit testing framework (Python)](https://docs.python.org/3/library/unittest.html)
- [JUnit user guide](https://docs.junit.org/)
- [Vitest: getting started](https://vitest.dev/guide/)

Next: the module lab, [Test the task tracker](../exercises/exercise-testing-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/basic-unit-testing>
