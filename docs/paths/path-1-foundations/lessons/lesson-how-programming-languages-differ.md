---
contentType: lesson
lessonId: lesson-how-programming-languages-differ
pathId: path-1
moduleId: module-programming-fundamentals
title: How programming languages differ
objectives:
  - 'Compiled and interpreted: C# and Java are compiled to bytecode for a runtime; Python and JavaScript are run by an interpreter or engine'
  - 'Static and dynamic typing: whether types are checked before the program runs or while it runs'
  - 'Syntax families: braces and semicolons (C#, Java, JavaScript) and indentation (Python)'
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: How programming languages differ

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

_Where this fits: Your flowcharts and pseudocode describe a solution in plain words. To run it, you write it in a programming language, so first see what all languages share and where they differ._

Every popular language has the same building blocks: variables, types, decisions, loops, functions and collections. What changes is the syntax and how the code runs. Learn the ideas once and you can read code in any language; this path writes it mainly in C#, with Python alongside.

## Key concepts

- Compiled and interpreted: C# and Java are compiled to bytecode for a runtime; Python and JavaScript are run by an interpreter or engine
- Static and dynamic typing: whether types are checked before the program runs or while it runs
- Syntax families: braces and semicolons (C#, Java, JavaScript) and indentation (Python)

## Diagram

**From source code to a running program.** C# and Java are compiled to bytecode that a runtime runs. Python and JavaScript are run directly by an interpreter or engine. All four end up running the same ideas.

```mermaid
flowchart LR
  cs["Program.cs<br/>C#"]
  java["Main.java<br/>Java"]
  py["app.py<br/>Python"]
  js["app.js<br/>JavaScript"]
  csc["dotnet build<br/>compiler"]
  javac["javac<br/>compiler"]
  il[("IL bytecode")]
  jbc[("Java bytecode")]
  clr[".NET runtime"]
  jvm["Java virtual machine"]
  cpy["Python interpreter"]
  v8["JavaScript engine<br/>browser or Node.js"]
  out(["Running program"])
  cs --> csc --> il --> clr --> out
  java --> javac --> jbc --> jvm --> out
  py --> cpy --> out
  js --> v8 --> out
  class cs,java,py,js client
  class csc,javac,clr,jvm,cpy,v8 service
  class il,jbc data
  class out user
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

The same tiny program in four languages: store a name, then print a greeting. Read all four tabs and notice what changes (the spelling) and what stays the same (the idea).

### C#

```csharp
string learner = "Asha";
Console.WriteLine($"Hello, {learner}!");
```

### Java

```java
public class Main {
    public static void main(String[] args) {
        String learner = "Asha";
        System.out.println("Hello, " + learner + "!");
    }
}
```

### Python

```python
learner = "Asha"
print(f"Hello, {learner}!")
```

### JavaScript

```javascript
const learner = "Asha";
console.log(`Hello, ${learner}!`);
```

**Output (the same in every language):**

```
Hello, Asha!
```

**How the languages differ:**

- C# and Java are compiled first (`dotnet build`, `javac`) into bytecode that a runtime runs. Python and JavaScript are run directly (`python app.py`, `node app.js`) by an interpreter or engine.
- C# and Java are statically typed: `string learner` declares the type, and mistakes are caught before the program runs. Python and JavaScript are dynamically typed: types are checked while it runs.
- Java wraps every program in a class with a `main` method (Java 25 also allows a shorter form). C# top-level statements, Python and JavaScript run the lines from the top of the file.
- C#, Java and JavaScript end statements with `;` and group code with `{ }`. Python ends a statement at the end of the line and groups code by indentation.

## In the real world

_Real products are simplified here to show the idea._

### Many languages in one product

Large products use several languages at once. A ride-hailing company might write its rider apps in Swift and Kotlin, its back-end services in Java, Go or C#, its pricing models in Python and its web dashboard in JavaScript. Engineers who know the shared concepts move between them quickly.

### Same idea, different spelling

Printing a line of text is one instruction in every language; only the spelling changes.

```
C#          Console.WriteLine("Hi");
Java        System.out.println("Hi");
Python      print("Hi")
JavaScript  console.log("Hi");
```

## Try it

Run the greeting program from the comparison below in C# and in Python. Change it to greet two people, then write down every difference in syntax you notice between the two versions.

## Common mistakes

- Thinking a new language means starting again: the concepts carry over
- Mixing syntax from two languages, such as `elif` in C# or `&&` in Python

## Check your understanding

1. What is the difference between static and dynamic typing?
2. Name one thing C#, Java, Python and JavaScript all have in common.

## Learn more from official sources

- [A tour of the C# language (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/)
- [The Python tutorial](https://docs.python.org/3/tutorial/)

## Explore further

**Four popular languages at a glance**

| Language | Typing | How it runs | Typical uses |
| --- | --- | --- | --- |
| C# | Static | Compiled to IL, run by the .NET runtime | Web APIs, business apps, cloud services, games (Unity) |
| Java | Static | Compiled to bytecode, run by the JVM | Enterprise systems, Android, banking back ends |
| Python | Dynamic | Run by the Python interpreter | Scripts, automation, data analysis, AI |
| JavaScript | Dynamic | Run by an engine in the browser or Node.js | Web front ends, Node.js servers |

**Words to search for:** compiled vs interpreted, static vs dynamic typing, bytecode, virtual machine (JVM, CLR), just-in-time (JIT) compilation, syntax, paradigm, TypeScript.

**Further reading:**

- [Stack Overflow Developer Survey: the most used languages](https://survey.stackoverflow.co/)
- [Static typing and dynamic typing (MDN Glossary)](https://developer.mozilla.org/en-US/docs/Glossary/Static_typing)
- [Learn Java (dev.java)](https://dev.java/learn/)
- [Learn X in Y minutes: quick tours of many languages](https://learnxinyminutes.com/)

Next: the module lab, [Grade band calculator](../exercises/exercise-programming-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/how-programming-languages-differ>
