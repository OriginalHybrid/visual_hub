import type { Lesson } from "../../lib/types";

export const encodeAndDecodeTinyURL: Lesson = {
  question: 535,
  statement:
    "Design a `Codec` class with two methods: `encode(longUrl)` returns a shortened URL and `decode(shortUrl)` returns the original URL. Any scheme is valid as long as `decode(encode(url)) == url` round-trips for every URL.",
  example: {
    input: 'url = "https://leetcode.com/problems/design-tinyurl"',
    output: '"https://leetcode.com/problems/design-tinyurl"',
    explanation:
      'encode could return "http://tinyurl.com/4e9iAk" - decoding that short URL must give the original URL back.',
  },
  tags: ["Hash Table", "String", "Design"],
  approaches: [
    {
      id: "index-key",
      name: "Index as the key",
      tagline: "Keep every URL in a list; the short URL is just the prefix plus its position.",
      time: "O(1) per call",
      space: "O(n)",
      pseudocode: [
        "urls = []                                  # index -> long URL",
        "def encode(longUrl):",
        "    urls.append(longUrl)",
        "    return PREFIX + str(len(urls) - 1)",
        "def decode(shortUrl):",
        '    index = int(shortUrl.replace(PREFIX, ""))',
        "    return urls[index]",
      ],
      code: `class Codec:
    def __init__(self):
        self.urls = []
        self.prefix = "http://tinyurl.com/"

    def encode(self, longUrl):
        self.urls.append(longUrl)
        return self.prefix + str(len(self.urls) - 1)

    def decode(self, shortUrl):
        index = int(shortUrl.replace(self.prefix, ""))
        return self.urls[index]`,
      steps: [
        {
          title: "Start with an empty list",
          body:
            "The simplest real store is a list where position `i` holds the URL that was shortened `i`-th.\n\nNo hashing, no randomness - the index itself is the key, and every short URL shares the same prefix.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "urls", value: "[]" },
                { name: "prefix", value: '"http://tinyurl.com/"' },
              ],
            },
          ],
        },
        {
          title: "Encode: append the LeetCode URL",
          body:
            "`encode` appends the URL, so the list now has 1 entry. The key is its position, computed as `len(urls) - 1 = 1 - 1 = 0`.\n\nThe computation happens before anything is returned - the index only exists because of the append.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "urls (index → URL)",
              entries: [
                { key: "0", value: "https://leetcode.com/problems/design-tinyurl", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "index = len(urls) − 1",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
            },
          ],
        },
        {
          title: 'Return prefix + "0"',
          body:
            'The short URL is the fixed prefix glued to the key: `"http://tinyurl.com/" + "0"`.\n\nNothing is decoded yet - this is simply what the caller receives.',
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "index", value: "0" },
                { name: "shortUrl", value: '"http://tinyurl.com/0"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Encode a second URL",
          body:
            "Appending another URL grows the list to 2 entries, so the new key is `2 - 1 = 1`.\n\nEvery URL gets its own slot - duplicates included - because the index always increases by one.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "urls (index → URL)",
              entries: [
                { key: "0", value: "https://leetcode.com/problems/design-tinyurl" },
                { key: "1", value: "https://example.com/hello", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "index = len(urls) − 1",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "Decode: strip the prefix",
          body:
            'To decode `"http://tinyurl.com/1"`, remove the fixed prefix: `replace(prefix, "")` leaves `"1"`, and `int("1")` is 1.\n\nThe short URL carries nothing but the key - all the information lives in the list.',
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "shortUrl", value: '"http://tinyurl.com/1"' },
                { name: "stripped", value: '"1"', state: "active" },
                { name: "index", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Look up urls[1]",
          body:
            "Indexing the list returns the URL stored at position 1: `https://example.com/hello`.\n\nThat is the whole decode - one string operation and one list access.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "urls",
              entries: [
                { key: "0", value: "https://leetcode.com/problems/design-tinyurl" },
                { key: "1", value: "https://example.com/hello", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "decode returns", value: "https://example.com/hello", state: "found" }],
            },
          ],
        },
        {
          title: "The LeetCode URL round-trips",
          body:
            'decode("http://tinyurl.com/0") strips to `"0"` → index 0 → the original LeetCode URL.\n\nencode then decode returns exactly the input, which is the only requirement. The cost: the list keeps whole URLs and the short URL leaks insertion order.',
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "urls",
              entries: [
                { key: "0", value: "https://leetcode.com/problems/design-tinyurl", state: "found" },
                { key: "1", value: "https://example.com/hello" },
              ],
            },
            {
              kind: "answer",
              label: "decode(encode(url))",
              value: "https://leetcode.com/problems/design-tinyurl",
              sub: "the exact input URL",
            },
          ],
        },
      ],
    },
    {
      id: "random-key",
      name: "Random key + retry",
      tagline: "Draw a random 6-character key and redraw until it is unused, then store it.",
      time: "O(1) expected",
      space: "O(n)",
      pseudocode: [
        'ALPHABET = "0-9a-zA-Z"              # 62 characters',
        "lookup = {}                        # key -> long URL",
        "def encode(longUrl):",
        "    key = random 6 chars from ALPHABET",
        "    while key in lookup:",
        "        key = random 6 chars from ALPHABET",
        "    lookup[key] = longUrl",
        "    return PREFIX + key",
        "def decode(shortUrl):",
        '    return lookup[shortUrl.replace(PREFIX, "")]',
      ],
      code: `import random

class Codec:
    def __init__(self):
        self.alphabet = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
        self.lookup = {}
        self.prefix = "http://tinyurl.com/"

    def encode(self, longUrl):
        key = "".join(random.choice(self.alphabet) for _ in range(6))
        while key in self.lookup:
            key = "".join(random.choice(self.alphabet) for _ in range(6))
        self.lookup[key] = longUrl
        return self.prefix + key

    def decode(self, shortUrl):
        return self.lookup[shortUrl.replace(self.prefix, "")]`,
      steps: [
        {
          title: "Generate a key first",
          body:
            'Pick an opaque 6-character key from the 62-character alphabet `0-9a-zA-Z` - that is 62⁶ ≈ 56.8 billion possibilities.\n\nSay this call produced `"4e9iAk"`. Nothing is stored yet; the key is only computed.',
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "alphabet", value: "62 chars" },
                { name: "key", value: '"4e9iAk"', state: "active" },
              ],
            },
            { kind: "hash", label: "lookup", entries: [], emptyHint: "empty - nothing stored yet" },
          ],
        },
        {
          title: 'Is "4e9iAk" taken?',
          body:
            "Before storing, check the dictionary: `key in lookup`. It is empty, so the answer is **no** - the key is free.\n\nThis check is exactly why the loop exists: a random key could already belong to another URL.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "lookup", entries: [], emptyHint: '"4e9iAk" not found → free' },
            { kind: "vars", items: [{ name: "key in lookup", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Store and return",
          body:
            'The key is free, so `lookup["4e9iAk"] = longUrl` and the method returns `prefix + key`.\n\nThe map is the only state - decode is a single lookup.',
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "4e9iAk", value: "https://leetcode.com/problems/design-tinyurl", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "shortUrl", value: '"http://tinyurl.com/4e9iAk"', state: "new" }],
            },
          ],
        },
        {
          title: "Second URL: the key repeats",
          body:
            'Encoding a different URL, suppose the RNG happens to produce `"4e9iAk"` again.\n\nThe key is computed first - the collision check comes next, never before.',
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "new longUrl", value: "https://example.com/hello" },
                { name: "key", value: '"4e9iAk"', state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [{ key: "4e9iAk", value: "https://leetcode.com/problems/design-tinyurl" }],
            },
          ],
        },
        {
          title: "Collision → regenerate",
          body:
            '`"4e9iAk" in lookup` is now True, so the while loop runs again and draws `"x7Kp2q"`. Repeat until the key is unused - with 56.8 billion keys this rarely loops more than once.',
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "4e9iAk", value: "https://leetcode.com/problems/design-tinyurl", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "key", value: '"x7Kp2q"', state: "new" }] },
          ],
        },
        {
          title: "Store under the new key",
          body:
            "The regenerated key is free, so the second URL is stored and the method returns `http://tinyurl.com/x7Kp2q`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "4e9iAk", value: "https://leetcode.com/problems/design-tinyurl" },
                { key: "x7Kp2q", value: "https://example.com/hello", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Decode: strip and look up",
          body:
            '`decode("http://tinyurl.com/4e9iAk")` removes the prefix to get `"4e9iAk"` and indexes the dictionary - the LeetCode URL comes back.\n\nRandom keys are unpredictable, but collisions must still be handled, and the same URL can get different keys on different calls.',
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "4e9iAk", value: "https://leetcode.com/problems/design-tinyurl", state: "found" },
                { key: "x7Kp2q", value: "https://example.com/hello" },
              ],
            },
            {
              kind: "answer",
              label: "decode returns",
              value: "https://leetcode.com/problems/design-tinyurl",
              sub: "key 4e9iAk → original URL",
            },
          ],
        },
      ],
    },
    {
      id: "counter-two-maps",
      name: "Counter + two maps",
      tagline: "A monotonic counter mints unique keys, and a URL→key map makes encoding idempotent.",
      time: "O(1) per call",
      space: "O(n)",
      pseudocode: [
        "url_to_key = {}                # long URL -> key",
        "key_to_url = {}                # key -> long URL",
        "next_id = 0",
        "def encode(longUrl):",
        "    if longUrl in url_to_key:",
        "        return PREFIX + url_to_key[longUrl]",
        "    key = str(next_id); next_id += 1",
        "    url_to_key[longUrl] = key",
        "    key_to_url[key] = longUrl",
        "    return PREFIX + key",
        "def decode(shortUrl):",
        '    return key_to_url[shortUrl.replace(PREFIX, "")]',
      ],
      code: `class Codec:
    def __init__(self):
        self.url_to_key = {}
        self.key_to_url = {}
        self.next_id = 0
        self.prefix = "http://tinyurl.com/"

    def encode(self, longUrl):
        if longUrl in self.url_to_key:
            return self.prefix + self.url_to_key[longUrl]
        key = str(self.next_id)
        self.next_id += 1
        self.url_to_key[longUrl] = key
        self.key_to_url[key] = longUrl
        return self.prefix + key

    def decode(self, shortUrl):
        return self.key_to_url[shortUrl.replace(self.prefix, "")]`,
      steps: [
        {
          title: "Two maps and a counter",
          body:
            "`url_to_key` answers *have I shortened this URL already?*; `key_to_url` answers *what URL belongs to this key?*. `next_id` hands out keys `0, 1, 2, …`, so a key can never collide.\n\nBoth maps start empty and the counter starts at 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "url_to_key", entries: [], emptyHint: "empty" },
            { kind: "hash", label: "key_to_url", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "next_id", value: "0" }] },
          ],
        },
        {
          title: "Encode: is this URL known?",
          body:
            "Encoding the LeetCode URL first checks `url_to_key`. The map is empty, so the lookup misses - this URL has never been shortened.\n\nOnly after a miss is a new key minted.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "url_to_key", entries: [], emptyHint: "URL not found → miss" },
            {
              kind: "vars",
              items: [
                { name: "longUrl", value: "https://leetcode.com/problems/design-tinyurl" },
                { name: "in url_to_key", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Mint key "0" and bump',
          body:
            'The key is the counter as a string: `str(0) = "0"`. Then the counter increments to 1 so the next URL gets a fresh key.\n\nThe key is computed before either map is touched.',
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "key", value: '"0"', state: "active" },
                { name: "next_id", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "next_id after the bump", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "url_to_key: remember the URL",
          body:
            'First write: `url_to_key["https://leetcode.com/problems/design-tinyurl"] = "0"`.\n\nNow encoding the same URL again can short-circuit instead of minting key 1.',
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "url_to_key",
              entries: [
                { key: "https://leetcode.com/problems/design-tinyurl", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "key_to_url: remember the key",
          body:
            'Second write: `key_to_url["0"] = longUrl`. This is the direction decode needs.\n\nThe method returns `http://tinyurl.com/0`.',
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "key_to_url",
              entries: [
                { key: "0", value: "https://leetcode.com/problems/design-tinyurl", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "shortUrl", value: '"http://tinyurl.com/0"', state: "new" }] },
          ],
        },
        {
          title: "Same URL again → same short URL",
          body:
            "Encoding the LeetCode URL a second time: the lookup in `url_to_key` now **hits**, so the method returns the stored short URL immediately.\n\nNo new key is minted (`next_id` stays 1) and the maps do not grow - that is idempotence.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "url_to_key",
              entries: [
                { key: "https://leetcode.com/problems/design-tinyurl", value: "0", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "next_id", value: "1" },
                { name: "returned", value: '"http://tinyurl.com/0"', state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Next URL: miss → key "1"',
          body:
            'A different URL misses the lookup, so a key is minted: `str(1) = "1"`, then `next_id` becomes 2.\n\nEach key is handed out exactly once.',
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "next_id after the bump",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: '"1"', state: "active" },
                { name: "next_id", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Store the second URL",
          body:
            'Both maps get the new pair: `url_to_key["https://example.com/hello"] = "1"` and `key_to_url["1"] = "https://example.com/hello"`.',
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "url_to_key",
              entries: [
                { key: "https://leetcode.com/problems/design-tinyurl", value: "0" },
                { key: "https://example.com/hello", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "key_to_url",
              entries: [
                { key: "0", value: "https://leetcode.com/problems/design-tinyurl" },
                { key: "1", value: "https://example.com/hello", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Decode: one lookup",
          body:
            '`decode("http://tinyurl.com/0")` strips the prefix to `"0"` and returns `key_to_url["0"]` - the LeetCode URL round-trips.\n\nNo collisions, no wasted retries, and the same URL always maps to the same short URL: this is the cleanest design.',
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "key_to_url",
              entries: [
                { key: "0", value: "https://leetcode.com/problems/design-tinyurl", state: "found" },
                { key: "1", value: "https://example.com/hello" },
              ],
            },
            {
              kind: "answer",
              label: "decode(encode(url))",
              value: "https://leetcode.com/problems/design-tinyurl",
              sub: "O(1) per call · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
