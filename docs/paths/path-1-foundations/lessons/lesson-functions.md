---
contentType: lesson
lessonId: lesson-functions
pathId: path-1
moduleId: module-programming-fundamentals
title: Functions
objectives:
  - Parameters are inputs; the return value is the output
  - Each function does one clear job
  - Names are verbs that say what the function does
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Functions

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

_Where this fits: Your programs can now store, decide and repeat. Functions let you name a piece of that logic and reuse it, which keeps programs readable as they grow._

A function gives a name to a piece of logic so you can reuse and test it. C# and Java call them methods; Python defines them with `def` and JavaScript with `function`. Small functions make programs easier to read and change.

## Key concepts

- Parameters are inputs; the return value is the output
- Each function does one clear job
- Names are verbs that say what the function does

## Diagram

**Inside a function.** A function takes inputs as parameters, does one job and returns a result to the code that called it.

```mermaid
flowchart LR
  caller["Main program"]
  fn["CalculateAverage(marks)"]
  body["Add the marks,<br/>divide by the count"]
  result["returns 72.5"]
  caller -->|"marks"| fn --> body --> result
  result -.->|"average"| caller
  class caller client
  class fn,body service
  class result data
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

A delivery-fee function with a default parameter, reused by a second function that works out the total.

### C#

```csharp
Console.WriteLine(DeliveryFee(240));
Console.WriteLine(DeliveryFee(150));
Console.WriteLine($"Total for 150: {Total(150)}");

static int DeliveryFee(int basket, int freeFrom = 199)
{
    return basket >= freeFrom ? 0 : 30;
}

static int Total(int basket) => basket + DeliveryFee(basket);
```

### Java

```java
public class Main {
    static int deliveryFee(int basket) {
        return deliveryFee(basket, 199);
    }

    static int deliveryFee(int basket, int freeFrom) {
        return basket >= freeFrom ? 0 : 30;
    }

    static int total(int basket) {
        return basket + deliveryFee(basket);
    }

    public static void main(String[] args) {
        System.out.println(deliveryFee(240));
        System.out.println(deliveryFee(150));
        System.out.println("Total for 150: " + total(150));
    }
}
```

### Python

```python
def delivery_fee(basket, free_from=199):
    return 0 if basket >= free_from else 30


def total(basket):
    return basket + delivery_fee(basket)


print(delivery_fee(240))
print(delivery_fee(150))
print(f"Total for 150: {total(150)}")
```

### JavaScript

```javascript
function deliveryFee(basket, freeFrom = 199) {
  return basket >= freeFrom ? 0 : 30;
}

const total = (basket) => basket + deliveryFee(basket);

console.log(deliveryFee(240));
console.log(deliveryFee(150));
console.log(`Total for 150: ${total(150)}`);
```

**Output (the same in every language):**

```
0
30
Total for 150: 180
```

**How the languages differ:**

- C# and Java declare the type of every parameter and of the return value (`int DeliveryFee(int basket)`). Python and JavaScript do not; Python can add optional type hints (`basket: int`) and TypeScript adds types to JavaScript.
- Java has no default parameter values, so it uses two methods with the same name (overloading). C#, Python and JavaScript can write `freeFrom = 199` directly.
- In Java every function is a method inside a class. C# top-level programs can have local functions, Python uses `def`, and JavaScript uses `function` or an arrow function (`=>`).
- Naming: `PascalCase` methods in C#, `camelCase` in Java and JavaScript, `snake_case` in Python.

## In the real world

_Real products are simplified here to show the idea._

### A reusable function

One function, called from many places, with one clear job.

```csharp
static decimal DeliveryFee(decimal basket) =>
    basket >= 199m ? 0m : 30m;

Console.WriteLine(DeliveryFee(240m)); // 0
Console.WriteLine(DeliveryFee(150m)); // 30
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Split a long program into at least three functions under 20 lines each, and check the output is unchanged. Do it in C#, then rewrite one of the functions in Python.

## Common mistakes

- Functions that both calculate and print
- Copying code instead of calling a function

## Check your understanding

1. What makes a function easy to test?
2. What are parameters?

## Learn more from official sources

- [Methods (C# programming guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/methods)
- [Defining functions (Python tutorial)](https://docs.python.org/3/tutorial/controlflow.html#defining-functions)

## Explore further

**Defining a function**

| Language | Definition | Called | Naming style |
| --- | --- | --- | --- |
| C# | `static int Fee(int basket) { … }` | `Fee(150)` | `PascalCase` |
| Java | `static int fee(int basket) { … }` inside a class | `fee(150)` | `camelCase` |
| Python | `def fee(basket):` | `fee(150)` | `snake_case` |
| JavaScript | `function fee(basket) { … }` or `const fee = (basket) => …` | `fee(150)` | `camelCase` |

**Words to search for:** parameter vs argument, return value, default parameter, overloading, scope, pure function, lambda (arrow function), recursion.

**Further reading:**

- [Functions (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
- [Defining methods (dev.java)](https://dev.java/learn/classes-objects/defining-methods/)
- [Local functions (C# fundamentals)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/building-software/local-functions)

Next: the module lab, [Grade band calculator](../exercises/exercise-programming-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/functions>
