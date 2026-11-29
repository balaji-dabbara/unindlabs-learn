---
contentType: lesson
lessonId: lesson-dictionaries
pathId: path-1
moduleId: module-working-with-data
title: Dictionaries
objectives:
  - Adding and updating entries by key
  - 'Looking up safely when a key might be missing (`TryGetValue` in C#, `get()` in Python)'
  - Keys must be unique
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Dictionaries

Module: [Working with data](../modules/module-working-with-data.md)

_Where this fits: Lists keep items in order. Dictionaries let you find an item instantly by a key, such as a mark by a student’s name._

A dictionary stores pairs of keys and values, so you can look things up instantly by key, such as a mark by a student’s name. It is `Dictionary` in C#, `HashMap` in Java, `dict` in Python and `Map` in JavaScript.

## Key concepts

- Adding and updating entries by key
- Looking up safely when a key might be missing (`TryGetValue` in C#, `get()` in Python)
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

## Across languages

Look up areas by PIN code: add an entry, find one that exists, handle one that does not, and count the entries.

### C#

```csharp
var areas = new Dictionary<string, string>
{
    ["500081"] = "Madhapur",
    ["560034"] = "Koramangala"
};
areas["400050"] = "Bandra";

Console.WriteLine($"500081: {areas.GetValueOrDefault("500081", "Unknown PIN code")}");
Console.WriteLine($"110001: {areas.GetValueOrDefault("110001", "Unknown PIN code")}");
Console.WriteLine($"Areas: {areas.Count}");
```

### Java

```java
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, String> areas = new HashMap<>();
        areas.put("500081", "Madhapur");
        areas.put("560034", "Koramangala");
        areas.put("400050", "Bandra");

        System.out.println("500081: " + areas.getOrDefault("500081", "Unknown PIN code"));
        System.out.println("110001: " + areas.getOrDefault("110001", "Unknown PIN code"));
        System.out.println("Areas: " + areas.size());
    }
}
```

### Python

```python
areas = {
    "500081": "Madhapur",
    "560034": "Koramangala",
}
areas["400050"] = "Bandra"

print(f"500081: {areas.get('500081', 'Unknown PIN code')}")
print(f"110001: {areas.get('110001', 'Unknown PIN code')}")
print(f"Areas: {len(areas)}")
```

### JavaScript

```javascript
const areas = new Map([
  ["500081", "Madhapur"],
  ["560034", "Koramangala"],
]);
areas.set("400050", "Bandra");

console.log(`500081: ${areas.get("500081") ?? "Unknown PIN code"}`);
console.log(`110001: ${areas.get("110001") ?? "Unknown PIN code"}`);
console.log(`Areas: ${areas.size}`);
```

**Output (the same in every language):**

```
500081: Madhapur
110001: Unknown PIN code
Areas: 3
```

**How the languages differ:**

- The key–value collection is `Dictionary<TKey, TValue>` in C#, `HashMap` (used through `Map`) in Java, `dict` in Python and `Map` (or a plain object) in JavaScript.
- A missing key behaves differently: `areas["110001"]` throws `KeyNotFoundException` in C# and `KeyError` in Python, while Java’s `get` returns `null` and JavaScript’s `get` returns `undefined`. Use the safe lookups shown here.
- Python `dict` and JavaScript `Map` keep keys in the order you added them. C# `Dictionary` and Java `HashMap` do not promise any order; use `SortedDictionary` or `LinkedHashMap` when order matters.
- In all four, keys are unique: assigning to an existing key replaces its value.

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
2. What happens when you look up a missing key in C# and in Python?

## Learn more from official sources

- [Dictionary<TKey,TValue> class (.NET API)](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.dictionary-2)
- [Dictionaries (Python tutorial)](https://docs.python.org/3/tutorial/datastructures.html#dictionaries)

## Explore further

**Dictionaries across languages**

| Task | C# `Dictionary` | Java `HashMap` | Python `dict` | JavaScript `Map` |
| --- | --- | --- | --- | --- |
| Add or replace | `d[key] = value` | `put(key, value)` | `d[key] = value` | `set(key, value)` |
| Safe lookup | `TryGetValue` or `GetValueOrDefault` | `getOrDefault(key, fallback)` | `get(key, fallback)` | `get(key) ?? fallback` |
| Missing key with `[]` or `get` | Throws `KeyNotFoundException` | `get` returns `null` | Raises `KeyError` | `get` returns `undefined` |
| Keeps insertion order? | Not guaranteed | No (use `LinkedHashMap`) | Yes | Yes |

**Words to search for:** key–value pair, hash table, hash map, lookup, unique key, insertion order, associative array, JSON object.

**Further reading:**

- [Keyed collections: Map and Set (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections)
- [Hash table (Wikipedia)](https://en.wikipedia.org/wiki/Hash_table)
- [Maps in the Collections Framework (dev.java)](https://dev.java/learn/api/collections-framework/maps/)

Next: the module lab, [Class marks register](../exercises/exercise-working-with-data.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/dictionaries>
