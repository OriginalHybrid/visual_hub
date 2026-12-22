import type { Lesson } from "../../lib/types";

export const ipToCidr: Lesson = {
  question: 751,
  statement:
    "Given a start IPv4 address `ip` and an integer `n`, cover the `n` consecutive addresses starting at `ip` with as few CIDR blocks as possible. A block `a.b.c.d/p` covers `2^(32-p)` addresses sharing the first `p` bits, and it must start on a multiple of that size.",
  example: {
    input: 'ip = "255.0.0.7", n = 10',
    output: '["255.0.0.7/32","255.0.0.8/29","255.0.0.16/32"]',
    explanation: "1 + 8 + 1 = 10 addresses: /32 covers .7, /29 covers .8-.15, /32 covers .16.",
  },
  tags: ["Bit Manipulation", "Greedy", "String"],
  approaches: [
    {
      id: "one-per-address",
      name: "One /32 per address",
      tagline: "The most literal cover: give every single address its own block.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "start = ip_to_int(ip)",
        "blocks = []",
        "for _ in range(n):",
        '    blocks.append(int_to_ip(start) + "/32")',
        "    start += 1",
        "return blocks",
      ],
      code: `def ip_to_cidr(ip, n):
    start = ip_to_int(ip)
    blocks = []
    for _ in range(n):
        blocks.append(int_to_ip(start) + "/32")
        start += 1
    return blocks`,
      steps: [
        {
          title: "The IP is a base-256 number",
          body:
            "Each octet is one base-256 digit, so `255.0.0.7` is `255·256³ + 0·256² + 0·256 + 7 = 4278190087`. From here on everything is integer arithmetic - converting back at the end is the only string work.\n\nThis integer is `start`, the first address we must cover.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "ip octets",
              values: ["255", "0", "0", "7"],
              indexLabels: [3, 2, 1, 0],
              caption: "octet · 256^position",
            },
            { kind: "calc", left: "255 · 256³", op: "+", right: "7", result: "4278190087" },
            {
              kind: "vars",
              items: [
                { name: "start", value: "4278190087", state: "active" },
                { name: "n", value: "10" },
              ],
            },
          ],
        },
        {
          title: "n = 10 addresses to cover",
          body:
            "The loop body runs once per address, so with `n = 10` we will append ten blocks. A `/32` has `32 - 32 = 0` host bits, so each block holds exactly one address.\n\nThat is valid CIDR - every address is covered exactly once - but nothing is ever shared.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "addresses in a /32", left: "2", op: "**", right: "32 − 32", result: "1" },
            { kind: "vars", items: [{ name: "n", value: "10" }, { name: "blocks so far", value: "0" }] },
          ],
        },
        {
          title: "First block: 255.0.0.7/32",
          body:
            "A `/32` names exactly one address, so the first block is `255.0.0.7/32`. Append it to `blocks`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "blocks",
              values: ["255.0.0.7/32"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "start",
              values: ["255", "0", "0", "7"],
              indexLabels: [3, 2, 1, 0],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "Advance: 4278190087 + 1",
          body:
            "Move to the next address: `4278190087 + 1 = 4278190088`, which is `255.0.0.8`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "4278190087", op: "+", right: "1", result: "4278190088" },
            { kind: "vars", items: [{ name: "start", value: "255.0.0.8", state: "new" }] },
          ],
        },
        {
          title: "Ten rounds → ten blocks",
          body:
            "The loop repeats until every address from `.7` to `.16` owns a block. Coverage is exact, but a `/32` can never merge with its neighbour - this is the worst possible CIDR representation.\n\nThe next approaches ask: which neighbouring addresses could share one bigger block?",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "blocks after 10 rounds",
              values: [
                "255.0.0.7/32",
                "255.0.0.8/32",
                "255.0.0.9/32",
                "255.0.0.10/32",
                "255.0.0.11/32",
                "255.0.0.12/32",
                "255.0.0.13/32",
                "255.0.0.14/32",
                "255.0.0.15/32",
                "255.0.0.16/32",
              ],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
          ],
        },
        {
          title: "Return 10 blocks",
          body:
            "A valid answer, but not a good one. The greedy question is now obvious: at each address, how large a block can we legally start here?",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "10 blocks", sub: "one /32 per address - valid, not minimal" }],
        },
      ],
    },
    {
      id: "try-every-mask",
      name: "Try every mask, keep the largest",
      tagline: "At each address test prefix lengths starting from /0; the first block that is aligned and fits wins.",
      time: "O(33 · blocks)",
      space: "O(blocks)",
      pseudocode: [
        "start = ip_to_int(ip)",
        "blocks = []",
        "while n > 0:",
        "    for prefix in range(33):",
        "        size = 1 << (32 - prefix)",
        "        if start % size == 0 and size <= n:",
        "            break",
        '    blocks.append(int_to_ip(start) + "/" + str(prefix))',
        "    start += size",
        "    n -= size",
        "return blocks",
      ],
      code: `def ip_to_cidr(ip, n):
    start = ip_to_int(ip)
    blocks = []
    while n > 0:
        for prefix in range(33):
            size = 1 << (32 - prefix)
            if start % size == 0 and size <= n:
                break
        blocks.append(int_to_ip(start) + "/" + str(prefix))
        start += size
        n -= size
    return blocks`,
      steps: [
        {
          title: "Same start and n",
          body:
            "`start = 4278190087` (`255.0.0.7`) and `n = 10`. This time each round searches for the **largest** legal block instead of blindly emitting a `/32`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "255 · 256³", op: "+", right: "7", result: "4278190087" },
            { kind: "vars", items: [{ name: "start", value: "4278190087" }, { name: "n", value: "10" }] },
          ],
        },
        {
          title: "A /p block has 2^(32−p) addresses",
          body:
            "For every candidate prefix `p`, compute the block size first: `size = 1 << (32 - p)`. `/28` holds 16, `/29` holds 8, `/32` holds 1.\n\nA block of size `s` is only legal if `start` is a multiple of `s` (it begins on a block boundary) **and** `s` addresses still fit in `n`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "candidate sizes",
              entries: [
                { key: "/28", value: "2⁴ = 16" },
                { key: "/29", value: "2³ = 8" },
                { key: "/30", value: "2² = 4" },
                { key: "/32", value: "2⁰ = 1" },
              ],
            },
            { kind: "calc", label: "e.g. /29", left: "1", op: "<<", right: "32 − 29", result: "8" },
          ],
        },
        {
          title: "At .7 only /32 is aligned",
          body:
            "`start = 4278190087` is odd, and every size except 1 is even - so every `start % size` with `size >= 2` leaves remainder 1 or more. The first success from the large end is `/32`.\n\nThat is 32 failed masks before the break.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "start % size",
              entries: [
                { key: "/28 → 16", value: "4278190087 % 16 = 7 ✗", state: "muted" },
                { key: "/29 → 8", value: "4278190087 % 8 = 7 ✗", state: "muted" },
                { key: "/30 → 4", value: "4278190087 % 4 = 3 ✗", state: "muted" },
                { key: "/31 → 2", value: "4278190087 % 2 = 1 ✗", state: "muted" },
                { key: "/32 → 1", value: "4278190087 % 1 = 0 ✓", state: "found" },
              ],
            },
            { kind: "calc", left: "4278190087", op: "%", right: "2", result: "1", verdictText: "not aligned → /31 impossible" },
          ],
        },
        {
          title: "Emit 255.0.0.7/32",
          body: "The chosen prefix is 32, so append `255.0.0.7/32` - one address covered.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "blocks", values: ["255.0.0.7/32"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "prefix", value: "32" }, { name: "size", value: "1" }] },
          ],
        },
        {
          title: "Advance to .8, n = 9",
          body:
            "`start += 1` gives `255.0.0.8` and `n` drops to 9. The next round searches again from `/0`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "4278190087", op: "+", right: "1", result: "4278190088" },
            { kind: "vars", items: [{ name: "start", value: "255.0.0.8", state: "new" }, { name: "n", value: "9", state: "new" }] },
          ],
        },
        {
          title: "At .8: /28 fails, /29 fits",
          body:
            "`4278190088 % 16 = 8`, so a `/28` would start in the middle of its range - rejected. `4278190088 % 8 = 0` and `8 ≤ 9`, so `/29` breaks the loop.\n\nThis is the largest block that both starts here and fits in the remaining nine addresses.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "start % size",
              entries: [
                { key: "/28 → 16", value: "4278190088 % 16 = 8 ✗", state: "muted" },
                { key: "/29 → 8", value: "4278190088 % 8 = 0 ✓ · 8 ≤ 9 ✓", state: "found" },
              ],
            },
            { kind: "calc", left: "4278190088", op: "%", right: "8", result: "0", verdict: "match", verdictText: "aligned → /29" },
          ],
        },
        {
          title: "Emit 255.0.0.8/29",
          body:
            "`255.0.0.8/29` covers `.8` through `.15` - eight addresses in a single block.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "blocks",
              values: ["255.0.0.7/32", "255.0.0.8/29"],
              states: { 0: "found", 1: "active" },
            },
            { kind: "vars", items: [{ name: "prefix", value: "29" }, { name: "size", value: "8" }] },
          ],
        },
        {
          title: "Advance to .16, n = 1",
          body: "`start = 4278190088 + 8 = 4278190096` (`255.0.0.16`) and `n = 9 - 8 = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "4278190088", op: "+", right: "8", result: "4278190096" },
            { kind: "vars", items: [{ name: "start", value: "255.0.0.16" }, { name: "n", value: "1", state: "new" }] },
          ],
        },
        {
          title: "At .16 alignment is fine, n is the limit",
          body:
            "`.16` is a multiple of 16, 8, 4 and 2 - every mask is aligned. But `n = 1`, so any block larger than one address would overshoot the range: only `/32` satisfies `size <= n`.\n\nAlignment is necessary; fitting is the second gate.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "candidates at .16",
              entries: [
                { key: "/28 → 16", value: "aligned, but 16 > n = 1", state: "muted" },
                { key: "/29 → 8", value: "aligned, but 8 > n = 1", state: "muted" },
                { key: "/30 → 4", value: "aligned, but 4 > n = 1", state: "muted" },
                { key: "/31 → 2", value: "aligned, but 2 > n = 1", state: "muted" },
                { key: "/32 → 1", value: "1 ≤ n → ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Emit .16/32",
          body:
            "Append `255.0.0.16/32`, the last address. Then `n -= 1` makes `n = 0` and the while loop ends.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "blocks",
              values: ["255.0.0.7/32", "255.0.0.8/29", "255.0.0.16/32"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "n", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Return the three blocks",
          body:
            "Same answer as the greedy version - but the search spent up to 33 comparisons per block. The next approach computes the winning mask directly, with no loop over prefixes.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "array", label: "blocks", values: ["255.0.0.7/32", "255.0.0.8/29", "255.0.0.16/32"] },
            { kind: "answer", label: "return", value: "3 blocks", sub: "covers .7 through .16 exactly" },
          ],
        },
      ],
    },
    {
      id: "lowest-set-bit",
      name: "Lowest set bit + n's bit length",
      tagline: "The biggest aligned block is the lowest set bit of start; the biggest block that fits is n's top bit. Take the tighter one.",
      time: "O(32 + log n) blocks",
      space: "O(1)",
      pseudocode: [
        "start = ip_to_int(ip)",
        "blocks = []",
        "while n > 0:",
        "    lowbit = start & -start",
        "    align = 33 - lowbit.bit_length() if lowbit else 0",
        "    mask = max(align, 33 - n.bit_length())",
        '    blocks.append(int_to_ip(start) + "/" + str(mask))',
        "    size = 1 << (32 - mask)",
        "    start += size",
        "    n -= size",
        "return blocks",
      ],
      code: `def ip_to_cidr(ip, n):
    start = ip_to_int(ip)
    blocks = []
    while n > 0:
        lowbit = start & -start
        align = 33 - lowbit.bit_length() if lowbit else 0
        mask = max(align, 33 - n.bit_length())
        blocks.append(int_to_ip(start) + "/" + str(mask))
        size = 1 << (32 - mask)
        start += size
        n -= size
    return blocks`,
      steps: [
        {
          title: "Start at .7 with n = 10",
          body:
            "`start = 4278190087` and `n = 10`. Every round now computes the mask from two facts: how the address is aligned, and how many addresses are left.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "255 · 256³", op: "+", right: "7", result: "4278190087" },
            { kind: "vars", items: [{ name: "start", value: "4278190087" }, { name: "n", value: "10" }] },
          ],
        },
        {
          title: "Round 1: lowbit = start & −start",
          body:
            "`-start` in two's complement flips everything and adds one; ANDing with `start` keeps only the **lowest 1-bit**. That bit is the largest power of two dividing `start` - exactly the biggest block that can start here.\n\n`.7` ends in `...0111`, so the lowest set bit is bit 0: `lowbit = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "last octet of start (.7)",
              chars: true,
              values: ["0", "0", "0", "0", "0", "1", "1", "1"],
              indexLabels: [7, 6, 5, 4, 3, 2, 1, 0],
              states: { 7: "active" },
              pointers: [{ name: "lowest 1", index: 7 }],
            },
            { kind: "calc", left: "4278190087", op: "&", right: "−4278190087", result: "1" },
          ],
        },
        {
          title: "Round 1: align = 33 − 1 = 32",
          body:
            "`lowbit.bit_length()` is 1, so `align = 33 - 1 = 32`: the alignment alone would allow a `/32` at most. Why 33? A 32-bit number with its lowest bit at position `k` has bit length `k + 1`, and the allowed prefix is `32 - k = 33 - (k + 1)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "alignment limit", left: "33", op: "−", right: "1", result: "32" },
            { kind: "vars", items: [{ name: "align", value: "32", state: "active" }, { name: "lowbit", value: "1" }] },
          ],
        },
        {
          title: "Round 1: n = 10 = 1010₂ → 29",
          body:
            "The other limit is `n`: the biggest power of two that fits in 10 addresses. `10` has bit length 4, so `33 - 4 = 29`, i.e. the block may hold at most 8 addresses.\n\nTake the **larger prefix** (the smaller block): `max(32, 29) = 32`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "n = 10 in binary",
              chars: true,
              values: ["1", "0", "1", "0"],
              indexLabels: [3, 2, 1, 0],
              states: { 0: "active" },
            },
            { kind: "calc", label: "n limit", left: "33", op: "−", right: "4", result: "29" },
            {
              kind: "vars",
              label: "mask = max(align, n limit)",
              items: [
                { name: "align", value: "32" },
                { name: "n limit", value: "29" },
                { name: "mask", value: "32", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Round 1: emit 255.0.0.7/32",
          body:
            "Prefix 32 means a one-address block: append `255.0.0.7/32`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "blocks", values: ["255.0.0.7/32"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "mask", value: "32" }] },
          ],
        },
        {
          title: "Round 1: advance by size 1",
          body:
            "`size = 1 << (32 - 32) = 1`, so `start = 4278190088` (`.8`) and `n = 10 - 1 = 9`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "size", left: "1", op: "<<", right: "32 − 32", result: "1" },
            { kind: "calc", left: "4278190087", op: "+", right: "1", result: "4278190088" },
            { kind: "vars", items: [{ name: "start", value: "255.0.0.8" }, { name: "n", value: "9", state: "new" }] },
          ],
        },
        {
          title: "Round 2: lowbit = 8 → align 29",
          body:
            "`.8` is `...1000`, so the lowest set bit is 8: bit_length 4 → `align = 33 - 4 = 29`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "last octet of start (.8)",
              chars: true,
              values: ["0", "0", "0", "0", "1", "0", "0", "0"],
              indexLabels: [7, 6, 5, 4, 3, 2, 1, 0],
              states: { 4: "active" },
              pointers: [{ name: "lowest 1", index: 4 }],
            },
            { kind: "calc", left: "4278190088", op: "&", right: "−4278190088", result: "8" },
            { kind: "calc", left: "33", op: "−", right: "4", result: "29" },
          ],
        },
        {
          title: "Round 2: n = 9 → 29 too → mask 29",
          body:
            "`9` also has bit length 4, so `33 - 4 = 29`. `max(29, 29) = 29` and `size = 1 << 3 = 8`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "n limit", left: "33", op: "−", right: "4", result: "29" },
            {
              kind: "vars",
              label: "mask = max(align, n limit)",
              items: [
                { name: "align", value: "29" },
                { name: "n limit", value: "29" },
                { name: "mask", value: "29", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Round 2: emit 255.0.0.8/29",
          body: "Append the eight-address block - it covers `.8` through `.15`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "blocks", values: ["255.0.0.7/32", "255.0.0.8/29"], states: { 0: "found", 1: "active" } },
          ],
        },
        {
          title: "Round 2: advance by size 8",
          body: "`start = 4278190088 + 8 = 4278190096` (`.16`) and `n = 9 - 8 = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "4278190088", op: "+", right: "8", result: "4278190096" },
            { kind: "vars", items: [{ name: "start", value: "255.0.0.16" }, { name: "n", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Round 3: n = 1 caps the block",
          body:
            "At `.16` the lowest set bit is 16 → bit_length 5 → `align = 28`. But `n = 1` has bit length 1 → `33 - 1 = 32`.\n\n`max(28, 32) = 32`: only one address is left, so only a `/32` fits.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "alignment limit", left: "33", op: "−", right: "5", result: "28" },
            { kind: "calc", label: "n limit", left: "33", op: "−", right: "1", result: "32" },
            {
              kind: "vars",
              label: "mask = max(align, n limit)",
              items: [
                { name: "align", value: "28" },
                { name: "n limit", value: "32" },
                { name: "mask", value: "32", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Round 3: emit .16/32",
          body:
            "Append `255.0.0.16/32`; then `start += 1` and `n -= 1` leave `n = 0`, so the while loop ends.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "blocks",
              values: ["255.0.0.7/32", "255.0.0.8/29", "255.0.0.16/32"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "n", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Return the three blocks",
          body:
            "Every round picks the largest block allowed by both the address alignment and the remaining count - no mask loop needed. `1 + 8 + 1 = 10` addresses are covered by 3 blocks.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "coverage", left: "1", op: "+", right: "8 + 1", result: "10", verdict: "match", verdictText: "equals n" },
            { kind: "answer", label: "return", value: "3 blocks", sub: "255.0.0.7/32 · 255.0.0.8/29 · 255.0.0.16/32" },
          ],
        },
      ],
    },
  ],
};
