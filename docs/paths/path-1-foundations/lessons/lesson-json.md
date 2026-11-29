---
contentType: lesson
lessonId: lesson-json
pathId: path-1
moduleId: module-introduction-to-apis
title: JSON
objectives:
  - 'Objects, arrays, strings, numbers, booleans and null'
  - Converting C# objects to and from JSON with `System.Text.Json`
  - Validating incoming JSON instead of trusting it
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: JSON

Module: [Introduction to APIs](../modules/module-introduction-to-apis.md)

_Where this fits: Requests and responses carry data in their bodies, usually as JSON. This lesson shows what JSON looks like and how C# reads and writes it, ready for your Task Tracker API project._

JSON is the most common format for sending data between APIs and apps. It is plain text that both people and programs can read.

## Key concepts

- Objects, arrays, strings, numbers, booleans and null
- Converting C# objects to and from JSON with `System.Text.Json`
- Validating incoming JSON instead of trusting it

## Diagram

**The shape of a JSON document.** JSON is made of objects with named fields, arrays of values, and simple values such as text, numbers and true or false.

```mermaid
flowchart TB
  obj["Object { }"]
  title["title: Revise SQL<br/>string"]
  done["done: false<br/>boolean"]
  priority["priority: 2<br/>number"]
  tags["tags: [ ]<br/>array"]
  t1["exam"]
  t2["week 3"]
  obj --> title
  obj --> done
  obj --> priority
  obj --> tags
  tags --> t1
  tags --> t2
  class obj service
  class title,done,priority data
  class tags queue
  class t1,t2 client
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

### Turning objects into JSON in C#

`System.Text.Json` converts between C# objects and JSON.

```csharp
using System.Text.Json;

var task = new TaskItem("Revise SQL", false);
string json = JsonSerializer.Serialize(task);
// {"Title":"Revise SQL","Done":false}
TaskItem? back = JsonSerializer.Deserialize<TaskItem>(json);

// In a top-level program, types go after the statements.
record TaskItem(string Title, bool Done);
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Write a C# record for a task, convert a list of tasks to JSON, save it, read it back and print it.

## Common mistakes

- Assuming incoming JSON has every field
- Mixing naming styles, such as `dueDate` and `DueDate`

## Check your understanding

1. What types can JSON hold?
2. What should your program do with invalid JSON?

## Learn more from official sources

- [Working with JSON (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON)

## Explore further

**Reading and writing JSON in each language**

| Language | Text to object | Object to text |
| --- | --- | --- |
| C# | `JsonSerializer.Deserialize<T>(text)` | `JsonSerializer.Serialize(obj)` |
| Java | `mapper.readValue(text, T.class)` (Jackson) | `mapper.writeValueAsString(obj)` |
| Python | `json.loads(text)` | `json.dumps(obj)` |
| JavaScript | `JSON.parse(text)` | `JSON.stringify(obj)` |

**Words to search for:** JSON object, array, serialisation, deserialisation, JSON Schema, camelCase property names, YAML.

**Further reading:**

- [Introducing JSON (json.org)](https://www.json.org/json-en.html)
- [JSON serialisation in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/overview)
- [json: JSON encoder and decoder (Python)](https://docs.python.org/3/library/json.html)
- [JSON Schema: getting started](https://json-schema.org/learn/getting-started-step-by-step)

Next: the module lab, [Inspect a real API](../exercises/exercise-introduction-to-apis.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/json>
