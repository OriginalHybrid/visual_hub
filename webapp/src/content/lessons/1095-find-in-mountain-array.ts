import type { Lesson } from "../../lib/types";

export const findInMountainArray: Lesson = {
  question: 1095,
  statement:
    "A **mountain array** strictly increases up to a peak index, then strictly decreases. You cannot read it directly - only through `mountain_arr.get(index)` and `mountain_arr.length()`. Given `target`, return the **smallest** index where `target` appears, or `-1`. `get` calls are expensive, so the expected solution uses `O(log n)` of them.",
  example: {
    input: "mountain_arr = [-1,0,3,5,9,12,11,8,2], target = 2",
    output: "8",
    explanation: "The array rises to 12 at index 5, then falls - 2 only appears at index 8.",
  },
  tags: ["Array", "Binary Search", "Interactive"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Ask get(i) for every index from the left and stop at the first match.",
      time: "O(n) get calls",
      space: "O(1)",
      pseudocode: ["for i in 0..length-1:", "    if get(i) == target:", "        return i", "return -1"],
      code: `def find_in_mountain_array(target, mountain_arr):
    for i in range(mountain_arr.length()):
        if mountain_arr.get(i) == target:
            return i
    return -1`,
      steps: [
        {
          title: "Probe every index",
          body:
            "The most literal solution: ask `get(i)` for every index from left to right. Because we scan left to right, the first match is automatically the smallest index.\n\nThe mountain shape is completely ignored - `n` indexes means up to `n` expensive calls.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "2" },
                { name: "get calls", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: -1 == 2?",
          body:
            "First probe: `get(0) = -1`. Compute the equality test `-1 == 2` - False, so index 0 is not the answer and the scan moves on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "-1", op: "==", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "get calls", value: "1" }] },
          ],
        },
        {
          title: "i = 5: 12 == 2?",
          body:
            "Indexes 1-4 are all misses too, and the scan reaches the peak: `get(5) = 12`. Compute `12 == 2` - False.\n\nThe scan has no idea the values will now only decrease - it keeps walking blindly.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "12", op: "==", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "get calls", value: "6" }] },
          ],
        },
        {
          title: "i = 7: 8 == 2?",
          body:
            "Down the far side now: `get(7) = 8`. Compute `8 == 2` - False again.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "compare" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", left: "8", op: "==", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "get calls", value: "8" }] },
          ],
        },
        {
          title: "i = 8: 2 == 2 → True",
          body:
            "`get(8) = 2` equals the target: compute `2 == 2` - True. This index is a match.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 8: "compare" },
              pointers: [{ name: "i", index: 8 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "found at index 8",
            },
          ],
        },
        {
          title: "Return 8",
          body:
            "Return `i = 8`.\n\nWorst case this probes every element once - `n` calls to `get`. For a million-element mountain that is a million expensive calls, while the problem expects about 20.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 8: "found" },
              pointers: [{ name: "i", index: 8, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "8", sub: "9 get() calls for 9 elements" },
          ],
        },
      ],
    },
    {
      id: "linear-peak-two-searches",
      name: "Walk to the peak, then binary search",
      tagline: "Climb to the peak once, then binary search the rising side and the falling side separately.",
      time: "O(n) get calls",
      space: "O(1)",
      pseudocode: [
        "n = length()",
        "peak = 0",
        "while peak+1 < n and get(peak) < get(peak+1):",
        "    peak += 1",
        "def search(lo, hi, ascending):",
        "    while lo <= hi:",
        "        mid = (lo + hi) // 2",
        "        val = get(mid)",
        "        if val == target: return mid",
        "        if (val < target) == ascending: lo = mid + 1",
        "        else: hi = mid - 1",
        "    return -1",
        "i = search(0, peak, True)",
        "return i if i != -1 else search(peak+1, n-1, False)",
      ],
      code: `def find_in_mountain_array(target, mountain_arr):
    n = mountain_arr.length()
    peak = 0
    while peak + 1 < n and mountain_arr.get(peak) < mountain_arr.get(peak + 1):
        peak += 1
    def search(lo, hi, ascending):
        while lo <= hi:
            mid = (lo + hi) // 2
            val = mountain_arr.get(mid)
            if val == target:
                return mid
            if (val < target) == ascending:
                lo = mid + 1
            else:
                hi = mid - 1
        return -1
    i = search(0, peak, True)
    return i if i != -1 else search(peak + 1, n - 1, False)`,
      steps: [
        {
          title: "Climb until the slope turns down",
          body:
            "On a mountain, walking right while `get(peak) < get(peak + 1)` must end exactly at the peak. Start at `peak = 0`: `get(0) = -1` and `get(1) = 0`. Compute `-1 < 0` - True, so step right.\n\nThe same comparison repeats until it turns False.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "peak", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "-1 < 0?", tone: "amber" }],
            },
            { kind: "calc", left: "-1", op: "<", right: "0", result: "True" },
          ],
        },
        {
          title: "Peak = 5 (value 12)",
          body:
            "At `peak = 5`: `get(5) = 12` and `get(6) = 11`. Compute `12 < 11` - False, so the slope turned down and index 5 is the peak.\n\nThis climb costs up to `n` get calls - the expensive part of this approach.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "The climb is linear",
            text: "A mountain that rises almost to the end makes the while loop walk almost the whole array before any binary search starts.",
          },
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 5: "found", 6: "compare" },
              pointers: [{ name: "peak", index: 5, tone: "mint" }],
            },
            { kind: "calc", left: "12", op: "<", right: "11", result: "False" },
            { kind: "vars", items: [{ name: "peak", value: "5" }] },
          ],
        },
        {
          title: "Rising side [0..5]: mid = 2",
          body:
            "Now binary search the rising half `[0..5]`, where values increase. Compute the middle first: `mid = (0 + 5) // 2 = 2`, holding `get(2) = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 2: "active" },
              window: { from: 0, to: 5 },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 5 },
              ],
            },
            { kind: "calc", label: "mid", left: "(0 + 5)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Compare 3 with target 2",
          body:
            "First the equality test: `3 == 2` is False. Then the direction test on a rising slope: `3 < 2` is False.\n\nA value above the target on the rising side means the target can only be to the left.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 2: "compare" },
              window: { from: 0, to: 5 },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 5 },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False" },
            { kind: "calc", left: "3", op: "<", right: "2", result: "False" },
          ],
        },
        {
          title: "Move hi = mid - 1 = 1",
          body:
            "Since 3 > 2 and everything right of `mid` is even larger, the range `[2..5]` is discarded: `hi = mid - 1 = 1`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 2: "out", 3: "out", 4: "out", 5: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "hi", value: "1", state: "new" }] },
          ],
        },
        {
          title: "mid = 0: -1 < 2 → lo = 1",
          body:
            "Range `[0..1]`: `mid = 0`, `get(0) = -1`. Compute `-1 < 2` - True, so on the rising side the target must be to the right: `lo = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 0: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "mint" },
                { name: "hi", index: 1 },
              ],
            },
            { kind: "calc", left: "-1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "mid = 1: 0 < 2 → lo = 2, empty",
          body:
            "Now `mid = 1`, `get(1) = 0`. Compute `0 < 2` - True again, so `lo = 2`.\n\nBut `hi = 1`, so `lo > hi`: the rising side contains no 2 and the helper returns `-1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 0: "out", 1: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 1 },
              ],
            },
            { kind: "calc", left: "0", op: "<", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "result", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Falling side [6..8]: mid = 7",
          body:
            "The peak itself was already covered, so search `[peak+1..8] = [6..8]` with `ascending = False`. Compute `mid = (6 + 8) // 2 = 7` and read `get(7) = 8`. Compute `8 == 2` - False.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 7: "active" },
              window: { from: 6, to: 8 },
              pointers: [
                { name: "lo", index: 6 },
                { name: "mid", index: 7, tone: "mint" },
                { name: "hi", index: 8 },
              ],
            },
            { kind: "calc", label: "mid", left: "(6 + 8)", op: "//", right: "2", result: "7" },
            { kind: "calc", left: "8", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "8 < 2 is False, but the slope falls → lo = 8",
          body:
            "On the falling side the direction test flips: `(val < target) == ascending` becomes `False == False`, which is True. A value **above** the target means the target is further right, so `lo = mid + 1 = 8`.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "One helper, two directions",
            text: "The ascending flag is the only difference: on the rising side go right when val < target, on the falling side go right when val > target.",
          },
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 6: "out" },
              pointers: [
                { name: "lo", index: 8 },
                { name: "hi", index: 8 },
              ],
            },
            { kind: "calc", left: "8", op: "<", right: "2", result: "False" },
          ],
        },
        {
          title: "mid = 8: 2 == 2 → return 8",
          body:
            "Range `[8..8]`: `mid = 8`, `get(8) = 2`. Compute `2 == 2` - True, so the helper returns 8 and the function returns it too (the first search had returned -1).\n\nThe two binary searches cost `O(log n)` gets each, but the linear climb still dominated: `O(n)` overall.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 8: "found" },
              pointers: [{ name: "mid", index: 8, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "found at index 8",
            },
            { kind: "answer", label: "return", value: "8", sub: "rising search -1, falling search 8" },
          ],
        },
      ],
    },
    {
      id: "binary-peak-two-searches",
      name: "Binary-search the peak, then both sides",
      tagline: "Find the peak in O(log n) by comparing mid with mid+1, then binary search the rising and falling sides.",
      time: "O(log n) get calls",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, length() - 1",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if get(mid) < get(mid+1): lo = mid + 1",
        "    else: hi = mid",
        "def search(lo, hi, ascending):",
        "    while lo <= hi:",
        "        mid = (lo + hi) // 2",
        "        val = get(mid)",
        "        if val == target: return mid",
        "        if (val < target) == ascending: lo = mid + 1",
        "        else: hi = mid - 1",
        "    return -1",
        "i = search(0, lo, True)",
        "return i if i != -1 else search(lo+1, length()-1, False)",
      ],
      code: `def find_in_mountain_array(target, mountain_arr):
    lo, hi = 0, mountain_arr.length() - 1
    while lo < hi:                        # find the peak
        mid = (lo + hi) // 2
        if mountain_arr.get(mid) < mountain_arr.get(mid + 1):
            lo = mid + 1
        else:
            hi = mid
    def search(lo, hi, ascending):         # then search one slope
        while lo <= hi:
            mid = (lo + hi) // 2
            val = mountain_arr.get(mid)
            if val == target:
                return mid
            if (val < target) == ascending:
                lo = mid + 1
            else:
                hi = mid - 1
        return -1
    i = search(0, lo, True)                # rising side first
    return i if i != -1 else search(lo + 1, mountain_arr.length() - 1, False)`,
      steps: [
        {
          title: "Peak search: range [0..8]",
          body:
            "The peak splits the array into a rising side and a falling side, so find it first - with binary search, not by walking. Keep a range `[lo, hi]` that must contain the peak: `lo = 0`, `hi = 8`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 8, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "2" }] },
          ],
        },
        {
          title: "mid = 4: 9 < 12 → climbing",
          body:
            "Compute the middle: `mid = (0 + 8) // 2 = 4`. Then compare `get(4) = 9` with its right neighbour `get(5) = 12`: `9 < 12` is True.\n\nStill climbing means the peak is at `mid + 1` or further right.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 4: "compare", 5: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 4 },
                { name: "hi", index: 8, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 5, label: "9 < 12?", tone: "amber" }],
            },
            { kind: "calc", label: "mid", left: "(0 + 8)", op: "//", right: "2", result: "4" },
            { kind: "calc", left: "9", op: "<", right: "12", result: "True" },
          ],
        },
        {
          title: "lo = mid + 1 = 5",
          body:
            "Climbing means everything up to `mid` is on the rising side, below the peak: `lo = mid + 1 = 5`. Indexes 0-4 are discarded.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 5 },
                { name: "hi", index: 8, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "lo", value: "5", state: "new" }] },
          ],
        },
        {
          title: "mid = 6: 11 < 8 → descending",
          body:
            "Range `[5..8]`: `mid = (5 + 8) // 2 = 6`. Compare `get(6) = 11` with `get(7) = 8`: `11 < 8` is False - we are descending, so the peak is at `mid` or to its left.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 6: "compare", 7: "compare" },
              pointers: [
                { name: "lo", index: 5 },
                { name: "mid", index: 6 },
                { name: "hi", index: 8, tone: "mint" },
              ],
              connectors: [{ from: 6, to: 7, label: "11 < 8?", tone: "amber" }],
            },
            { kind: "calc", label: "mid", left: "(5 + 8)", op: "//", right: "2", result: "6" },
            { kind: "calc", left: "11", op: "<", right: "8", result: "False" },
          ],
        },
        {
          title: "hi = mid = 6",
          body:
            "Descending means indexes 7 and 8 are past the peak: `hi = mid = 6`. Note `hi` keeps `mid` - `mid` itself can still be the peak.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 5 },
                { name: "hi", index: 6, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "hi", value: "6", state: "new" }] },
          ],
        },
        {
          title: "mid = 5: 12 < 11 → hi = 5, peak",
          body:
            "Range `[5..6]`: `mid = 5`. Compare `get(5) = 12` with `get(6) = 11`: `12 < 11` is False, so `hi = 5`.\n\nNow `lo == hi == 5` and the loop stops - index 5 is the peak.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 5: "found", 6: "compare" },
              pointers: [{ name: "lo = hi", index: 5, tone: "mint" }],
            },
            { kind: "calc", left: "12", op: "<", right: "11", result: "False" },
            { kind: "vars", items: [{ name: "peak", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Rising side [0..5]: mid = 2",
          body:
            "Now search the rising side `[0..5]` for target 2: `mid = (0 + 5) // 2 = 2`, holding `get(2) = 3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 2: "active" },
              window: { from: 0, to: 5 },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 5 },
              ],
            },
            { kind: "calc", label: "mid", left: "(0 + 5)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "3 == 2? No · 3 < 2? No → hi = 1",
          body:
            "Equality first: `3 == 2` is False. Direction next, on a rising slope: `3 < 2` is False, so the target must be to the left.\n\nApply the move: `hi = mid - 1 = 1`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 2: "out", 3: "out", 4: "out", 5: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False" },
            { kind: "calc", left: "3", op: "<", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "hi", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Left side exhausts: -1",
          body:
            "Range `[0..1]`: `mid = 0`, `get(0) = -1 < 2` → `lo = 1`; then `mid = 1`, `get(1) = 0 < 2` → `lo = 2`.\n\n`lo > hi`, so the helper returns `-1` - no 2 on the rising side.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 0: "out", 1: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 1 },
              ],
            },
            { kind: "calc", left: "0", op: "<", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "search result", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Falling side [6..8]: mid = 7",
          body:
            "Search `[peak+1..8]` with `ascending = False`: `mid = (6 + 8) // 2 = 7`, `get(7) = 8`. Equality: `8 == 2` is False.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 7: "active" },
              window: { from: 6, to: 8 },
              pointers: [
                { name: "lo", index: 6 },
                { name: "mid", index: 7, tone: "mint" },
                { name: "hi", index: 8 },
              ],
            },
            { kind: "calc", label: "mid", left: "(6 + 8)", op: "//", right: "2", result: "7" },
            { kind: "calc", left: "8", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "8 < 2 is False, but the slope falls → lo = 8",
          body:
            "On the falling side the direction test flips: `(val < target) == ascending` becomes `False == False`, which is True. A value **above** the target means the target is further right, so `lo = mid + 1 = 8`.",
          pseudoLine: 11,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "One helper, two directions",
            text: "The ascending flag is the only difference: on the rising side go right when val < target, on the falling side go right when val > target.",
          },
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 6: "out", 7: "out" },
              pointers: [
                { name: "lo", index: 8 },
                { name: "hi", index: 8 },
              ],
            },
            { kind: "calc", left: "8", op: "<", right: "2", result: "False" },
          ],
        },
        {
          title: "mid = 8: 2 == 2 → return 8",
          body:
            "Range `[8..8]`: `mid = 8`, `get(8) = 2`. Compute `2 == 2` - True, the helper returns 8, and since the rising search returned -1 the function returns 8.\n\nPeak search plus two searches: about `3 · log n` get calls - `O(log n)` overall.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "mountain_arr",
              values: [-1, 0, 3, 5, 9, 12, 11, 8, 2],
              states: { 8: "found" },
              pointers: [{ name: "mid", index: 8, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "found at index 8",
            },
            { kind: "answer", label: "return", value: "8", sub: "O(log n) get calls · O(1) space" },
          ],
        },
      ],
    },
  ],
};
