import type { Lesson } from "../../lib/types";

export const searchSuggestionsSystem: Lesson = {
  question: 1268,
  statement:
    "You are given a list of products and a search word. After each character of the search word is typed, suggest at most 3 products whose names start with the typed prefix, sorted in lexicographical order.",
  example: {
    input: 'products = ["mobile","mouse","moneypot","monitor","mousepad"], searchWord = "mouse"',
    output: '[["mobile","moneypot","monitor"],["mobile","moneypot","monitor"],["mouse","mousepad"],["mouse","mousepad"],["mouse","mousepad"]]',
    explanation: 'After "m" all five match; after "mo" still five (top 3 shown); after "mou" only mouse and mousepad.',
  },
  tags: ["String", "Sorting", "Trie"],
  approaches: [
    {
      id: "filter-each-prefix",
      name: "Filter each prefix",
      tagline: "For every prefix, test all products and keep the 3 smallest.",
      time: "O(P·n log n)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for i in 1..len(searchWord):",
        "    prefix = searchWord[:i]",
        "    matches = sorted(p for p in products if p starts with prefix)",
        "    result.append(matches[:3])",
        "return result",
      ],
      code: `def suggested_products(products, search_word):
    result = []
    for i in range(1, len(search_word) + 1):
        prefix = search_word[:i]
        matches = sorted(p for p in products if p.startswith(prefix))
        result.append(matches[:3])
    return result`,
      steps: [
        {
          title: 'Type "m" → all 5 match',
          body:
            "The prefix `\"m\"` matches every product - they all start with m. Sort them and keep the first three: `mobile, moneypot, monitor`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "products", values: ["mobile", "mouse", "moneypot", "monitor", "mousepad"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "array", label: "top 3", values: ["mobile", "moneypot", "monitor"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: 'Type "mo" → still 5',
          body: "`\"mo\"` still matches all five (`mouse`, `moneypot`, `monitor`, `mousepad`, `mobile`), so the top 3 are the same.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "products", values: ["mobile", "mouse", "moneypot", "monitor", "mousepad"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "array", label: "top 3", values: ["mobile", "moneypot", "monitor"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: 'Type "mou" → only 2 remain',
          body:
            "Now only `mouse` and `mousepad` start with `\"mou\"`. Fewer than three matches is fine - the suggestion list is just shorter.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "products", values: ["mobile", "mouse", "moneypot", "monitor", "mousepad"], states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "found" } },
            { kind: "array", label: "top 3", values: ["mouse", "mousepad"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: '"mous" and "mouse" → same pair',
          body: "The prefix only gets stricter, so the two longest prefixes still match exactly `mouse` and `mousepad`.",
          pseudoLine: 5,
          codeLine: 7,
          note: { kind: "warn", title: "Redundant sorting", text: "The product list is filtered and sorted again for every prefix - the sorted-scan approach removes that." },
          visual: [
            { kind: "array", label: "result", values: ["[mobile, moneypot, monitor]", "[mobile, moneypot, monitor]", "[mouse, mousepad]", "[mouse, mousepad]", "[mouse, mousepad]"] },
          ],
        },
      ],
    },
    {
      id: "sorted-scan",
      name: "Sort once, scan",
      tagline: "Sort products a single time; each prefix starts where the previous matches started.",
      time: "O(n log n + P·k)",
      space: "O(1) extra",
      pseudocode: [
        "sort products",
        "lo = 0",
        "for i in 1..len(searchWord):",
        "    prefix = searchWord[:i]",
        "    while lo < n and products[lo] < prefix: lo += 1",
        "    take up to 3 products from lo that start with prefix",
      ],
      code: `def suggested_products(products, search_word):
    products.sort()
    result, lo = [], 0
    for i in range(1, len(search_word) + 1):
        prefix = search_word[:i]
        while lo < len(products) and products[lo] < prefix:
            lo += 1
        block = []
        j = lo
        while j < len(products) and len(block) < 3 and products[j].startswith(prefix):
            block.append(products[j])
            j += 1
        result.append(block)
    return result`,
      steps: [
        {
          title: "Sort once",
          body: "Sorted: `mobile, monitor, moneypot, mouse, mousepad`.\n\nLexicographic order is exactly the order suggestions must appear in - so we never need to sort again.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "sorted products", values: ["mobile", "monitor", "moneypot", "mouse", "mousepad"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
          ],
        },
        {
          title: 'Prefix "m": lo stays 0, take 3',
          body: "No product is smaller than `\"m\"`, so `lo = 0` and the first three are `mobile, monitor, moneypot`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "products", values: ["mobile", "monitor", "moneypot", "mouse", "mousepad"], states: { 0: "found", 1: "found", 2: "found" }, pointers: [{ name: "lo", index: 0 }] },
          ],
        },
        {
          title: 'Prefix "mou": lo advances past "mon…"',
          body:
            "`monitor` and `moneypot` are smaller than `\"mou\"`, so `lo` moves forward to `mouse`. The two matches are taken from there.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "products", values: ["mobile", "monitor", "moneypot", "mouse", "mousepad"], states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found" }, pointers: [{ name: "lo", index: 3 }] },
          ],
        },
        {
          title: "Why it is faster",
          body: "Each product is skipped at most once across the whole search: `lo` only moves forward. Total work is the sort plus a linear walk.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [{ kind: "hash", label: "cost", entries: [{ key: "sort", value: "O(n log n)" }, { key: "scan", value: "O(P + n)" }, { key: "total", value: "O(n log n + P)" }] }],
        },
      ],
    },
    {
      id: "trie",
      name: "Trie of products",
      tagline: "Store the products in a trie; each prefix node already knows its 3 best words.",
      time: "O(n·L + P·L)",
      space: "O(n·L)",
      pseudocode: [
        "build trie inserting sorted products",
        "at each node keep the first 3 words passing through",
        "for each prefix, walk the trie and read the node's 3 words",
      ],
      code: `def suggested_products(products, search_word):
    trie = {}
    for word in sorted(products):
        node = trie
        for ch in word:
            node = node.setdefault(ch, {})
            node.setdefault("words", []).append(word)
    result = []
    node = trie
    for ch in search_word:
        if not node or ch not in node:
            node = None
            result.append([])
            continue
        node = node[ch]
        result.append(node["words"][:3])
    return result`,
      steps: [
        {
          title: "Insert sorted products",
          body: "Each character becomes an edge; every node along a word stores that word (kept to 3 entries).",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: 'trie["m"]', entries: [{ key: "words", value: "mobile, monitor, moneypot" }] },
            { kind: "hash", label: 'trie["m"]["o"]', entries: [{ key: "words", value: "mobile, monitor, moneypot" }] },
          ],
        },
        {
          title: "Walk with each prefix character",
          body: 'Typing "m" reads the node `m` - the list is already computed and sorted.',
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            { kind: "array", label: 'node "m"', values: ["mobile", "monitor", "moneypot"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: 'At "mou" the node has 2 words',
          body: "Following o → u leads to a node reached only by mouse and mousepad.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            { kind: "array", label: 'node "mou"', values: ["mouse", "mousepad"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Queries are O(1) per character",
          body: "After the one-time trie build, each typed character is one edge lookup - ideal when many searches share the same products.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [{ kind: "hash", label: "cost", entries: [{ key: "build", value: "O(n·L)" }, { key: "per prefix", value: "O(1)" }] }],
        },
      ],
    },
  ],
};
