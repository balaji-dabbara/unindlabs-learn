---
contentType: lesson
lessonId: lesson-conditions
pathId: path-1
moduleId: module-programming-fundamentals
title: Conditions
objectives:
  - '`if`, `else if` (`elif` in Python) and `else`'
  - 'Comparison and logical operators: `==`, `<`, `&&` and `||` (`and` and `or` in Python)'
  - 'Choosing between many cases with `switch` (C#, Java, JavaScript) or `match` (Python)'
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Conditions

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

_Where this fits: With values stored in typed variables, programs can make decisions about them. Conditions are the decision diamonds from your flowcharts, written in code._

Conditions let a program make decisions: do one thing if something is true and another if it is not. Every language has `if` and `else`; only the spelling of the details differs.

## Key concepts

- `if`, `else if` (`elif` in Python) and `else`
- Comparison and logical operators: `==`, `<`, `&&` and `||` (`and` and `or` in Python)
- Choosing between many cases with `switch` (C#, Java, JavaScript) or `match` (Python)

## Diagram

**Choosing a grade band.** Conditions are checked in order. The first one that is true decides which code runs.

```mermaid
flowchart TB
  mark["Read mark"]
  a{"mark >= 80?"}
  b{"mark >= 60?"}
  c{"mark >= 40?"}
  ga(["A"])
  gb(["B"])
  gc(["C"])
  gf(["F"])
  mark --> a
  a -->|"yes"| ga
  a -->|"no"| b
  b -->|"yes"| gb
  b -->|"no"| c
  c -->|"yes"| gc
  c -->|"no"| gf
  class mark client
  class ga,gb,gc,gf user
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

Work out a grade band from a mark, then decide a delivery fee with a combined condition: free delivery from 199, or for members.

### C#

```csharp
int mark = 72;
string band;
if (mark >= 80) band = "A";
else if (mark >= 60) band = "B";
else if (mark >= 40) band = "C";
else band = "F";
Console.WriteLine($"Band: {band}");

int basket = 150;
bool isMember = false;
int delivery = basket >= 199 || isMember ? 0 : 30;
Console.WriteLine($"Delivery: {delivery}");
```

### Java

```java
public class Main {
    public static void main(String[] args) {
        int mark = 72;
        String band;
        if (mark >= 80) band = "A";
        else if (mark >= 60) band = "B";
        else if (mark >= 40) band = "C";
        else band = "F";
        System.out.println("Band: " + band);

        int basket = 150;
        boolean isMember = false;
        int delivery = basket >= 199 || isMember ? 0 : 30;
        System.out.println("Delivery: " + delivery);
    }
}
```

### Python

```python
mark = 72
if mark >= 80:
    band = "A"
elif mark >= 60:
    band = "B"
elif mark >= 40:
    band = "C"
else:
    band = "F"
print(f"Band: {band}")

basket = 150
is_member = False
delivery = 0 if basket >= 199 or is_member else 30
print(f"Delivery: {delivery}")
```

### JavaScript

```javascript
const mark = 72;
let band;
if (mark >= 80) band = "A";
else if (mark >= 60) band = "B";
else if (mark >= 40) band = "C";
else band = "F";
console.log(`Band: ${band}`);

const basket = 150;
const isMember = false;
const delivery = basket >= 199 || isMember ? 0 : 30;
console.log(`Delivery: ${delivery}`);
```

**Output (the same in every language):**

```
Band: B
Delivery: 30
```

**How the languages differ:**

- C#, Java and JavaScript put the condition in brackets and use `else if`. Python uses a colon, indentation and `elif`.
- Logical operators are symbols in C#, Java and JavaScript (`&&`, `||`, `!`) and words in Python (`and`, `or`, `not`). True and false are `True`/`False` in Python and `true`/`false` elsewhere.
- In JavaScript use `===` to compare: `==` converts types first, so `"0" == 0` is `true`. C#, Java and Python `==` do not convert like that.
- The one-line choice is `condition ? a : b` in C#, Java and JavaScript, and `a if condition else b` in Python. For many cases, C# and Java have `switch` expressions, Python has `match`, and JavaScript has `switch`.

## In the real world

_Real products are simplified here to show the idea._

### Free delivery over ₹199

Food and shopping apps decide delivery fees with conditions like this.

```csharp
decimal basket = 240m;
decimal delivery = basket >= 199m ? 0m : 30m;

string band = 72 switch
{
    >= 80 => "A",
    >= 60 => "B",
    >= 40 => "C",
    _ => "F"
};
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Write a program that prints a grade band from a mark, handling every boundary correctly. Write it in C#, then in Python, and test both with 0, 39, 40, 79, 80 and 100.

## Common mistakes

- Overlapping conditions in the wrong order
- Using `=` (assign) instead of `==` (compare), or `==` instead of `===` in JavaScript

## Check your understanding

1. When would you use `switch` or `match` instead of `if`?
2. How do you write “and” in C# and in Python?

## Learn more from official sources

- [Selection statements (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/selection-statements)
- [More control flow tools (Python tutorial)](https://docs.python.org/3/tutorial/controlflow.html)

## Explore further

**Decision syntax across languages**

| Idea | C# and Java | Python | JavaScript |
| --- | --- | --- | --- |
| Else if | `else if` | `elif` | `else if` |
| And, or, not | `&&`, `\|\|`, `!` | `and`, `or`, `not` | `&&`, `\|\|`, `!` |
| Equal to | `==` | `==` | `===` (avoid `==`) |
| One-line choice | `a ? b : c` | `b if a else c` | `a ? b : c` |
| Many cases | `switch` | `match` (Python 3.10+) | `switch` |

**Words to search for:** Boolean expression, comparison operator, logical operator, short-circuit evaluation, ternary operator, switch expression, pattern matching, truthy and falsy.

**Further reading:**

- [Control flow statements (dev.java)](https://dev.java/learn/language-basics/controlling-flow/)
- [Control flow and error handling (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling)
- [Equality comparisons: == and === (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness)

Next: the module lab, [Grade band calculator](../exercises/exercise-programming-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/conditions>
