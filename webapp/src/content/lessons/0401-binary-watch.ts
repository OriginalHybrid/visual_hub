import type { Lesson } from "../../lib/types";

export const binaryWatch: Lesson = {
  question: 401,
  statement:
    "A binary watch shows the time with LEDs: 4 for the hour (0-11) and 6 for the minute (0-59). Given `turnedOn`, the number of LEDs that are lit, return every possible time the watch can display, formatted `H:MM` - no leading zero on the hour, two digits for the minute.",
  example: {
    input: "turnedOn = 1",
    output: '["0:01","0:02","0:04","0:08","0:16","0:32","1:00","2:00","4:00","8:00"]',
    explanation:
      "One lit LED is either a single hour bit (1, 2, 4, 8) or a single minute bit (1, 2, 4, 8, 16, 32).",
  },
  tags: ["Bit Manipulation", "Enumeration"],
  approaches: [
    {
      id: "enumerate-all",
      name: "Enumerate every time",
      tagline: "The watch only has 720 displays - count the lit LEDs of each and keep the ones that match.",
      time: "O(1) - 12 × 60 fixed",
      space: "O(1)",
      pseudocode: [
        "times = []",
        "for h in 0..11:",
        "    for m in 0..59:",
        "        if ones(h) + ones(m) == turnedOn:",
        '            times.append(f"{h}:{m:02d}")',
        "return times",
      ],
      code: `def read_binary_watch(turned_on):
    times = []
    for h in range(12):
        for m in range(60):
            if bin(h).count('1') + bin(m).count('1') == turned_on:
                times.append(f"{h}:{m:02d}")
    return times`,
      steps: [
        {
          title: "720 displays, one rule",
          body:
            "A display is just two binary numbers: the hour uses 4 LEDs (weights 8 4 2 1, max 11) and the minute uses 6 (weights 32 16 8 4 2 1, max 59). That gives 12 × 60 = **720 displays**.\n\nWith `turnedOn` LEDs lit we can afford to try them all: count the 1-bits of h and m, and keep the display when the total matches. `bin(x).count('1')` counts those bits - `bin(3)` is `'0b11'` → 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "hour LEDs",
              values: ["0", "0", "0", "0"],
              indexLabels: [8, 4, 2, 1],
              caption: "4 LEDs · values 0-11",
            },
            {
              kind: "array",
              label: "minute LEDs",
              values: ["0", "0", "0", "0", "0", "0"],
              indexLabels: [32, 16, 8, 4, 2, 1],
              caption: "6 LEDs · values 0-59",
            },
            {
              kind: "vars",
              items: [
                { name: "turnedOn", value: "1" },
                { name: "displays", value: "12 × 60 = 720" },
              ],
            },
          ],
        },
        {
          title: "h = 0, m = 0: zero lit",
          body:
            "First display: `0:00`. Both parts are 0, so `bin(0).count('1') = 0` for the hour **and** for the minute.\n\n`lit = 0 + 0 = 0`, and `0 == 1` is False - nothing is appended.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "h = 0",
              values: ["0", "0", "0", "0"],
              indexLabels: [8, 4, 2, 1],
            },
            {
              kind: "array",
              label: "m = 0",
              values: ["0", "0", "0", "0", "0", "0"],
              indexLabels: [32, 16, 8, 4, 2, 1],
            },
            {
              kind: "calc",
              label: "lit = ones(h) + ones(m)",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdict: "too-small",
              verdictText: "0 ≠ 1 → skip",
            },
          ],
        },
        {
          title: "m = 1: keep 0:01",
          body:
            "Next: `h = 0, m = 1`. Minute 1 is `000001` - exactly one LED - and the hour is still 0, so `0 + 1 = 1`.\n\nThe total equals `turnedOn`, so the time is appended: `0:01` (`:02d` pads the minute to two digits).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "h = 0",
              values: ["0", "0", "0", "0"],
              indexLabels: [8, 4, 2, 1],
            },
            {
              kind: "array",
              label: "m = 1",
              values: ["0", "0", "0", "0", "0", "1"],
              indexLabels: [32, 16, 8, 4, 2, 1],
              states: { 5: "found" },
            },
            {
              kind: "calc",
              label: "lit = ones(0) + ones(1)",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "= turnedOn → append",
            },
            { kind: "array", label: "times", values: ["0:01"], states: { 0: "found" } },
          ],
        },
        {
          title: "m = 3: 0 + 2 = 2 → skip",
          body:
            "Minute 3 is `11` in binary, so it lights **two** LEDs: `0 + 2 = 2`, which is more than `turnedOn = 1` - skipped.\n\nPowers of two are the opposite case: 1, 2, 4, 8, 16 and 32 each have exactly one 1-bit, so with h = 0 they all pass the same `0 + 1 = 1` test.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "m = 3",
              values: ["0", "0", "0", "0", "1", "1"],
              indexLabels: [32, 16, 8, 4, 2, 1],
              states: { 4: "found", 5: "found" },
            },
            {
              kind: "calc",
              label: "lit = ones(0) + ones(3)",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > 1 → skip",
            },
            { kind: "vars", items: [{ name: "times", value: '["0:01", "0:02"]' }] },
          ],
        },
        {
          title: "h = 1: 1 + 0 = 1 → keep 1:00",
          body:
            "After m = 32 the list holds six times, `0:01` through `0:32`. Now `h = 1` - `0001`, one LED - and `m = 0`, so `1 + 0 = 1` again and `1:00` is appended.\n\nThe same happens for h = 2, 4 and 8: each is a single bit.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "h = 1",
              values: ["0", "0", "0", "1"],
              indexLabels: [8, 4, 2, 1],
              states: { 3: "found" },
            },
            {
              kind: "array",
              label: "times so far",
              values: ["0:01", "0:02", "0:04", "0:08", "0:16", "0:32", "1:00"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            {
              kind: "calc",
              label: "lit = ones(1) + ones(0)",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "= turnedOn → append",
            },
          ],
        },
        {
          title: "h = 1, m = 1: 1 + 1 = 2 → skip",
          body:
            "Now both parts have a lit LED: `1 + 1 = 2`. Two LEDs do not fit `turnedOn = 1`, so nothing is appended.\n\nThis is why most of the 720 displays are rejected - the total must be exactly `turnedOn`, not at least.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "h = 1",
              values: ["0", "0", "0", "1"],
              indexLabels: [8, 4, 2, 1],
              states: { 3: "found" },
            },
            {
              kind: "array",
              label: "m = 1",
              values: ["0", "0", "0", "0", "0", "1"],
              indexLabels: [32, 16, 8, 4, 2, 1],
              states: { 5: "found" },
            },
            {
              kind: "calc",
              label: "lit = ones(1) + ones(1)",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > 1 → skip",
            },
          ],
        },
        {
          title: "h = 8: the tenth time",
          body:
            "`8` is `1000` - still one LED - so `1 + 0 = 1` and `8:00` is appended. That is the tenth time: 6 with h = 0 and 4 with m = 0.\n\nAny h ≥ 9 has at least two 1-bits (`9 = 1001`), and every minute above 0 adds more - none of them can match again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "h = 8",
              values: ["1", "0", "0", "0"],
              indexLabels: [8, 4, 2, 1],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "times",
              values: ["0:01", "0:02", "0:04", "0:08", "0:16", "0:32", "1:00", "2:00", "4:00", "8:00"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            {
              kind: "calc",
              label: "lit = ones(8) + ones(0)",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "= turnedOn → append",
            },
          ],
        },
        {
          title: "Return the ten times",
          body:
            "The double loop ends and `times` is returned. All 720 displays were checked once - O(1) because the watch is fixed, but 720 checks for only 10 answers.\n\nThe next approach counts bits faster; the last one skips most displays entirely.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "times (final)",
              values: ["0:01", "0:02", "0:04", "0:08", "0:16", "0:32", "1:00", "2:00", "4:00", "8:00"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            { kind: "answer", label: "return", value: "10 times", sub: "6 with h = 0 · 4 with m = 0" },
          ],
        },
      ],
    },
    {
      id: "kernighan-count",
      name: "Kernighan bit count",
      tagline: "x & (x - 1) erases the lowest 1-bit, so counting bits takes one AND per 1 - not per bit position.",
      time: "O(1) - at most 8 ANDs per display",
      space: "O(1)",
      pseudocode: [
        "count(x): count = 0",
        "while x:",
        "    x = x & (x - 1)",
        "    count += 1",
        "times = []",
        "for h in 0..11, m in 0..59:",
        "    if count(h) + count(m) == turnedOn:",
        '        times.append(f"{h}:{m:02d}")',
        "return times",
      ],
      code: `def read_binary_watch(turned_on):
    def count_bits(x):
        count = 0
        while x:
            x &= x - 1
            count += 1
        return count
    times = []
    for h in range(12):
        for m in range(60):
            if count_bits(h) + count_bits(m) == turned_on:
                times.append(f"{h}:{m:02d}")
    return times`,
      steps: [
        {
          title: "x & (x - 1) clears the lowest 1",
          body:
            "Counting bits does not need a binary string. `x & (x - 1)` erases the **lowest** 1-bit of x: subtracting 1 borrows through the trailing zeros, flipping the lowest 1 to 0 and everything below it to 1; the AND keeps only the bits above.\n\nTake x = 6 = `110`: x - 1 = 5 = `101`, and `110 & 101 = 100` = 4. One AND removed exactly one 1-bit.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "x = 6",
              chars: true,
              values: ["1", "1", "0"],
              states: { 1: "active" },
              caption: "the lowest 1-bit is the rightmost 1 of the string",
            },
            { kind: "array", label: "x - 1 = 5", chars: true, values: ["1", "0", "1"] },
            { kind: "calc", left: "110", op: "&", right: "101", result: "100" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4", state: "new" },
                { name: "count", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "6 → 4 → 0: two 1-bits",
          body:
            "Repeat with x = 4 = `100`: x - 1 = `011`, and `100 & 011 = 000`. Now x = 0, the while stops, and `count = 2` - exactly the number of 1-bits of 6.\n\nThe loop runs once per **1-bit**, not once per bit position: 0 finishes instantly and sparse numbers are cheap.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "x = 4", chars: true, values: ["1", "0", "0"], states: { 0: "active" } },
            { kind: "array", label: "x - 1 = 3", chars: true, values: ["0", "1", "1"] },
            { kind: "calc", left: "100", op: "&", right: "011", result: "000" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0", state: "new" },
                { name: "count", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "h = 0: while never runs",
          body:
            "`count_bits(0)`: x = 0, so `while x` is False immediately and count stays 0. The minute is 0 too, so `lit = 0 + 0 = 0` - not 1 → skip.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "hour", value: "count_bits(0) = 0" },
                { name: "minute", value: "count_bits(0) = 0" },
              ],
            },
            {
              kind: "calc",
              label: "lit = 0 + 0",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdict: "too-small",
              verdictText: "0 ≠ 1 → skip",
            },
          ],
        },
        {
          title: "m = 1: one AND → 0:01",
          body:
            "`1 & 0 = 0`: one AND, so count = 1 for the minute. Adding the hour's 0 gives `0 + 1 = 1` → append `0:01`.\n\nThe next minute, 2 = `10`, behaves identically - `10 & 01 = 00`. Notice the order: first the bit count, then the sum, then the decision.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "count_bits(1)", left: "1", op: "&", right: "0", result: "0" },
            { kind: "calc", label: "lit", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "= turnedOn → append" },
            { kind: "array", label: "times", values: ["0:01"], states: { 0: "found" } },
          ],
        },
        {
          title: "m = 3: two ANDs → skip",
          body:
            "`3` is `11`: `3 & 2 = 2` (count 1), then `2 & 1 = 0` (count 2). The minute alone needs two LEDs, so `0 + 2 = 2 > 1` → skip.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "first AND", left: "11", op: "&", right: "10", result: "10" },
            { kind: "calc", label: "second AND", left: "10", op: "&", right: "01", result: "00" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
            {
              kind: "calc",
              label: "lit",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > 1 → skip",
            },
          ],
        },
        {
          title: "m = 4: 100 & 011 = 0",
          body:
            "For a power of two, x - 1 is all ones below it: `4 & 3 = 0`. One AND, count 1 → `0 + 1 = 1` → append `0:04`.\n\nThe same single AND handles 8, 16 and 32 - every power of two has exactly one 1-bit.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "count_bits(4)", left: "100", op: "&", right: "011", result: "000" },
            { kind: "calc", label: "lit", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "= turnedOn → append" },
            { kind: "array", label: "times", values: ["0:01", "0:02", "0:04"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "h = 8: 1000 & 0111 = 0",
          body:
            "The hour side behaves the same: `8 & 7 = 0` - one AND, count 1. `1 + 0 = 1` → append `8:00`, the tenth and last time.\n\n`9 = 1001` would need two ANDs, `10 = 1010` two, `11 = 1011` three - none can match `turnedOn = 1`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "count_bits(8)", left: "1000", op: "&", right: "0111", result: "0000" },
            {
              kind: "array",
              label: "times",
              values: ["0:01", "0:02", "0:04", "0:08", "0:16", "0:32", "1:00", "2:00", "4:00", "8:00"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
          ],
        },
        {
          title: "Return the same ten times",
          body:
            "Same answer, cheaper counting: at most 3 ANDs for an hour and 5 for a minute, because 11 and 59 have 3 and 5 one-bits.\n\nWe still visit all 720 displays though. The last approach stops visiting the impossible ones.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "10 times", sub: "same list · at most 8 ANDs per display" },
          ],
        },
      ],
    },
    {
      id: "bucket-by-popcount",
      name: "Bucket by LED count",
      tagline: "Precompute which hours and minutes use each LED count, then only pair buckets that add up to turnedOn.",
      time: "O(1) - only valid pairs are visited",
      space: "O(1)",
      pseudocode: [
        "hours = 4 empty buckets, minutes = 6 empty buckets",
        "for h in 0..11: hours[ones(h)].append(h)",
        "for m in 0..59: minutes[ones(m)].append(m)",
        "times = []",
        "for hb in 0..min(turnedOn, 3):",
        "    mb = turnedOn - hb",
        "    if mb > 5: continue",
        "    for h in hours[hb], m in minutes[mb]:",
        '        times.append(f"{h}:{m:02d}")',
        "return times",
      ],
      code: `def read_binary_watch(turned_on):
    hours = [[] for _ in range(4)]
    minutes = [[] for _ in range(6)]
    for h in range(12):
        hours[bin(h).count('1')].append(h)
    for m in range(60):
        minutes[bin(m).count('1')].append(m)
    times = []
    for hb in range(min(turned_on, 3) + 1):
        mb = turned_on - hb
        if mb > 5:
            continue
        for h in hours[hb]:
            for m in minutes[mb]:
                times.append(f"{h}:{m:02d}")
    return times`,
      steps: [
        {
          title: "Bucket hours by LED count",
          body:
            "Flip the question: instead of testing each display, precompute for every LED count which values use it. The hour is at most 11 = `1011` - 3 bits - so 4 buckets, `hours[b]` = the hours with exactly b 1-bits.\n\nBucket 1 holds 1, 2, 4 and 8: the hours a single hour LED can show.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "h",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 1: "found", 2: "found", 4: "found", 8: "found" },
              caption: "hours with one 1-bit are highlighted",
            },
            {
              kind: "hash",
              label: "hours",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1, 2, 4, 8", state: "found" },
                { key: "2", value: "3, 5, 6, 9, 10" },
                { key: "3", value: "7, 11" },
              ],
            },
          ],
        },
        {
          title: "Bucket minutes the same way",
          body:
            "The minute is at most 59 = `111011` - 5 bits - so 6 buckets, filled by the same one-line loop.\n\nMost minutes have 2 or 3 LEDs lit (15 and 20 of them); only 0 and the six powers of two are single-LED minutes.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "minutes",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1, 2, 4, 8, 16, 32", state: "found" },
                { key: "2", value: "15 values: 3, 5, 6, 9, 10, …" },
                { key: "3", value: "20 values: 7, 11, 13, 14, …" },
                { key: "4", value: "14 values: 15, 23, 27, …" },
                { key: "5", value: "4 values: 31, 47, 55, 59" },
              ],
            },
            { kind: "vars", items: [{ name: "buckets", value: "1 + 6 + 15 + 20 + 14 + 4 = 60 minutes" }] },
          ],
        },
        {
          title: "Pair buckets that sum to 1",
          body:
            "A display with `turnedOn` LEDs needs `hb` hour-LEDs plus `mb = turnedOn - hb` minute-LEDs. For turnedOn = 1: hb = 0 pairs with mb = 1, and hb = 1 pairs with mb = 0.\n\nBoth minute buckets exist (0..5), so both pairs survive. The loop stops at `min(turnedOn, 3)` - a fourth hour LED is impossible.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "hb = 0", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "mb = 1 exists" },
            { kind: "calc", label: "hb = 1", left: "1", op: "+", right: "0", result: "1", verdict: "match", verdictText: "mb = 0 exists" },
            {
              kind: "vars",
              items: [
                { name: "hb range", value: "0..min(1, 3) = 0..1" },
                { name: "mb", value: "1 - hb" },
              ],
            },
          ],
        },
        {
          title: "hb = 0 → six minute times",
          body:
            "`hours[0] = [0]` and `minutes[1] = [1, 2, 4, 8, 16, 32]`: pair the single hour 0 with each of the six minutes - `1 × 6 = 6` times.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "pairs", left: "1", op: "×", right: "6", result: "6" },
            {
              kind: "array",
              label: "times",
              values: ["0:01", "0:02", "0:04", "0:08", "0:16", "0:32"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "hb = 1 → four hour times",
          body:
            "`hours[1] = [1, 2, 4, 8]` and `minutes[0] = [0]`: `4 × 1 = 4` more times.\n\nhb = 2 is never tried - the range ended at hb = 1 - and it would need mb = -1 anyway.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "pairs", left: "4", op: "×", right: "1", result: "4" },
            {
              kind: "array",
              label: "times",
              values: ["1:00", "2:00", "4:00", "8:00"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return the ten times",
          body:
            "`6 + 4 = 10` times, in the same order as the brute force. Only valid bucket pairs are visited - no display with the wrong LED count is ever built.\n\nFor turnedOn = 4 the four pairs contain 14 + 80 + 75 + 12 = 181 valid combinations instead of 720 tested displays.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "total", left: "6", op: "+", right: "4", result: "10" },
            { kind: "answer", label: "return", value: "10 times", sub: "only valid hb + mb pairs are visited" },
          ],
        },
      ],
    },
  ],
};
