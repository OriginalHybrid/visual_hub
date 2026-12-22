import type { Lesson } from "../../lib/types";

export const designAuthenticationManager: Lesson = {
  question: 1797,
  statement:
    "Design `AuthenticationManager`, which hands out tokens with a time-to-live of `timeToLive` seconds. `generate(tokenId, currentTime)` creates or replaces a token expiring at `currentTime + timeToLive`; `renew(tokenId, currentTime)` pushes an unexpired token's expiry to `currentTime + timeToLive` and ignores missing or already expired tokens; `countUnexpiredTokens(currentTime)` returns how many tokens have an expiry strictly greater than `currentTime`.",
  example: {
    input:
      'AuthenticationManager(5); renew("aaa", 1); generate("aaa", 2); countUnexpiredTokens(6); generate("bbb", 7); renew("aaa", 8); renew("bbb", 10); countUnexpiredTokens(15)',
    output: "[null, null, null, 1, null, null, null, 0]",
    explanation:
      "With TTL 5: aaa is generated at 2 and expires at 7, so count(6) sees 1. At 8 aaa is already expired and cannot be renewed; bbb (expiry 12) is renewed at 10 to 15. At time 15 both are expired (expiry <= time), so the last count is 0.",
  },
  tags: ["Hash Table", "Design", "Ordered Set"],
  approaches: [
    {
      id: "dict-full-sweep",
      name: "Dict + full sweep",
      tagline: "A plain dict of expiry times, purged completely on every call.",
      time: "O(n) per operation",
      space: "O(n)",
      pseudocode: [
        "tokens = {}                    # tokenId -> expiry",
        "def purge(now):",
        "    tokens = {t: e for t, e in tokens.items() if e > now}",
        "def generate(tokenId, now):",
        "    purge(now)",
        "    tokens[tokenId] = now + ttl",
        "def renew(tokenId, now):",
        "    purge(now)",
        "    if tokenId in tokens:",
        "        tokens[tokenId] = now + ttl",
        "def countUnexpiredTokens(now):",
        "    purge(now)",
        "    return len(tokens)",
      ],
      code: `class AuthenticationManager:
    def __init__(self, timeToLive):
        self.ttl = timeToLive
        self.tokens = {}

    def _purge(self, now):
        self.tokens = {t: e for t, e in self.tokens.items() if e > now}

    def generate(self, tokenId, currentTime):
        self._purge(currentTime)
        self.tokens[tokenId] = currentTime + self.ttl

    def renew(self, tokenId, currentTime):
        self._purge(currentTime)
        if tokenId in self.tokens:
            self.tokens[tokenId] = currentTime + self.ttl

    def countUnexpiredTokens(self, currentTime):
        self._purge(currentTime)
        return len(self.tokens)`,
      steps: [
        {
          title: "TTL 5, empty token map",
          body:
            "The manager needs two fields: the fixed lifetime `ttl` and a dict mapping each token id to the moment it expires.\n\nA token is valid while `expiry > currentTime`; at `expiry <= currentTime` it is already dead. `tokens` starts empty.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "tokens (tokenId → expiry)", entries: [], emptyHint: "no tokens yet" },
            { kind: "vars", items: [{ name: "ttl", value: "5" }] },
          ],
        },
        {
          title: "renew(aaa, 1): nothing to renew",
          body:
            "First `_purge(1)`: the dict is empty, so nothing is dropped. Then the lookup `\"aaa\" in self.tokens` is false - no such token - so renew returns without doing anything.\n\nRenewing a missing token is a silent no-op, not an error.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "tokens (tokenId → expiry)", entries: [], emptyHint: "no tokens yet" },
            {
              kind: "vars",
              items: [
                { name: "currentTime", value: "1" },
                { name: "aaa in tokens?", value: "no", state: "muted" },
                { name: "returns", value: "None" },
              ],
            },
          ],
        },
        {
          title: "generate(aaa, 2): expiry = 2 + 5",
          body:
            "Purge at time 2 removes nothing (the dict is still empty). The new token will expire at `currentTime + ttl` - compute that before storing anything: `2 + 5 = 7`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "tokens (tokenId → expiry)", entries: [], emptyHint: "no tokens yet" },
            { kind: "calc", label: "expiry = currentTime + ttl", left: "2", op: "+", right: "5", result: "7" },
          ],
        },
        {
          title: "Store aaa → 7",
          body:
            "`self.tokens[\"aaa\"] = 7`. From now on aaa is valid at any time strictly below 7.\n\nAt time 7 it is expired - that boundary matters in a few steps.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [{ key: "aaa", value: "expiry 7", state: "new" }],
            },
            { kind: "vars", items: [{ name: "currentTime", value: "2" }] },
          ],
        },
        {
          title: "count(6): aaa is still alive → 1",
          body:
            "Purge at 6 checks `7 <= 6` - false, so aaa stays. Then `len(self.tokens)` is returned: 1.\n\nThat is the whole point of `count`: after purging, the dict size *is* the answer.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [{ key: "aaa", value: "expiry 7", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "currentTime", value: "6" },
                { name: "7 <= 6?", value: "no → keep", state: "muted" },
                { name: "returns", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "generate(bbb, 7): aaa expires exactly now",
          body:
            "The purge at time 7 tests aaa: `7 <= 7` is true, so aaa is expired and removed. Expiry is inclusive - a token is dead *at* its expiry time, not one moment later.\n\nThe dict is empty again before bbb is stored.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [{ key: "aaa", value: "expiry 7", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "currentTime", value: "7" },
                { name: "7 <= 7?", value: "yes → expired", state: "active" },
              ],
            },
          ],
        },
        {
          title: "New expiry: 7 + 5 = 12",
          body:
            "The sweep is done, so compute bbb's expiry: `7 + 5 = 12`.\n\nStill nothing stored - the next step writes it.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "tokens (tokenId → expiry)", entries: [], emptyHint: "aaa was purged" },
            { kind: "calc", label: "expiry = currentTime + ttl", left: "7", op: "+", right: "5", result: "12" },
          ],
        },
        {
          title: "Store bbb → 12",
          body:
            "`self.tokens[\"bbb\"] = 12`. Only bbb is in the map now - aaa was removed, not overwritten.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [{ key: "bbb", value: "expiry 12", state: "new" }],
            },
          ],
        },
        {
          title: "renew(aaa, 8): too late",
          body:
            "Purge at 8 checks bbb: `12 <= 8` is false, so bbb survives. Then `\"aaa\" in self.tokens` is false - aaa expired at 7 - so renew does nothing.\n\nAn expired token cannot be revived by renewing it.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [{ key: "bbb", value: "expiry 12" }],
            },
            {
              kind: "vars",
              items: [
                { name: "currentTime", value: "8" },
                { name: "aaa in tokens?", value: "no", state: "muted" },
                { name: "returns", value: "None" },
              ],
            },
          ],
        },
        {
          title: "renew(bbb, 10): still valid, expiry 15",
          body:
            "Purge: `12 <= 10` is false, bbb stays. The lookup finds bbb, so compute the new expiry: `10 + 5 = 15`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [{ key: "bbb", value: "expiry 12", state: "found" }],
            },
            { kind: "calc", label: "new expiry = currentTime + ttl", left: "10", op: "+", right: "5", result: "15" },
          ],
        },
        {
          title: "bbb → 15",
          body:
            "Overwrite the expiry: `self.tokens[\"bbb\"] = 15`.\n\nThe old value 12 is gone - the token now lives until time 15.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [{ key: "bbb", value: "expiry 15", state: "found" }],
            },
          ],
        },
        {
          title: "count(15): both expired → 0",
          body:
            "`15 <= 15` is true, so bbb is purged; aaa was already gone. `len(self.tokens) = 0` is returned.\n\nThe full sequence of returns matches the expected output.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "hash", label: "tokens (tokenId → expiry)", entries: [], emptyHint: "everything purged" },
            {
              kind: "answer",
              label: "returns",
              value: "[null, null, null, 1, null, null, null, 0]",
              sub: "only the two count calls produced a number",
            },
          ],
        },
      ],
    },
    {
      id: "lazy-count",
      name: "Lazy count",
      tagline: "Never delete eagerly - keep every entry and filter expired ones only when counting.",
      time: "O(1) generate/renew · O(n) count",
      space: "O(n)",
      pseudocode: [
        "tokens = {}                    # tokenId -> expiry, stale entries stay",
        "def generate(tokenId, now):",
        "    tokens[tokenId] = now + ttl",
        "def renew(tokenId, now):",
        "    expiry = tokens.get(tokenId)",
        "    if expiry is not None and expiry > now:",
        "        tokens[tokenId] = now + ttl",
        "def countUnexpiredTokens(now):",
        "    return count of entries with expiry > now",
      ],
      code: `class AuthenticationManager:
    def __init__(self, timeToLive):
        self.ttl = timeToLive
        self.tokens = {}

    def generate(self, tokenId, currentTime):
        self.tokens[tokenId] = currentTime + self.ttl

    def renew(self, tokenId, currentTime):
        expiry = self.tokens.get(tokenId)
        if expiry is not None and expiry > currentTime:
            self.tokens[tokenId] = currentTime + self.ttl

    def countUnexpiredTokens(self, currentTime):
        return sum(1 for e in self.tokens.values() if e > currentTime)`,
      steps: [
        {
          title: "Same map, no purge method",
          body:
            "The dict still maps `tokenId → expiry`, but nothing is ever deleted eagerly. Expired entries simply stay and are ignored by whoever reads the map.\n\nThat makes `generate` and `renew` O(1) - the price is paid only by `count`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "tokens (tokenId → expiry)", entries: [], emptyHint: "no tokens yet" },
            { kind: "vars", items: [{ name: "ttl", value: "5" }] },
          ],
        },
        {
          title: "renew(aaa, 1): get returns None",
          body:
            "`self.tokens.get(\"aaa\")` returns `None` for a missing key - no exception. The guard `expiry is not None` fails, so nothing happens.\n\nUsing `.get` instead of `[]` is what makes this check safe.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "currentTime", value: "1" },
                { name: "tokens.get('aaa')", value: "None", state: "muted" },
                { name: "returns", value: "None" },
              ],
            },
          ],
        },
        {
          title: "generate(aaa, 2): expiry 2 + 5",
          body: "Compute the expiry first: `2 + 5 = 7`. Nothing is written yet.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "tokens (tokenId → expiry)", entries: [], emptyHint: "no tokens yet" },
            { kind: "calc", label: "expiry = currentTime + ttl", left: "2", op: "+", right: "5", result: "7" },
          ],
        },
        {
          title: "Store aaa → 7",
          body: "One plain assignment: `self.tokens[\"aaa\"] = 7`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [{ key: "aaa", value: "expiry 7", state: "new" }],
            },
          ],
        },
        {
          title: "count(6): 7 > 6 → 1",
          body:
            "The count iterates over every stored expiry and counts those `> currentTime`: 7 > 6, so the total is 1.\n\nNo entry is removed - aaa stays in the map even after it dies.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [{ key: "aaa", value: "expiry 7", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "currentTime", value: "6" },
                { name: "7 > 6?", value: "yes → count", state: "found" },
                { name: "returns", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "generate(bbb, 7): expiry 12",
          body:
            "Compute `7 + 5 = 12`. Note aaa is still in the map with expiry 7 - at time 7 it is already expired, but this approach leaves it alone.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [{ key: "aaa", value: "expiry 7", state: "muted" }],
            },
            { kind: "calc", label: "expiry = currentTime + ttl", left: "7", op: "+", right: "5", result: "12" },
          ],
        },
        {
          title: "Store bbb → 12, keep the stale aaa",
          body:
            "`self.tokens[\"bbb\"] = 12`. The map now holds a live token and a dead one - `count` is the only place that tells them apart.\n\nThat stale entry is the deliberate trade-off of this approach.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [
                { key: "aaa", value: "expiry 7 (expired)", state: "muted" },
                { key: "bbb", value: "expiry 12", state: "new" },
              ],
            },
          ],
        },
        {
          title: "renew(aaa, 8): 7 > 8 is false",
          body:
            "`expiry = 7` is not None, so the second guard runs: `7 > 8` is false. The token is expired, so the renew is ignored.\n\nThe stale entry stays in the map, unchanged.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [
                { key: "aaa", value: "expiry 7 (expired)", state: "active" },
                { key: "bbb", value: "expiry 12" },
              ],
            },
            { kind: "vars", items: [{ name: "7 > 8?", value: "no → skip", state: "muted" }] },
          ],
        },
        {
          title: "renew(bbb, 10): 12 > 10 → new expiry 15",
          body:
            "For bbb the guard passes: `12 > 10`. Compute `10 + 5 = 15` and the token is about to be extended.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [
                { key: "aaa", value: "expiry 7 (expired)", state: "muted" },
                { key: "bbb", value: "expiry 12", state: "found" },
              ],
            },
            { kind: "calc", label: "new expiry", left: "10", op: "+", right: "5", result: "15" },
          ],
        },
        {
          title: "bbb → 15",
          body: "`self.tokens[\"bbb\"] = 15` overwrites the old expiry.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [
                { key: "aaa", value: "expiry 7 (expired)", state: "muted" },
                { key: "bbb", value: "expiry 15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "count(15): both expired → 0",
          body:
            "Filter with `> 15`: aaa has 7 (no) and bbb has 15 (no - expired exactly now). The sum is 0.\n\nCorrect, but `count` scans every entry, including long-dead ones.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "tokens (tokenId → expiry)",
              entries: [
                { key: "aaa", value: "expiry 7 (expired)", state: "muted" },
                { key: "bbb", value: "expiry 15 (expired)", state: "muted" },
              ],
            },
            {
              kind: "answer",
              label: "returns",
              value: "[null, null, null, 1, null, null, null, 0]",
              sub: "same results - no deletions ever happened",
            },
          ],
        },
      ],
    },
    {
      id: "ordered-eviction",
      name: "Ordered map, evict from the front",
      tagline: "Keep entries ordered by expiry so expired tokens are always at the front - pop them amortized O(1).",
      time: "O(1) amortized per operation",
      space: "O(n)",
      pseudocode: [
        "tokens = OrderedDict()        # tokenId -> expiry, earliest first",
        "def evict(now):",
        "    while tokens and first expiry <= now:",
        "        pop the front entry",
        "def generate(tokenId, now):",
        "    evict(now)",
        "    tokens[tokenId] = now + ttl",
        "def renew(tokenId, now):",
        "    evict(now)",
        "    if tokenId in tokens:",
        "        del tokens[tokenId]",
        "        tokens[tokenId] = now + ttl",
        "def countUnexpiredTokens(now):",
        "    evict(now)",
        "    return len(tokens)",
      ],
      code: `from collections import OrderedDict

class AuthenticationManager:
    def __init__(self, timeToLive):
        self.ttl = timeToLive
        self.tokens = OrderedDict()   # tokenId -> expiry, earliest first
    def _evict(self, now):
        while self.tokens and next(iter(self.tokens.values())) <= now:
            self.tokens.popitem(last=False)
    def generate(self, tokenId, currentTime):
        self._evict(currentTime)
        self.tokens[tokenId] = currentTime + self.ttl
    def renew(self, tokenId, currentTime):
        self._evict(currentTime)
        if tokenId in self.tokens:
            del self.tokens[tokenId]
            self.tokens[tokenId] = currentTime + self.ttl
    def countUnexpiredTokens(self, currentTime):
        self._evict(currentTime)
        return len(self.tokens)`,
      steps: [
        {
          title: "An OrderedDict of expiries",
          body:
            "`OrderedDict` remembers insertion order, and `popitem(last=False)` removes the *first* entry in O(1). The trick: keep the entries sorted by expiry, so the front is always the next token to die.\n\nWhy is it sorted? `currentTime` never decreases, so each new expiry `now + ttl` is at least as large as the previous ones; a renewal deletes the entry and re-inserts it at the back with an even later expiry.",
          pseudoLine: 1,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why the front is the earliest",
            text: "The problem guarantees currentTime is non-decreasing across calls. Every insertion therefore appends a later-or-equal expiry, and renew always re-inserts at the back.",
          },
          visual: [
            { kind: "hash", label: "tokens (earliest expiry first)", entries: [], emptyHint: "no tokens yet" },
            { kind: "vars", items: [{ name: "ttl", value: "5" }] },
          ],
        },
        {
          title: "renew(aaa, 1): miss",
          body:
            "`_evict(1)`: the map is empty, the while loop does not run. Then `\"aaa\" in self.tokens` is false, so renew returns.\n\nSame no-op as before - but now the eviction is cheap.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "tokens (earliest expiry first)", entries: [], emptyHint: "no tokens yet" },
            {
              kind: "vars",
              items: [
                { name: "currentTime", value: "1" },
                { name: "aaa in tokens?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "generate(aaa, 2): 2 + 5 = 7, append",
          body:
            "Nothing to evict at time 2. Compute `2 + 5 = 7` and append `aaa → 7` at the back - the map is still sorted, with aaa as the only (earliest) entry.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "tokens (earliest expiry first)",
              entries: [{ key: "aaa", value: "expiry 7", state: "new" }],
            },
            { kind: "calc", label: "expiry = currentTime + ttl", left: "2", op: "+", right: "5", result: "7" },
          ],
        },
        {
          title: "count(6): front is 7 > 6 → 1",
          body:
            "The eviction loop looks only at the front: `7 <= 6` is false, so it stops immediately - no need to inspect anything else.\n\n`len(self.tokens)` is 1.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "tokens (earliest expiry first)",
              entries: [{ key: "aaa", value: "expiry 7", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "currentTime", value: "6" },
                { name: "front 7 <= 6?", value: "no → stop", state: "muted" },
                { name: "returns", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "generate(bbb, 7): front 7 <= 7",
          body:
            "The eviction loop compares the front expiry with now: `7 <= 7` is true, so aaa must go. Because the map is sorted, no other entry can be earlier - checking one row is enough.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "tokens (earliest expiry first)",
              entries: [{ key: "aaa", value: "expiry 7", state: "active" }],
            },
            { kind: "vars", items: [{ name: "currentTime", value: "7" }, { name: "7 <= 7?", value: "yes → evict" }] },
          ],
        },
        {
          title: "popitem(last=False) removes aaa",
          body:
            "The front entry is popped in O(1). The map is empty again, and every earlier expiry is gone with it.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "tokens (earliest expiry first)", entries: [], emptyHint: "aaa evicted" },
            { kind: "vars", items: [{ name: "evicted", value: "aaa (expiry 7)", state: "found" }] },
          ],
        },
        {
          title: "Append bbb → 12",
          body:
            "Now compute `7 + 5 = 12` and insert bbb at the back: the front is bbb with the earliest remaining expiry.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "tokens (earliest expiry first)",
              entries: [{ key: "bbb", value: "expiry 12", state: "new" }],
            },
            { kind: "calc", label: "expiry = currentTime + ttl", left: "7", op: "+", right: "5", result: "12" },
          ],
        },
        {
          title: "renew(aaa, 8): miss again",
          body:
            "Eviction: front is bbb, `12 <= 8` false → stop. Lookup: aaa is no longer in the map, so renew returns.\n\nDeleting expired entries eagerly means a stale aaa can never be renewed.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "tokens (earliest expiry first)",
              entries: [{ key: "bbb", value: "expiry 12" }],
            },
            {
              kind: "vars",
              items: [
                { name: "currentTime", value: "8" },
                { name: "aaa in tokens?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "renew(bbb, 10): new expiry 15",
          body:
            "Eviction stops at `12 <= 10` false. bbb is present, so compute `10 + 5 = 15`.\n\nThat is the new expiry - the entry will be moved to the back to keep the order valid.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "tokens (earliest expiry first)",
              entries: [{ key: "bbb", value: "expiry 12", state: "found" }],
            },
            { kind: "calc", label: "new expiry", left: "10", op: "+", right: "5", result: "15" },
          ],
        },
        {
          title: "Delete and re-insert: bbb → 15",
          body:
            "`del` removes bbb, then the assignment appends it again with expiry 15 - still the only entry, still sorted.\n\nIf other tokens existed, bbb would now sit behind them: its expiry is the latest.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "tokens (earliest expiry first)",
              entries: [{ key: "bbb", value: "expiry 15", state: "found" }],
            },
          ],
        },
        {
          title: "count(15): front 15 <= 15 → 0",
          body:
            "Eviction pops bbb because `15 <= 15`, leaving the map empty; `len` returns 0.\n\nEach entry is inserted once and popped once, so all calls together are O(operations) - amortized O(1) each. That is the answer the interviewer expects.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            { kind: "hash", label: "tokens (earliest expiry first)", entries: [], emptyHint: "everything evicted" },
            {
              kind: "answer",
              label: "returns",
              value: "[null, null, null, 1, null, null, null, 0]",
              sub: "amortized O(1) per call",
            },
          ],
        },
      ],
    },
  ],
};
