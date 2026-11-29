---
contentType: lesson
lessonId: lesson-dictionaries
pathId: path-1
moduleId: module-working-with-data
title: Dictionaries
objectives:
  - Adding and updating entries by key
  - Looking up safely with `TryGetValue`
  - Keys must be unique
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Dictionaries

Module: [Working with data](../modules/module-working-with-data.md)

_Where this fits: Lists keep items in order. Dictionaries let you find an item instantly by a key, such as a mark by a student’s name._

A dictionary stores pairs of keys and values, so you can look things up instantly by key, such as a mark by a student’s name.

## Key concepts

- Adding and updating entries by key
- Looking up safely with `TryGetValue`
- Keys must be unique

## Diagram

**Looking up by key.** A dictionary pairs each unique key with a value, so you can find a value straight away by its key.

```mermaid
flowchart LR
  lookup["marks[Asha]"]
  subgraph dict["Dictionary of string to int"]
    k1["Asha → 72"]
    k2["Ravi → 65"]
    k3["Meena → 88"]
  end
  missing["marks[Tom]<br/>use TryGetValue"]
  lookup --> k1
  missing -.->|"not found"| dict
  class lookup service
  class k1,k2,k3 data
  class missing external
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

### Looking up a PIN code

Apps look up values by a key, such as an area by its PIN code.

```csharp
var areas = new Dictionary<string, string>
{
    ["500081"] = "Madhapur",
    ["560034"] = "Koramangala"
};

if (areas.TryGetValue("500081", out string? area))
    Console.WriteLine(area);
else
    Console.WriteLine("Unknown PIN code");
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Store students and their marks in a dictionary, update one mark, and look up a name that might not exist.

## Common mistakes

- Reading a key that does not exist and crashing
- Adding a duplicate key

## Check your understanding

1. When is a dictionary better than a list?
2. What does `TryGetValue` do?

## Learn more from official sources

- [Dictionary<TKey,TValue> class (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.dictionary-2)

Next: the module lab, [Class marks register](../exercises/exercise-working-with-data.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/dictionaries>
