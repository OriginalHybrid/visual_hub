import type { Lesson } from "../../lib/types";

export const theNumberOfWeakCharactersInTheGame: Lesson = {
  question: 1996,
  statement:
    "Each character in the game is described by `properties[i] = [attack_i, defense_i]`. A character is weak if there exists another character with both a strictly greater attack and a strictly greater defense. Return the number of weak characters.",
  example: {
    input: "properties = [[5,5],[6,3],[3,6]]",
    output: "0",
    explanation:
      "[6,3] beats [5,5] on attack but has less defense, and [3,6] beats it on defense but has less attack - nobody loses on both stats.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Compare every character with every other one and check both stats.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n):",
        "    for j in range(n):",
        "        if attack[j] > attack[i] and defense[j] > defense[i]:",
        "            count += 1",
        "            break",
        "return count",
      ],
      code: `def number_of_weak_characters(properties):
    count = 0
    for i, (attack_i, defense_i) in enumerate(properties):
        for attack_j, defense_j in properties:
            if attack_j > attack_i and defense_j > defense_i:
                count += 1
                break
    return count`,
      steps: [
        {
          title: "Every character vs every other",
          body:
            "A character is weak if **any** other character beats it on both stats. The literal solution: for each `i`, scan every `j` and test the two strict inequalities.\n\n`j` runs over all indexes including `i` itself - a character never beats itself, so that comparison is harmless.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "properties",
              rows: [
                [5, 5],
                [6, 3],
                [3, 6],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "each row is [attack, defense]",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 1: compare attacks",
          body:
            "`properties[0] = [5, 5]` is the candidate and `properties[1] = [6, 3]` the challenger. Check attack first: `6 > 5` is true.\n\nBecause of the `and`, defense is checked only when attack passes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "properties",
              rows: [
                [5, 5],
                [6, 3],
                [3, 6],
              ],
              states: { "0,0": "active", "1,0": "compare" },
              caption: "comparing the attack column",
            },
            { kind: "calc", label: "attack", left: "6", op: ">", right: "5", result: "True" },
          ],
        },
        {
          title: "Defense: 3 > 5 is false",
          body:
            "Now the second condition: `3 > 5` is false. One failed test is enough - `[5, 5]` is not weak against `[6, 3]`, so `j` moves on to 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "properties",
              rows: [
                [5, 5],
                [6, 3],
                [3, 6],
              ],
              states: { "0,1": "active", "1,1": "out" },
              caption: "defense column: 3 does not beat 5",
            },
            { kind: "calc", label: "defense", left: "3", op: ">", right: "5", result: "False" },
          ],
        },
        {
          title: "i = 0, j = 2: attack fails early",
          body:
            "`[3, 6]` vs `[5, 5]`: `3 > 5` is false, so Python short-circuits and never evaluates the defense test. Still no count.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "properties",
              rows: [
                [5, 5],
                [6, 3],
                [3, 6],
              ],
              states: { "0,0": "active", "2,0": "compare" },
            },
            { kind: "calc", label: "attack", left: "3", op: ">", right: "5", result: "False" },
          ],
        },
        {
          title: "i = 1: nobody has more attack",
          body:
            "Attack 6 is the maximum. Every `j` has attack at most 6, so the attack test fails each time and `i = 1` contributes nothing.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "properties",
              rows: [
                [5, 5],
                [6, 3],
                [3, 6],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            { kind: "vars", items: [{ name: "attack_i", value: "6" }] },
          ],
        },
        {
          title: "i = 2, j = 0: attack wins, defense loses",
          body:
            "`[3, 6]` vs `[5, 5]`: `5 > 3` is true, but `5 > 6` is false. Again not weak.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "properties",
              rows: [
                [5, 5],
                [6, 3],
                [3, 6],
              ],
              states: { "2,0": "active", "0,0": "compare", "2,1": "active", "0,1": "out" },
            },
            { kind: "calc", label: "attack", left: "5", op: ">", right: "3", result: "True" },
            { kind: "calc", label: "defense", left: "5", op: ">", right: "6", result: "False" },
          ],
        },
        {
          title: "i = 2, j = 1: 6 > 3 but 3 > 6 fails",
          body:
            "The last untested pair: attack `6 > 3` passes, defense `3 > 6` fails. Every ordered pair has now been checked with no success.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "properties",
              rows: [
                [5, 5],
                [6, 3],
                [3, 6],
              ],
              states: { "2,0": "active", "1,0": "compare", "2,1": "active", "1,1": "out" },
            },
            { kind: "calc", label: "attack", left: "6", op: ">", right: "3", result: "True" },
            { kind: "calc", label: "defense", left: "3", op: ">", right: "6", result: "False" },
          ],
        },
        {
          title: "Return 0",
          body:
            "`count` was never incremented - no character is weak in this game. The answer is 0.\n\nThe cost: n characters × n challengers = O(n²) comparisons.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "properties",
              rows: [
                [5, 5],
                [6, 3],
                [3, 6],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted", "2,0": "muted", "2,1": "muted" },
            },
            { kind: "answer", label: "return", value: "0", sub: "no character loses on both stats" },
          ],
        },
      ],
    },
    {
      id: "group-by-attack",
      name: "Group by attack",
      tagline: "Bucket defenses per attack, then sweep attacks from strongest to weakest, remembering the best defense seen.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "by_attack = {}",
        "for attack, defense in properties:",
        "    by_attack[attack].append(defense)",
        "count = 0",
        "max_defense = 0",
        "for attack in sorted(by_attack, reverse=True):",
        "    for defense in by_attack[attack]:",
        "        if defense < max_defense:",
        "            count += 1",
        "    max_defense = max(max_defense, max(by_attack[attack]))",
        "return count",
      ],
      code: `def number_of_weak_characters(properties):
    by_attack = {}
    for attack, defense in properties:
        by_attack.setdefault(attack, []).append(defense)
    count = 0
    max_defense = 0
    for attack in sorted(by_attack, reverse=True):
        for defense in by_attack[attack]:
            if defense < max_defense:
                count += 1
        max_defense = max(max_defense, max(by_attack[attack]))
    return count`,
      steps: [
        {
          title: "One bucket of defenses per attack",
          body:
            "Characters with the same attack can never be weak against each other, so attack groups are the natural unit. Walk the list once and append each defense to its attack bucket: 5 gets `[5]`, 6 gets `[3]`, 3 gets `[6]`.\n\n`count` and `max_defense` start at 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "by_attack",
              entries: [
                { key: "5", value: "[5]", state: "new" },
                { key: "6", value: "[3]", state: "new" },
                { key: "3", value: "[6]", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "max_defense", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Sweep attacks from strongest: 6",
          body:
            "Sort the keys descending: 6, 5, 3. `max_defense` is the largest defense among attacks already processed - that is, among strictly stronger characters.\n\nStart with the attack-6 group, defenses `[3]`, and `max_defense = 0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "by_attack",
              entries: [
                { key: "6", value: "[3]", state: "active" },
                { key: "5", value: "[5]" },
                { key: "3", value: "[6]" },
              ],
            },
            { kind: "vars", items: [{ name: "max_defense", value: "0" }] },
          ],
        },
        {
          title: "3 < 0? No",
          body:
            "For each defense in the group, compare it with `max_defense`. `3 < 0` is false, so the attack-6 character is not weak - nothing stronger exists yet.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "defense < max_defense", left: "3", op: "<", right: "0", result: "False" },
            {
              kind: "hash",
              label: "by_attack",
              entries: [
                { key: "6", value: "[3]", state: "active" },
                { key: "5", value: "[5]" },
                { key: "3", value: "[6]" },
              ],
            },
          ],
        },
        {
          title: "Update max_defense = 3",
          body:
            "After the whole group is checked, its best defense joins the running maximum: `max(0, max([3])) = 3`.\n\nFrom now on every weaker character is compared against 3.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "max_defense", value: "3", state: "found" }] },
            {
              kind: "hash",
              label: "by_attack",
              entries: [
                { key: "6", value: "[3]", state: "muted" },
                { key: "5", value: "[5]" },
                { key: "3", value: "[6]" },
              ],
            },
          ],
        },
        {
          title: "Attack 5: 5 < 3? No",
          body:
            "Next group, defenses `[5]`: `5 < 3` is false. The attack-5 character has defense 5, above everything stronger - not weak.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "defense < max_defense", left: "5", op: "<", right: "3", result: "False" },
            {
              kind: "hash",
              label: "by_attack",
              entries: [
                { key: "6", value: "[3]", state: "muted" },
                { key: "5", value: "[5]", state: "active" },
                { key: "3", value: "[6]" },
              ],
            },
          ],
        },
        {
          title: "Update max_defense = 5",
          body: "`max(3, max([5])) = 5` - the bar for weakness rises again.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "max_defense", value: "5", state: "found" }] },
            {
              kind: "hash",
              label: "by_attack",
              entries: [
                { key: "6", value: "[3]", state: "muted" },
                { key: "5", value: "[5]", state: "muted" },
                { key: "3", value: "[6]" },
              ],
            },
          ],
        },
        {
          title: "Attack 3: 6 < 5? No",
          body:
            "Last group, defense 6: `6 < 5` is false. The weakest attack happens to carry the largest defense, so nobody is weak.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "defense < max_defense", left: "6", op: "<", right: "5", result: "False" },
            {
              kind: "hash",
              label: "by_attack",
              entries: [
                { key: "6", value: "[3]", state: "muted" },
                { key: "5", value: "[5]", state: "muted" },
                { key: "3", value: "[6]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Update max_defense = 6",
          body: "`max(5, max([6])) = 6`. No group ever fell below the running maximum, so `count` stayed 0.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "max_defense", value: "6", state: "found" }] },
            { kind: "hash", label: "by_attack", entries: [{ key: "6", value: "[3]", state: "muted" }, { key: "5", value: "[5]", state: "muted" }, { key: "3", value: "[6]", state: "muted" }] },
          ],
        },
        {
          title: "Return count = 0",
          body:
            "All attack groups are processed and `count = 0` is returned.\n\nOn `[[1,5],[10,4],[4,3]]` the same sweep gives 1: after attack 10 sets `max_defense = 4`, the character `[4,3]` has defense `3 < 4` and is counted.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "0", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "sort-sweep",
      name: "Sort + max defense sweep",
      tagline: "Sort by attack, then one backwards sweep keeps the largest defense seen so far.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "properties.sort by (attack asc, defense desc)",
        "count = 0",
        "max_defense = 0",
        "for attack, defense in reversed(properties):",
        "    if defense < max_defense:",
        "        count += 1",
        "    max_defense = max(max_defense, defense)",
        "return count",
      ],
      code: `def number_of_weak_characters(properties):
    properties.sort(key=lambda p: (p[0], -p[1]))
    count = 0
    max_defense = 0
    for attack, defense in reversed(properties):
        if defense < max_defense:
            count += 1
        max_defense = max(max_defense, defense)
    return count`,
      steps: [
        {
          title: "Sort: attacks up, defenses down",
          body:
            "`key=(p[0], -p[1])` sorts by attack ascending and, for equal attacks, defense descending.\n\nThe tie rule matters: within an attack group the bigger defense comes first, so in the reversed sweep it is seen earlier and the smaller one can never be marked weak by its own group.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "properties (sorted)",
              rows: [
                [3, 6],
                [5, 5],
                [6, 3],
              ],
              states: { "0,0": "muted", "1,0": "muted", "2,0": "muted" },
              caption: "strongest attack at the bottom",
            },
          ],
        },
        {
          title: "Sweep from the back: [6, 3]",
          body:
            "Walk the sorted list backwards - strongest attack first. `max_defense` is the biggest defense among characters already seen, all of which have attack at least the current one. It starts at 0, and `count` at 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "properties (sorted)",
              rows: [
                [3, 6],
                [5, 5],
                [6, 3],
              ],
              states: { "2,0": "active", "2,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "max_defense", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "3 < 0? No",
          body:
            "Compare the current defense with the running maximum. `3 < 0` is false: the maximum is still 0, so nothing already seen has a bigger defense - `[6, 3]` is not weak.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "defense < max_defense", left: "3", op: "<", right: "0", result: "False" },
            {
              kind: "matrix",
              label: "properties (sorted)",
              rows: [
                [3, 6],
                [5, 5],
                [6, 3],
              ],
              states: { "2,0": "active", "2,1": "active" },
            },
          ],
        },
        {
          title: "max_defense = 3",
          body: "`max(0, 3) = 3`. The next character down must now beat defense 3 to be weak.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "max_defense", value: "3", state: "found" }] },
            {
              kind: "matrix",
              label: "properties (sorted)",
              rows: [
                [3, 6],
                [5, 5],
                [6, 3],
              ],
              states: { "2,0": "visited", "2,1": "visited" },
            },
          ],
        },
        {
          title: "Next: [5, 5] → 5 < 3? No",
          body:
            "Move up one row. `5 < 3` is false, so this character is not weak either.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "defense < max_defense", left: "5", op: "<", right: "3", result: "False" },
            {
              kind: "matrix",
              label: "properties (sorted)",
              rows: [
                [3, 6],
                [5, 5],
                [6, 3],
              ],
              states: { "1,0": "active", "1,1": "active", "2,0": "visited", "2,1": "visited" },
            },
          ],
        },
        {
          title: "max_defense = 5",
          body: "`max(3, 5) = 5` - only a defense above 5 can now be weak.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "max_defense", value: "5", state: "found" }] },
            {
              kind: "matrix",
              label: "properties (sorted)",
              rows: [
                [3, 6],
                [5, 5],
                [6, 3],
              ],
              states: { "1,0": "visited", "1,1": "visited", "2,0": "visited", "2,1": "visited" },
            },
          ],
        },
        {
          title: "Last: [3, 6] → 6 < 5? No",
          body:
            "The final row: `6 < 5` is false. The weakest attack carries the largest defense here, so it survives.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "defense < max_defense", left: "6", op: "<", right: "5", result: "False" },
            {
              kind: "matrix",
              label: "properties (sorted)",
              rows: [
                [3, 6],
                [5, 5],
                [6, 3],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "visited", "1,1": "visited", "2,0": "visited", "2,1": "visited" },
            },
          ],
        },
        {
          title: "max_defense = 6",
          body: "`max(5, 6) = 6`. The sweep is complete and `count` is still 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "max_defense", value: "6", state: "found" },
                { name: "count", value: "0" },
              ],
            },
            {
              kind: "matrix",
              label: "properties (sorted)",
              rows: [
                [3, 6],
                [5, 5],
                [6, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "visited", "2,1": "visited" },
            },
          ],
        },
        {
          title: "Return 0",
          body:
            "Return `count = 0`.\n\nSorting dominates the cost: O(n log n) time and only O(1) extra space beyond the sort - this is the expected interview solution.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "0", sub: "O(n log n) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
