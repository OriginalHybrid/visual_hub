import type { Lesson } from "../../lib/types";

export const bulbSwitcherIii: Lesson = {
  question: 1375,
  statement:
    "There are `n` bulbs in a row, all off. At moment `k` (0-indexed) bulb `light[k]` turns on. A bulb is **blue** when it is on and every bulb to its left is also on. Return the number of moments when all on bulbs were blue.",
  example: {
    input: "light = [2, 1, 3, 5, 4]",
    output: "3",
    explanation:
      "After moments 2, 3 and 5 the lit bulbs are exactly 1..2, 1..3 and 1..5 - every on bulb has all bulbs to its left on.",
  },
  tags: ["Array", "Simulation"],
  approaches: [
    {
      id: "simulate-scan",
      name: "Simulate and rescan",
      tagline: "Keep a set of lit bulbs and re-check the whole prefix 1..k after every moment.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "on, result = set(), 0",
        "for k, bulb in enumerate(light, start=1):",
        "    on.add(bulb)",
        "    if all bulbs 1..k are in on:",
        "        result += 1",
        "return result",
      ],
      code: `def num_times_all_blue(light):
    on, result = set(), 0
    for k, bulb in enumerate(light, 1):
        on.add(bulb)
        if all(b in on for b in range(1, k + 1)):
            result += 1
    return result`,
      steps: [
        {
          title: "Moment 1: bulb 2 turns on",
          body:
            "Bulbs are numbered 1..n and start off. Each moment switches exactly one bulb on, and `k` counts moments from 1.\n\nFirst: bulb 2 lights up, so the set of on bulbs is `{2}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
              caption: "k = 1 reads light[0] = 2",
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 1: "found" },
              caption: "bulb 2 is on",
            },
            {
              kind: "vars",
              items: [
                { name: "on", value: "{2}" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Check 1..1: bulb 1 is off",
          body:
            "Blue means every bulb from 1 to `k = 1` is on. Scan that range: bulb 1 is still off, so the `all(...)` test fails and `result` stays 0.\n\nBulb 2 is on but not blue - there is a hole to its left.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "found" },
              caption: "bulb 1 missing from 1..1",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "every 1..k on", value: "no", state: "muted" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Moment 2: bulb 1 turns on",
          body: "`on` becomes `{1, 2}` - the two lowest bulbs are lit now.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "on", value: "{1, 2}" }] },
          ],
        },
        {
          title: "Check 1..2: all on → result 1",
          body:
            "Scanning 1..2 finds every bulb lit - no holes - so all on bulbs are blue. `result` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found" },
              caption: "1..2 complete",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "every 1..k on", value: "yes", state: "found" },
                { name: "result", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Moment 3: bulb 3 turns on",
          body: "Bulb 3 joins the set: `on = {1, 2, 3}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "k", index: 2 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "on", value: "{1, 2, 3}" }] },
          ],
        },
        {
          title: "Check 1..3: passes again",
          body:
            "1, 2 and 3 are all on, so the range has no holes → `result` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "1..3 complete",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "every 1..k on", value: "yes", state: "found" },
                { name: "result", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Moment 4: bulb 5 turns on",
          body:
            "Moment 4 lights bulb 5: `on = {1, 2, 3, 5}`.\n\nNotice bulb 4 is still off.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "k", index: 3 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "found" },
            },
            { kind: "vars", items: [{ name: "on", value: "{1, 2, 3, 5}" }] },
          ],
        },
        {
          title: "Check 1..4: bulb 4 is off",
          body:
            "The range is 1..4, but 4 is not lit - the scan stops at the first missing bulb. `result` stays 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "found" },
              caption: "bulb 4 missing from 1..4",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "4" },
                { name: "every 1..k on", value: "no", state: "muted" },
                { name: "result", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Moment 5: bulb 4 turns on",
          body: "The last bulb: `on = {1, 2, 3, 4, 5}` - everything is lit.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "k", index: 4 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "on", value: "{1, 2, 3, 4, 5}" }] },
          ],
        },
        {
          title: "Check 1..5: all on → result 3",
          body: "No holes anywhere, so all five bulbs are blue. `result` becomes 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "1..5 complete",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "every 1..k on", value: "yes", state: "found" },
                { name: "result", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Three moments were fully blue: after moments 2, 3 and 5.\n\nBut each check scans up to k bulbs and there are n moments - the work adds up to 1 + 2 + ... + n.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The cost of rescanning",
            text: "Moment k costs up to k membership tests, so the total is n(n+1)/2. For n = 50,000 that is over a billion tests - too slow.",
          },
          visual: [{ kind: "answer", label: "return", value: "3" }],
        },
      ],
    },
    {
      id: "count-max",
      name: "Count + max",
      tagline: "Track how many bulbs are lit and the highest one; no holes exactly when they agree.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "on, right, result = set(), 0, 0",
        "for bulb in light:",
        "    on.add(bulb)",
        "    right = max(right, bulb)     # highest lit bulb",
        "    if right == len(on):         # no holes?",
        "        result += 1",
        "return result",
      ],
      code: `def num_times_all_blue(light):
    on, right, result = set(), 0, 0
    for bulb in light:
        on.add(bulb)
        right = max(right, bulb)
        if right == len(on):
            result += 1
    return result`,
      steps: [
        {
          title: "No holes below the max",
          body:
            "Observation: the on bulbs are all blue exactly when the lit set looks like `{1, 2, ..., right}` - no gap under the highest lit bulb.\n\nThe set holds `len(on)` bulbs, so \"no gaps\" is the same as `right == len(on)`. That is what this loop tracks.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              caption: "nothing lit yet",
            },
            {
              kind: "vars",
              items: [
                { name: "on", value: "{}" },
                { name: "right", value: "0" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Bulb 2: right = max(0, 2)",
          body:
            "Add bulb 2 to the set, then raise the max: `max(0, 2) = 2`.\n\nNow the highest lit bulb is 2, with only one bulb on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "active" },
              pointers: [{ name: "bulb", index: 0 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 1: "found" },
            },
            { kind: "calc", label: "right = max(right, bulb)", left: "0", op: "max", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "on", value: "{2}" }, { name: "right", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2 ≠ 1: a hole at bulb 1",
          body:
            "`right = 2` but `len(on) = 1`. If bulbs 1..2 were all lit there would be 2 of them - there is only 1, so bulb 1 must be off.\n\nNot blue; `result` stays 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "found" },
              caption: "max is 2, but bulb 1 is dark",
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "2" },
                { name: "len(on)", value: "1" },
                { name: "equal", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Bulb 1: right stays 2",
          body:
            "Add bulb 1: `max(2, 1) = 2`. A smaller bulb never raises the max, but the set grows to `{1, 2}`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "bulb", index: 1 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "right = max(right, bulb)", left: "2", op: "max", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "on", value: "{1, 2}" }, { name: "right", value: "2" }] },
          ],
        },
        {
          title: "2 == 2 → result 1",
          body:
            "`right = 2` and `len(on) = 2` → the set must be exactly `{1, 2}` - no holes. `result` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found" },
              caption: "1..2 complete",
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "2" },
                { name: "len(on)", value: "2" },
                { name: "equal", value: "yes", state: "found" },
                { name: "result", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Bulb 3: right = max(2, 3)",
          body: "`max(2, 3) = 3` - the max follows the new bulb up.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "bulb", index: 2 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "right = max(right, bulb)", left: "2", op: "max", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "on", value: "{1, 2, 3}" }, { name: "right", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 == 3 → result 2",
          body: "Max equals count again → all three are blue → `result` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "1..3 complete",
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "3" },
                { name: "len(on)", value: "3" },
                { name: "result", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Bulb 5: right = max(3, 5)",
          body:
            "`max(3, 5) = 5`, but only four bulbs are on - so something below 5 must be dark.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "bulb", index: 3 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "found" },
            },
            { kind: "calc", label: "right = max(right, bulb)", left: "3", op: "max", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "on", value: "{1, 2, 3, 5}" }, { name: "right", value: "5", state: "active" }] },
          ],
        },
        {
          title: "5 ≠ 4: bulb 4 is off",
          body:
            "`right = 5` vs `len(on) = 4`: one bulb in 1..5 is missing, and it is 4. `result` stays 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "found" },
              caption: "max is 5, but bulb 4 is dark",
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "5" },
                { name: "len(on)", value: "4" },
                { name: "equal", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Bulb 4: the last hole closes",
          body:
            "`on.add(4)` → `{1, 2, 3, 4, 5}` and `max(5, 4) = 5` - the count finally catches up to the max.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "bulb", index: 4 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "on", value: "{1, 2, 3, 4, 5}" }, { name: "right", value: "5" }] },
          ],
        },
        {
          title: "5 == 5 → result 3",
          body: "Equal → no holes → all blue → `result` becomes 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "1..5 complete",
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "5" },
                { name: "len(on)", value: "5" },
                { name: "result", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "One pass, and `right` only ever grows: O(n) time. The set costs O(n) space - the next approach drops it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "max-only",
      name: "Max only",
      tagline: "After k moments exactly k bulbs are on, so k itself is the count - just compare with the max.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result, right = 0, 0",
        "for k, bulb in enumerate(light, start=1):",
        "    right = max(right, bulb)",
        "    if right == k:      # no gaps in 1..k",
        "        result += 1",
        "return result",
      ],
      code: `def num_times_all_blue(light):
    result, right = 0, 0
    for k, bulb in enumerate(light, 1):
        right = max(right, bulb)
        if right == k:
            result += 1
    return result`,
      steps: [
        {
          title: "k moments → k bulbs on",
          body:
            "After `k` moments exactly `k` bulbs are lit: one new bulb per moment, never repeated.\n\nSo `len(on)` is just `k`! The set from the previous approach is unnecessary - hole-free is the same as `right == k`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              caption: "k = 0 · nothing lit",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "right", value: "0" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "k = 1 · right = max(0, 2)",
          body: "Moment 1 lights bulb 2: `max(0, 2) = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 1: "found" },
            },
            { kind: "calc", label: "right = max(right, bulb)", left: "0", op: "max", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "k", value: "1" }, { name: "right", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2 ≠ 1 → bulb 1 is off",
          body:
            "If every bulb in 1..1 were on, the max could only be 1. It is 2, so bulb 1 is dark.\n\nNo blue moment; `result` stays 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "found" },
              caption: "max 2 > k 1 → a hole",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "right", value: "2" },
                { name: "blue", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 2 · right = max(2, 1)",
          body: "Moment 2 lights bulb 1: `max(2, 1) = 2` - unchanged.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "right = max(right, bulb)", left: "2", op: "max", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "right", value: "2" }] },
          ],
        },
        {
          title: "2 == 2 → result 1",
          body: "Max equals k → 1..2 must all be lit → blue. `result` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found" },
              caption: "1..2 complete",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "right", value: "2" },
                { name: "result", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "k = 3 · right = max(2, 3)",
          body: "Moment 3 lights bulb 3: `max(2, 3) = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "k", index: 2 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "right = max(right, bulb)", left: "2", op: "max", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "k", value: "3" }, { name: "right", value: "3" }] },
          ],
        },
        {
          title: "3 == 3 → result 2",
          body: "Again equal → blue → `result` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "1..3 complete",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "right", value: "3" },
                { name: "result", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "k = 4 · right = max(3, 5)",
          body: "Moment 4 lights bulb 5: `max(3, 5) = 5`. The max jumps ahead of k.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "k", index: 3 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "found" },
            },
            { kind: "calc", label: "right = max(right, bulb)", left: "3", op: "max", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "k", value: "4" }, { name: "right", value: "5", state: "active" }] },
          ],
        },
        {
          title: "5 ≠ 4 → a hole below 5",
          body:
            "The highest lit bulb is 5, but only 4 are lit - so one of 1..5 is off (it is 4). Not blue; `result` stays 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "found" },
              caption: "max 5 > k 4 → a hole",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "4" },
                { name: "right", value: "5" },
                { name: "blue", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 5 · right = max(5, 4)",
          body: "Moment 5 lights bulb 4: `max(5, 4) = 5`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "light",
              values: [2, 1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "k", index: 4 }],
            },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "calc", label: "right = max(right, bulb)", left: "5", op: "max", right: "4", result: "5" },
            { kind: "vars", items: [{ name: "k", value: "5" }, { name: "right", value: "5" }] },
          ],
        },
        {
          title: "5 == 5 → result 3",
          body: "Equal → every bulb 1..5 is lit → blue → `result` becomes 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "1..5 complete",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "right", value: "5" },
                { name: "result", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "One pass, two integers: O(n) time and O(1) space - optimal, since the input still has to be read.\n\nThe insight that made it possible: at moment k exactly k bulbs are on, so \"no holes\" is just `max == k`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
