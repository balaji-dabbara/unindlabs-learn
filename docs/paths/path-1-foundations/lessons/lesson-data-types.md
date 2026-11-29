---
contentType: lesson
lessonId: lesson-data-types
pathId: path-1
moduleId: module-programming-fundamentals
title: Data types
objectives:
  - 'The common kinds of value: whole numbers, decimals, text, true/false and “no value”'
  - 'Converting text input to numbers safely (`int.TryParse` in C#, `try`/`except` in Python)'
  - 'Using an exact decimal type for money (`decimal` in C#, `Decimal` in Python)'
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Data types

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

_Where this fits: Every variable holds a particular kind of value. Data types say which kind, and choosing the right one prevents a whole class of bugs._

Every value has a type, such as a whole number, a decimal, text or true/false. The type decides what you can do with the value. C# and Java check types before the program runs; Python and JavaScript check them while it runs.

## Key concepts

- The common kinds of value: whole numbers, decimals, text, true/false and “no value”
- Converting text input to numbers safely (`int.TryParse` in C#, `try`/`except` in Python)
- Using an exact decimal type for money (`decimal` in C#, `Decimal` in Python)

## Diagram

**Choosing a data type.** Pick the type that matches the value: whole numbers, decimals, money, text or true and false.

```mermaid
flowchart TB
  value{"What kind of value?"}
  int["int<br/>count of students: 42"]
  double["double<br/>temperature: 36.6"]
  decimal["decimal<br/>price: 199.99"]
  string["string<br/>name: Asha"]
  bool["bool<br/>passed: true"]
  value -->|"whole number"| int
  value -->|"measurement"| double
  value -->|"money"| decimal
  value -->|"text"| string
  value -->|"yes or no"| bool
  class int,double,decimal,string,bool data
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

Add two decimals the approximate way and the exact way, then try to turn the text `twelve` into a whole number without crashing.

### C#

```csharp
double approx = 0.1 + 0.2;
decimal exact = 0.1m + 0.2m;
Console.WriteLine(approx);
Console.WriteLine(exact);

string text = "twelve";
if (int.TryParse(text, out int quantity))
    Console.WriteLine($"Quantity: {quantity}");
else
    Console.WriteLine($"Not a whole number: {text}");
```

### Java

```java
import java.math.BigDecimal;

public class Main {
    public static void main(String[] args) {
        double approx = 0.1 + 0.2;
        BigDecimal exact = new BigDecimal("0.1").add(new BigDecimal("0.2"));
        System.out.println(approx);
        System.out.println(exact);

        String text = "twelve";
        try {
            int quantity = Integer.parseInt(text);
            System.out.println("Quantity: " + quantity);
        } catch (NumberFormatException e) {
            System.out.println("Not a whole number: " + text);
        }
    }
}
```

### Python

```python
from decimal import Decimal

approx = 0.1 + 0.2
exact = Decimal("0.1") + Decimal("0.2")
print(approx)
print(exact)

text = "twelve"
try:
    quantity = int(text)
    print(f"Quantity: {quantity}")
except ValueError:
    print(f"Not a whole number: {text}")
```

### JavaScript

```javascript
const approx = 0.1 + 0.2;
const exactPaise = 10 + 20; // no decimal type: count money in paise
console.log(approx);
console.log(exactPaise / 100);

const text = "twelve";
const quantity = Number(text);
if (Number.isInteger(quantity)) {
  console.log(`Quantity: ${quantity}`);
} else {
  console.log(`Not a whole number: ${text}`);
}
```

**Output (the same in every language):**

```
0.30000000000000004
0.3
Not a whole number: twelve
```

**How the languages differ:**

- Every language stores ordinary decimals (`double`, `float`, `number`) in binary, so `0.1 + 0.2` is not exactly `0.3`. For money use an exact type: `decimal` in C#, `BigDecimal` in Java, `Decimal` in Python. JavaScript has none built in, so apps count whole paise or cents.
- Turning text into a number: C# `TryParse` returns `true` or `false`; Java and Python throw an error you catch (`NumberFormatException`, `ValueError`); JavaScript returns `NaN` (not a number) and carries on.
- Python has one `int` that never overflows. C# and Java `int` stop at about 2.1 billion (use `long` beyond that). JavaScript has a single `number` type for whole and decimal numbers, plus `bigint` for huge whole numbers.
- C# and Java check types when you build; Python and JavaScript check them while running. `"5" + 1` is `"51"` in JavaScript, an error in Python, and `"51"` in C# and Java.

## In the real world

_Real products are simplified here to show the idea._

### Money needs decimal

Banking and shopping apps never use `double` for money, because it cannot store values like 0.1 exactly.

```csharp
double d = 0.1 + 0.2;   // 0.30000000000000004
decimal m = 0.1m + 0.2m; // 0.3

if (int.TryParse(Console.ReadLine(), out int quantity))
    Console.WriteLine($"You ordered {quantity}");
else
    Console.WriteLine("Please enter a whole number");
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Read a price and a quantity as text, convert them safely and print the total, first in C# and then in Python. Try the inputs `12`, `twelve` and `0.1`.

## Common mistakes

- Using an ordinary decimal (`double`, `float`) for money and getting rounding errors
- Converting user input in a way that crashes on bad input, such as `int.Parse` in C# or `int()` without `try` in Python

## Check your understanding

1. Why do money calculations need an exact decimal type?
2. What is the difference between static and dynamic typing?

## Learn more from official sources

- [Built-in types (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/built-in-types)
- [Built-in types (Python standard library)](https://docs.python.org/3/builtins/stdtypes.html)

## Explore further

**The same kinds of value in each language**

| Kind of value | C# | Java | Python | JavaScript |
| --- | --- | --- | --- | --- |
| Whole number | `int`, `long` | `int`, `long` | `int` (any size) | `number` (or `bigint`) |
| Decimal (approximate) | `double` | `double` | `float` | `number` |
| Money (exact) | `decimal` | `BigDecimal` | `Decimal` | Whole paise in a `number` |
| True or false | `bool` | `boolean` | `bool` (`True`, `False`) | `boolean` |
| Text | `string` | `String` | `str` | `string` |
| No value | `null` | `null` | `None` | `null` and `undefined` |

**Words to search for:** primitive type, integer overflow, floating point, decimal arithmetic, type conversion (casting), parsing, null, strong vs weak typing.

**Further reading:**

- [Floating-point arithmetic: issues and limitations (Python tutorial)](https://docs.python.org/3/tutorial/floatingpoint.html)
- [Primitive data types (dev.java)](https://dev.java/learn/language-basics/primitive-types/)
- [JavaScript data types and data structures (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures)

Next: the module lab, [Grade band calculator](../exercises/exercise-programming-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/data-types>
