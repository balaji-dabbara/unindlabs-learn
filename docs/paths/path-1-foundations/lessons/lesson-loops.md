---
contentType: lesson
lessonId: lesson-loops
pathId: path-1
moduleId: module-programming-fundamentals
title: Loops
objectives:
  - 'Counting loops (`for` in C#, `range()` in Python) when you know how many times'
  - '`while` when you repeat until a condition changes'
  - 'For-each loops (`foreach` in C#, `for … in` in Python) for every item in a collection'
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Loops

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

_Where this fits: Decisions let a program choose. Loops let it repeat, which is the other arrow shape you drew in flowcharts._

Loops repeat code, so a program can process many items or keep going until something happens. Every language has a counting loop, a for-each loop and a while loop, spelled a little differently.

## Key concepts

- Counting loops (`for` in C#, `range()` in Python) when you know how many times
- `while` when you repeat until a condition changes
- For-each loops (`foreach` in C#, `for … in` in Python) for every item in a collection

## Diagram

**A loop that runs until the user stops.** The loop repeats its body while the condition is true, then the program carries on after it.

```mermaid
flowchart TB
  start["count = 0"]
  read["Read input"]
  quit{"Input is q?"}
  add["Add mark,<br/>count = count + 1"]
  done(["Print count and average"])
  start --> read --> quit
  quit -->|"no"| add --> read
  quit -->|"yes"| done
  class start,add service
  class read client
  class done user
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

Print each order with its number, total them, then count down with a loop that runs until a condition changes.

### C#

```csharp
int[] orders = { 240, 180, 560 };
for (int i = 0; i < orders.Length; i++)
{
    Console.WriteLine($"Order {i + 1}: {orders[i]}");
}

int total = 0;
foreach (int order in orders)
{
    total += order;
}
Console.WriteLine($"Total: {total}");

int seconds = 3;
string countdown = "Countdown:";
while (seconds > 0)
{
    countdown += $" {seconds}";
    seconds--;
}
Console.WriteLine(countdown);
```

### Java

```java
public class Main {
    public static void main(String[] args) {
        int[] orders = { 240, 180, 560 };
        for (int i = 0; i < orders.length; i++) {
            System.out.println("Order " + (i + 1) + ": " + orders[i]);
        }

        int total = 0;
        for (int order : orders) {
            total += order;
        }
        System.out.println("Total: " + total);

        int seconds = 3;
        String countdown = "Countdown:";
        while (seconds > 0) {
            countdown += " " + seconds;
            seconds--;
        }
        System.out.println(countdown);
    }
}
```

### Python

```python
orders = [240, 180, 560]
for number, order in enumerate(orders, start=1):
    print(f"Order {number}: {order}")

total = 0
for order in orders:
    total += order
print(f"Total: {total}")

seconds = 3
countdown = "Countdown:"
while seconds > 0:
    countdown += f" {seconds}"
    seconds -= 1
print(countdown)
```

### JavaScript

```javascript
const orders = [240, 180, 560];
for (let i = 0; i < orders.length; i++) {
  console.log(`Order ${i + 1}: ${orders[i]}`);
}

let total = 0;
for (const order of orders) {
  total += order;
}
console.log(`Total: ${total}`);

let seconds = 3;
let countdown = "Countdown:";
while (seconds > 0) {
  countdown += ` ${seconds}`;
  seconds--;
}
console.log(countdown);
```

**Output (the same in every language):**

```
Order 1: 240
Order 2: 180
Order 3: 560
Total: 980
Countdown: 3 2 1
```

**How the languages differ:**

- C#, Java and JavaScript share the counting loop `for (start; condition; step)`. Python has no such loop: it counts with `range()` and gets positions with `enumerate()`.
- The “every item” loop is spelled `foreach (x in items)` in C#, `for (x : items)` in Java, `for x in items:` in Python and `for (const x of items)` in JavaScript.
- In JavaScript, `for (x in items)` gives the positions (`"0"`, `"1"`, …), not the items. Use `for…of` for items.
- Python has no `++` or `--`: write `seconds -= 1`. All four support `break` (stop the loop) and `continue` (skip to the next round).

## In the real world

_Real products are simplified here to show the idea._

### Processing every order

A restaurant dashboard loops over the day’s orders to total the sales.

```csharp
decimal[] orders = { 240m, 180m, 560m };
decimal total = 0;
foreach (decimal order in orders)
{
    total += order;
}
Console.WriteLine($"Today: ₹{total}");
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Write a program in C# or Python that keeps reading marks until the user types `q`, then prints how many were entered and their average.

## Common mistakes

- Infinite loops that never stop
- Off-by-one errors such as `<=` instead of `<`

## Check your understanding

1. When would you choose `while` over `for`?
2. What causes an infinite loop?

## Learn more from official sources

- [Iteration statements (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/iteration-statements)
- [for statements (Python tutorial)](https://docs.python.org/3/tutorial/controlflow.html#for-statements)

## Explore further

**Loops across languages**

| Loop | C# | Java | Python | JavaScript |
| --- | --- | --- | --- | --- |
| Counting | `for (int i = 0; i < n; i++)` | `for (int i = 0; i < n; i++)` | `for i in range(n):` | `for (let i = 0; i < n; i++)` |
| Every item | `foreach (var x in items)` | `for (var x : items)` | `for x in items:` | `for (const x of items)` |
| Item and position | `for` with an index | `for` with an index | `for i, x in enumerate(items):` | `items.forEach((x, i) => …)` |
| Until a condition | `while (…)` | `while (…)` | `while …:` | `while (…)` |

**Words to search for:** iteration, for loop, while loop, for-each, break and continue, off-by-one error, infinite loop, iterator.

**Further reading:**

- [Loops and iteration (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration)
- [Branching statements: break and continue (dev.java)](https://dev.java/learn/language-basics/controlling-flow/)
- [Loops: while and for (javascript.info)](https://javascript.info/while-for)

Next: the module lab, [Grade band calculator](../exercises/exercise-programming-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/loops>
