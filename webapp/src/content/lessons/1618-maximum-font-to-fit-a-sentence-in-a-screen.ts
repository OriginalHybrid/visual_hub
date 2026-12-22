import type { Lesson } from "../../lib/types";

export const maximumFontToFitASentence: Lesson = {
  question: 1618,
  statement:
    "Display `text` on a single line of a screen `w` wide and `h` tall, choosing a size from `fonts` (sorted ascending). A `FontInfo` object reports `getWidth(size, ch)` for every character and `getHeight(size)` for the line, and both never shrink as the size grows. Return the largest usable font size, or `-1`.",
  example: {
    input: 'text = "helloworld", w = 80, h = 20, fonts = [6,8,10,12,14,16,18,24,36]',
    output: "6",
    explanation: "Size 6 fits the 80×20 screen; every larger size on the list does not.",
  },
  tags: ["String", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Try every font size",
      tagline: "Walk the fonts from smallest to largest, measure the text each time, and remember the last size that fits.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "for size in fonts:",
        "    if getHeight(size) > h: continue",
        "    width = sum(getWidth(size, c) for c in text)",
        "    if width <= w: best = size",
        "return best",
      ],
      code: `def max_font(text, w, h, fonts, font_info):
    best = -1
    for size in fonts:
        if font_info.getHeight(size) > h:
            continue
        width = sum(font_info.getWidth(size, c) for c in text)
        if width <= w:
            best = size
    return best`,
      steps: [
        {
          title: "Set the screen: 80 × 20",
          body:
            "`text = \"helloworld\"` has 10 characters, the screen is `w = 80` wide and `h = 20` tall, and `fonts` lists 9 available sizes in ascending order.\n\nFor the trace, picture a monospaced font: at size `s` every character is `s` px wide and the line is `3s` px tall. The real `FontInfo` is a black box - only the monotonic guarantee (`bigger size → wider and taller`) matters.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "The predicate is monotone",
            text: "If a size fits, every smaller size fits too, because both the width and the height can only shrink. That single fact powers the binary-search approach later.",
          },
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["h", "e", "l", "l", "o", "w", "o", "r", "l", "d"],
              chars: true,
            },
            {
              kind: "array",
              label: "fonts",
              values: [6, 8, 10, 12, 14, 16, 18, 24, 36],
            },
            {
              kind: "vars",
              items: [
                { name: "w", value: "80" },
                { name: "h", value: "20" },
                { name: "len(text)", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Size 6: the height",
          body:
            "The code checks the height before touching the text: `getHeight(6) = 3 × 6 = 18`.\n\nNothing is decided yet - just the measurement.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "height at 6", left: "3", op: "×", right: "6", result: "18" },
            { kind: "vars", items: [{ name: "h", value: "20" }] },
          ],
        },
        {
          title: "Size 6: the width",
          body:
            "18 is not greater than 20, so the loop continues and measures the line character by character: ten characters, each 6 px wide, so `10 × 6 = 60`.\n\nEvery character cell is highlighted because every one is visited.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text at size 6",
              values: ["h", "e", "l", "l", "o", "w", "o", "r", "l", "d"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "active", 8: "active", 9: "active" },
            },
            { kind: "calc", label: "width at 6", left: "10 chars", op: "×", right: "6 px", result: "60 px" },
          ],
        },
        {
          title: "Size 6 fits → best = 6",
          body:
            "Compare both measurements with the screen: `18 ≤ 20` and `60 ≤ 80`. Both hold, so size 6 is usable and `best` becomes 6.\n\nBecause the list is ascending, the loop keeps going - a later size may fit as well.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "height check", left: "18", op: "≤", right: "20", result: "pass", verdict: "match", verdictText: "the line fits vertically" },
            { kind: "calc", label: "width check", left: "60", op: "≤", right: "80", result: "pass", verdict: "match", verdictText: "the text fits horizontally" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Size 8 is taller: 3 × 8 = 24",
          body:
            "Next size, same first measurement: `3 × 8 = 24`.\n\nAt size 8 the height is the only number the code computes before deciding.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "height at 8", left: "3", op: "×", right: "8", result: "24" },
          ],
        },
        {
          title: "24 > 20 → skip size 8",
          body:
            "`getHeight(8) = 24` is larger than the screen height `h = 20`, so the `continue` fires immediately - the width is never even computed.\n\n`best` stays 6.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "height check", left: "24", op: ">", right: "20", result: "too tall", verdict: "too-big", verdictText: "skip size 8" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "muted" }] },
          ],
        },
        {
          title: "Size 10 is worse still",
          body:
            "Size 10 measures 30 tall and 100 wide - it fails both checks. Every size after it is at least as large in both dimensions, so none of 12, 14, 16, 18, 24, 36 can fit either.\n\nThe scan still visits all of them, one by one - that is its weakness.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "height check", left: "30", op: ">", right: "20", result: "too tall", verdict: "too-big" },
            { kind: "calc", label: "width check", left: "100", op: ">", right: "80", result: "too wide", verdict: "too-big" },
          ],
        },
        {
          title: "Return best = 6",
          body:
            "The loop ends after the last font and returns the last size that fit - 6. Nine sizes were tried, even though only the first one passed.\n\nThe list is sorted by size, so the answers form a prefix of `fonts`: that is exactly what the next approaches exploit.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "fonts (fits?)",
              values: [6, 8, 10, 12, 14, 16, 18, 24, 36],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              caption: "yes, then no for everything larger",
            },
            { kind: "answer", label: "return", value: "6", sub: "the largest font size that fits" },
          ],
        },
      ],
    },
    {
      id: "count-then-scan",
      name: "Character counts + scan",
      tagline: "Count the letters once so each size costs at most 26 multiplications instead of a walk over the whole text.",
      time: "O(n + 26 · m)",
      space: "O(1)",
      pseudocode: [
        "count = Counter(text)",
        "best = -1",
        "for size in fonts:",
        "    if getHeight(size) > h: continue",
        "    width = sum(cnt * getWidth(size, c) for c, cnt in count.items())",
        "    if width <= w: best = size",
        "return best",
      ],
      code: `from collections import Counter

def max_font(text, w, h, fonts, font_info):
    count = Counter(text)
    best = -1
    for size in fonts:
        if font_info.getHeight(size) > h:
            continue
        width = sum(cnt * font_info.getWidth(size, c) for c, cnt in count.items())
        if width <= w:
            best = size
    return best`,
      steps: [
        {
          title: "Count the letters once",
          body:
            "`\"helloworld\"` has 7 distinct letters: `l` appears 3 times, `o` twice, and `h, e, w, r, d` once - 10 characters in total.\n\nThe width of the text is a weighted sum, so the counts are all we ever need from it: `width = Σ count[c] × getWidth(size, c)`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "h", value: "1" },
                { key: "e", value: "1" },
                { key: "l", value: "3" },
                { key: "o", value: "2" },
                { key: "w", value: "1" },
                { key: "r", value: "1" },
                { key: "d", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "7" }, { name: "total", value: "10" }] },
          ],
        },
        {
          title: "Size 6: one width per letter",
          body:
            "Height first: `3 × 6 = 18 ≤ 20` - it passes. Now the width: at size 6 every letter is 6 px wide, so the only repeated work is `l`: `3 × 6 = 18` in one multiplication instead of 3 + 3 + 3.\n\nAdding the seven products gives 60.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count × width at size 6",
              entries: [
                { key: "h", value: "1 × 6 = 6" },
                { key: "e", value: "1 × 6 = 6" },
                { key: "l", value: "3 × 6 = 18", state: "active" },
                { key: "o", value: "2 × 6 = 12" },
                { key: "w", value: "1 × 6 = 6" },
                { key: "r", value: "1 × 6 = 6" },
                { key: "d", value: "1 × 6 = 6" },
              ],
            },
            { kind: "calc", label: "height at 6", left: "3", op: "×", right: "6", result: "18", verdict: "match", verdictText: "18 ≤ h = 20" },
            { kind: "calc", label: "width", left: "6+6+18+12+6+6+6", op: "=", right: "60", result: "60 px" },
          ],
        },
        {
          title: "60 ≤ 80 → best = 6",
          body:
            "The weighted width is 60, the same number as before - but it came from 7 width lookups instead of 10, and the gap grows with repeated text.\n\nBoth checks pass, so `best = 6`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "60", op: "≤", right: "80", result: "best = 6", verdict: "match", verdictText: "size 6 fits" },
          ],
        },
        {
          title: "Size 8: rejected by height",
          body:
            "`getHeight(8) = 24 > 20`, so the loop skips size 8 before touching `count` at all.\n\nCounting letters saves work per check, but the loop still inspects every font - here 8 more after this one.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "height check", left: "24", op: ">", right: "20", result: "skip", verdict: "too-big" },
            { kind: "vars", items: [{ name: "width calls at size 8", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Sizes 10 … 36: all skipped",
          body:
            "Every larger size is at least as tall, so all of them hit the same `continue`. The final answer is still 6.\n\nThe remaining waste is the number of sizes examined, not the cost per size.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "fonts (fits?)",
              values: [6, 8, 10, 12, 14, 16, 18, 24, 36],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
            },
          ],
        },
        {
          title: "Return best = 6",
          body:
            "Precomputing the counts turns each size check into at most 26 multiplications, so the total is `O(n + 26 · m)`. Good - but with 100000 fonts it still does 100000 checks.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "6", sub: "same answer, fewer width lookups per size" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on fonts",
      tagline: "The fits-prefix is sorted, so probe the middle and throw away half the fonts every time.",
      time: "O(n + 26 · log m)",
      space: "O(1)",
      pseudocode: [
        "count = Counter(text)",
        "fits(size) = height <= h and weighted width <= w",
        "lo, hi = 0, len(fonts) - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if fits(fonts[mid]): lo = mid + 1    # a larger size may still fit",
        "    else: hi = mid - 1                  # too big: discard mid and up",
        "return fonts[hi] if hi >= 0 else -1",
      ],
      code: `from collections import Counter

def max_font(text, w, h, fonts, font_info):
    count = Counter(text)

    def fits(size):
        if font_info.getHeight(size) > h:
            return False
        width = sum(cnt * font_info.getWidth(size, c) for c, cnt in count.items())
        return width <= w

    lo, hi = 0, len(fonts) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if fits(fonts[mid]):
            lo = mid + 1
        else:
            hi = mid - 1
    return fonts[hi] if hi >= 0 else -1`,
      steps: [
        {
          title: "Fits is monotone: T … T F … F",
          body:
            "Because widths and heights never shrink with size, the 9 fonts answer like `T T T T T T T T T` up to some point and `F` after it - here just `T F F F F F F F F`.\n\nWe need the **last** `T`. A sorted boolean array is exactly what binary search is for: keep a range `[lo, hi]` and probe its middle.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "fonts",
              values: [6, 8, 10, 12, 14, 16, 18, 24, 36],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 8, tone: "mint" },
              ],
              caption: "unknown answers - the middle probe decides which half survives",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "8" },
              ],
            },
          ],
        },
        {
          title: "mid = 4 → probe size 14",
          body:
            "`mid = (0 + 8) // 2 = 4`, so the first probe is `fonts[4] = 14`.\n\nMeasure its height: `3 × 14 = 42`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "fonts",
              values: [6, 8, 10, 12, 14, 16, 18, 24, 36],
              states: { 4: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 4, tone: "accent" },
                { name: "hi", index: 8, tone: "mint" },
              ],
            },
            { kind: "calc", label: "height at 14", left: "3", op: "×", right: "14", result: "42" },
          ],
        },
        {
          title: "42 > 20 → hi = 3",
          body:
            "Size 14 does not fit - and since larger sizes only get taller, nothing above it can fit either. The upper half is discarded: `hi = mid - 1 = 3`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "fonts",
              values: [6, 8, 10, 12, 14, 16, 18, 24, 36],
              states: { 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "height check", left: "42", op: ">", right: "20", result: "reject", verdict: "too-big", verdictText: "discard 14 and everything above" },
          ],
        },
        {
          title: "mid = 1 → size 8 fails too",
          body:
            "Now `lo = 0, hi = 3`, so `mid = 1` and the probe is `fonts[1] = 8`. Height `3 × 8 = 24` is still too tall.\n\n`hi = mid - 1 = 0`: sizes 8, 10 and 12 are gone without ever being measured individually.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "fonts",
              values: [6, 8, 10, 12, 14, 16, 18, 24, 36],
              states: { 1: "compare", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1, tone: "accent" },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "height at 8", left: "3", op: "×", right: "8", result: "24", verdict: "too-big", verdictText: "24 > h = 20 → hi = 0" },
          ],
        },
        {
          title: "mid = 0 → size 6 fits",
          body:
            "`lo = hi = 0`, so probe `fonts[0] = 6`: height `3 × 6 = 18 ≤ 20` and width `10 × 6 = 60 ≤ 80`. It fits.\n\nNow the lower half is irrelevant too - we already have a fitting size - so `lo = mid + 1 = 1` and the search range becomes empty.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "fonts",
              values: [6, 8, 10, 12, 14, 16, 18, 24, 36],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [{ name: "mid = lo = hi", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "height at 6", left: "3", op: "×", right: "6", result: "18", verdict: "match", verdictText: "18 ≤ 20" },
            { kind: "calc", label: "width at 6", left: "10", op: "×", right: "6", result: "60", verdict: "match", verdictText: "60 ≤ 80 → lo = 1" },
          ],
        },
        {
          title: "lo = 1 > hi = 0 → stop",
          body:
            "The range is empty: `hi` sits on the last size that fit, `lo` one past it. The code returns `fonts[hi] = fonts[0] = 6` (and `-1` if `hi` had fallen below 0).\n\nOnly 3 sizes were probed instead of 9 - and because each probe halves the range, 100000 fonts would need about 17 probes.",
          pseudoLine: 8,
          codeLine: 19,
          note: {
            kind: "tip",
            title: "Why hi is the answer",
            text: "Every time a probe fits we move lo above it; every time it fails we move hi below it. When the loop ends, hi is exactly the last fitting index.",
          },
          visual: [
            {
              kind: "array",
              label: "fonts (fits?)",
              values: [6, 8, 10, 12, 14, 16, 18, 24, 36],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "hi", index: 0, tone: "mint" },
                { name: "lo", index: 1 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "probes", value: "3 of 9", state: "active" },
                { name: "T, F split", value: "1 yes · 8 no" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "fonts[hi] with hi = 0" },
          ],
        },
      ],
    },
  ],
};
