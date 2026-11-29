---
contentType: lesson
lessonId: lesson-arrays
pathId: path-1
moduleId: module-working-with-data
title: Arrays
objectives:
  - 'Reading items by index, starting at 0'
  - Looping over every item
  - Fixed length in C# and Java arrays; growable lists in Python and JavaScript
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Arrays

Module: [Working with data](../modules/module-working-with-data.md)

_Where this fits: So far each variable has held one value. Real programs handle many values at once, and arrays are the simplest way to hold them._

An array holds values in numbered positions, starting at 0. In C# and Java an array has a fixed length; Python and JavaScript use growable lists instead, but the idea of an index is the same everywhere.

## Key concepts

- Reading items by index, starting at 0
- Looping over every item
- Fixed length in C# and Java arrays; growable lists in Python and JavaScript

## Diagram

**An array of seven temperatures.** An array has a fixed number of slots, numbered from 0. You read and write items by their index.

```mermaid
flowchart LR
  i0["[0]<br/>31"]
  i1["[1]<br/>33"]
  i2["[2]<br/>29"]
  i3["[3]<br/>35"]
  i4["[4]<br/>34"]
  i5["[5]<br/>30"]
  i6["[6]<br/>32"]
  i0 --- i1 --- i2 --- i3 --- i4 --- i5 --- i6
  class i0,i1,i2,i3,i4,i5,i6 data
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

A week of temperatures: read the first one by index, count them and find the hottest.

### C#

```csharp
int[] temps = { 31, 33, 29, 35, 34, 30, 32 };
Console.WriteLine($"Monday: {temps[0]}");
Console.WriteLine($"Days: {temps.Length}");
Console.WriteLine($"Hottest: {temps.Max()}"); // Max() comes from LINQ
```

### Java

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] temps = { 31, 33, 29, 35, 34, 30, 32 };
        System.out.println("Monday: " + temps[0]);
        System.out.println("Days: " + temps.length);
        System.out.println("Hottest: " + Arrays.stream(temps).max().getAsInt());
    }
}
```

### Python

```python
temps = (31, 33, 29, 35, 34, 30, 32)  # a tuple: fixed, like an array
print(f"Monday: {temps[0]}")
print(f"Days: {len(temps)}")
print(f"Hottest: {max(temps)}")
```

### JavaScript

```javascript
const temps = [31, 33, 29, 35, 34, 30, 32];
console.log(`Monday: ${temps[0]}`);
console.log(`Days: ${temps.length}`);
console.log(`Hottest: ${Math.max(...temps)}`);
```

**Output (the same in every language):**

```
Monday: 31
Days: 7
Hottest: 35
```

**How the languages differ:**

- All four count positions from 0, so the first item is `temps[0]` and the last is at length − 1. Python can also count from the end: `temps[-1]` is the last item.
- Only C# and Java arrays have a fixed length. Python’s closest match is a tuple (fixed) or a list (growable); JavaScript arrays always grow.
- Length is `.Length` in C#, `.length` in Java and JavaScript, and `len(temps)` in Python.
- Reading past the end throws an error in C#, Java and Python, but JavaScript quietly returns `undefined`, which can hide bugs.

## In the real world

_Real products are simplified here to show the idea._

### A week of temperatures

Arrays suit a fixed number of values, such as seven days.

```csharp
int[] temps = { 31, 33, 29, 35, 34, 30, 32 };
Console.WriteLine(temps[0]);        // Monday: 31
Console.WriteLine(temps.Length);    // 7
Console.WriteLine(temps.Max());     // 35
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Store seven daily temperatures and print the highest, lowest and average, first in C# with an array and then in Python with a tuple or list.

## Common mistakes

- Reading index 7 of a seven-item array
- Expecting an array to grow

## Check your understanding

1. What is the index of the first item?
2. What happens if you read past the end of an array?

## Learn more from official sources

- [Arrays (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/arrays)
- [Data structures (Python tutorial)](https://docs.python.org/3/tutorial/datastructures.html)

## Explore further

**Arrays across languages**

| Language | Create | Length | Read past the end |
| --- | --- | --- | --- |
| C# | `int[] t = { 31, 33 };` | `t.Length` | `IndexOutOfRangeException` |
| Java | `int[] t = { 31, 33 };` | `t.length` | `ArrayIndexOutOfBoundsException` |
| Python | `t = [31, 33]` (a list) or `(31, 33)` (a tuple) | `len(t)` | `IndexError` |
| JavaScript | `const t = [31, 33];` | `t.length` | Returns `undefined`, no error |

**Words to search for:** index, zero-based indexing, fixed size, bounds checking, multidimensional array, slicing, contiguous memory.

**Further reading:**

- [Arrays (dev.java)](https://dev.java/learn/language-basics/arrays/)
- [Array (MDN reference)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [Array data structure (Wikipedia)](https://en.wikipedia.org/wiki/Array_(data_structure))

Next: the module lab, [Class marks register](../exercises/exercise-working-with-data.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/arrays>
