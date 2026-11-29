---
contentType: lesson
lessonId: lesson-variables
pathId: path-1
moduleId: module-programming-fundamentals
title: Variables
objectives:
  - Declaring a variable and giving it a first value
  - 'Updating a value, and constants that never change'
  - 'Naming variables after what they mean, in each language’s style'
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Variables

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

_Where this fits: You have seen how languages differ on the surface. Now start with the building block they all share: the variable, a named place to keep the values your plan works with._

A variable is a named place to store a value that a program can read and change. Every language has them; what differs is how you declare them and whether their type can change.

## Key concepts

- Declaring a variable and giving it a first value
- Updating a value, and constants that never change
- Naming variables after what they mean, in each language’s style

## Diagram

**Variables as labelled boxes.** A variable is a named place that holds a value. Assigning a new value replaces the old one.

```mermaid
flowchart LR
  name["name<br/>Asha"]
  age["age<br/>19"]
  marks["marks<br/>72"]
  update["marks = marks + 5"]
  newmarks["marks<br/>77"]
  marks --> update --> newmarks
  class name,age,marks data
  class update service
  class newmarks data
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

## Across languages

Store a name and a mark, update the mark and print a summary, with a constant for the pass mark.

### C#

```csharp
const int PassMark = 40;
string name = "Asha";
int marks = 72;
marks = marks + 5;
Console.WriteLine($"{name} scored {marks} (pass mark {PassMark})");
```

### Java

```java
public class Main {
    public static void main(String[] args) {
        final int PASS_MARK = 40;
        String name = "Asha";
        int marks = 72;
        marks = marks + 5;
        System.out.println(name + " scored " + marks + " (pass mark " + PASS_MARK + ")");
    }
}
```

### Python

```python
PASS_MARK = 40  # a constant by convention only
name = "Asha"
marks = 72
marks = marks + 5
print(f"{name} scored {marks} (pass mark {PASS_MARK})")
```

### JavaScript

```javascript
const PASS_MARK = 40;
const name = "Asha";
let marks = 72;
marks = marks + 5;
console.log(`${name} scored ${marks} (pass mark ${PASS_MARK})`);
```

**Output (the same in every language):**

```
Asha scored 77 (pass mark 40)
```

**How the languages differ:**

- C# and Java declare a type (`int marks`) or let the compiler infer it with `var`. Python creates a variable the first time you assign to it. JavaScript declares with `let` (can change) or `const` (cannot); avoid the old `var`.
- Constants: `const` in C# and JavaScript, `final` in Java. Python has no true constant; `UPPER_CASE` names tell readers not to change them.
- In C# and Java a variable keeps its type: `marks = "high"` will not compile. In Python and JavaScript the same name can later hold a different type, which is flexible but easy to get wrong.
- Naming style differs: `camelCase` in C#, Java and JavaScript; `snake_case` in Python (`pass_mark`, `student_name`).

## In the real world

_Real products are simplified here to show the idea._

### Variables in C#

Each variable has a name, a type and a value that can change.

```csharp
string name = "Asha";
int age = 19;
int marks = 72;
marks = marks + 5; // now 77
Console.WriteLine($"{name} ({age}) scored {marks}");
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Write a program in C# that stores a student’s name, age and marks, updates the marks and prints a summary. Then write the same program in Python and list three differences you notice.

## Common mistakes

- Names like `x` or `temp` that hide meaning
- Using a variable before giving it a value
- Reusing one Python or JavaScript variable for values of different types

## Check your understanding

1. What does a variable store?
2. How does declaring a variable differ between C# and Python?

## Learn more from official sources

- [A tour of the C# language (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/)
- [An informal introduction to Python (Python tutorial)](https://docs.python.org/3/tutorial/introduction.html)

## Explore further

**Declaring variables and constants**

| Language | Variable | Constant | Naming style |
| --- | --- | --- | --- |
| C# | `int marks = 72;` or `var marks = 72;` | `const int PassMark = 40;` | `camelCase` locals, `PascalCase` constants |
| Java | `int marks = 72;` or `var marks = 72;` | `final int PASS_MARK = 40;` | `camelCase`, `UPPER_CASE` constants |
| Python | `marks = 72` | `PASS_MARK = 40` (by convention) | `snake_case`, `UPPER_CASE` constants |
| JavaScript | `let marks = 72;` | `const PASS_MARK = 40;` | `camelCase` |

**Words to search for:** declaration, assignment, type inference, constant, scope, mutable vs immutable, camelCase vs snake_case, identifier.

**Further reading:**

- [Variables (dev.java)](https://dev.java/learn/language-basics/variables/)
- [Declarations: let and const (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#declarations)
- [C# identifier naming rules and conventions (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/coding-style/identifier-names)

Next: the module lab, [Grade band calculator](../exercises/exercise-programming-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/variables>
