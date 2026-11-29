---
contentType: lesson
lessonId: lesson-lists
pathId: path-1
moduleId: module-working-with-data
title: Lists
objectives:
  - 'Adding, removing and finding items'
  - 'Counting items (`Count` in C#, `len()` in Python)'
  - Sorting and looping over a list
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Lists

Module: [Working with data](../modules/module-working-with-data.md)

_Where this fits: Arrays have a fixed size. Lists can grow and shrink, which suits most real data, such as a basket or a to-do list._

A list is like an array that can grow and shrink. It is the collection you will use most often: `List<T>` in C#, `ArrayList` in Java, `list` in Python and arrays in JavaScript.

## Key concepts

- Adding, removing and finding items
- Counting items (`Count` in C#, `len()` in Python)
- Sorting and looping over a list

## Diagram

**A list grows and shrinks.** Unlike an array, a list can add and remove items. Items after a removed one move up.

```mermaid
flowchart LR
  l1["List<br/>Maths, Physics"]
  add["Add Chemistry"]
  l2["List<br/>Maths, Physics, Chemistry"]
  remove["Remove Physics"]
  l3["List<br/>Maths, Chemistry"]
  l1 --> add --> l2 --> remove --> l3
  class l1,l2,l3 data
  class add,remove service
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

A shopping basket that grows and shrinks: add items, remove one, count them and sort them.

### C#

```csharp
var basket = new List<string> { "Rice", "Dal" };
basket.Add("Curd");
basket.Add("Ghee");
basket.Remove("Dal");
Console.WriteLine(string.Join(", ", basket));
Console.WriteLine($"Items: {basket.Count}");
basket.Sort();
Console.WriteLine($"Sorted: {string.Join(", ", basket)}");
```

### Java

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> basket = new ArrayList<>(List.of("Rice", "Dal"));
        basket.add("Curd");
        basket.add("Ghee");
        basket.remove("Dal");
        System.out.println(String.join(", ", basket));
        System.out.println("Items: " + basket.size());
        Collections.sort(basket);
        System.out.println("Sorted: " + String.join(", ", basket));
    }
}
```

### Python

```python
basket = ["Rice", "Dal"]
basket.append("Curd")
basket.append("Ghee")
basket.remove("Dal")
print(", ".join(basket))
print(f"Items: {len(basket)}")
basket.sort()
print(f"Sorted: {', '.join(basket)}")
```

### JavaScript

```javascript
const basket = ["Rice", "Dal"];
basket.push("Curd");
basket.push("Ghee");
basket.splice(basket.indexOf("Dal"), 1);
console.log(basket.join(", "));
console.log(`Items: ${basket.length}`);
basket.sort();
console.log(`Sorted: ${basket.join(", ")}`);
```

**Output (the same in every language):**

```
Rice, Curd, Ghee
Items: 3
Sorted: Curd, Ghee, Rice
```

**How the languages differ:**

- The growable list is `List<T>` in C#, `ArrayList` (used through `List`) in Java, `list` in Python and a plain array in JavaScript.
- C# and Java lists hold one declared type (`List<string>`); Python and JavaScript lists can mix types, which is flexible but easy to get wrong.
- Counting is `.Count` in C#, `.size()` in Java, `len(basket)` in Python and `.length` in JavaScript. JavaScript has no “remove this value” method; use `splice` with `indexOf`, or `filter`.
- JavaScript’s `sort()` compares items as text, so `[10, 9, 1].sort()` gives `[1, 10, 9]`. Pass a compare function for numbers: `sort((a, b) => a - b)`.

## In the real world

_Real products are simplified here to show the idea._

### A shopping basket

Baskets grow and shrink as you add and remove items, so lists suit them.

```csharp
var basket = new List<string> { "Rice", "Dal" };
basket.Add("Curd");
basket.Remove("Dal");
Console.WriteLine(string.Join(", ", basket)); // Rice, Curd
Console.WriteLine(basket.Count);              // 2
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Build a to-do list in the console: add items, remove one by number, and print the list after each change.

## Common mistakes

- Changing a list while looping over it with `foreach`
- Removing by index after the list has shifted

## Check your understanding

1. How is a list different from an array?
2. Why is changing a list while looping over it risky?

## Learn more from official sources

- [List<T> class (.NET API)](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1)
- [More on lists (Python tutorial)](https://docs.python.org/3/tutorial/datastructures.html#more-on-lists)

## Explore further

**Growable lists across languages**

| Task | C# `List<T>` | Java `ArrayList` | Python `list` | JavaScript `Array` |
| --- | --- | --- | --- | --- |
| Add to the end | `Add(x)` | `add(x)` | `append(x)` | `push(x)` |
| Remove a value | `Remove(x)` | `remove(x)` | `remove(x)` | `splice(indexOf(x), 1)` |
| Count items | `Count` | `size()` | `len(items)` | `length` |
| Sort | `Sort()` | `Collections.sort(items)` | `sort()` | `sort()` (as text unless you pass a compare function) |

**Words to search for:** dynamic array, generic collection, append, insert and remove, sorting, comparator, list comprehension, LINQ.

**Further reading:**

- [The Collections Framework (dev.java)](https://dev.java/learn/api/collections-framework/)
- [Indexed collections (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections)
- [Collections in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/standard/collections/)

Next: the module lab, [Class marks register](../exercises/exercise-working-with-data.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/lists>
