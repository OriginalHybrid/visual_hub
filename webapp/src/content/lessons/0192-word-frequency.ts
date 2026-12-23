import type { Lesson } from "../../lib/types";

const TOKENS = ["the", "day", "is", "sunny", "the", "the", "the", "sunny", "is", "is"];

export const wordFrequency: Lesson = {
  question: 192,
  statement:
    "Write a bash script that counts how often each word appears in `words.txt`. Print one line per word as `word count`, ordered by count descending.",
  example: {
    input: "words.txt = the day is sunny the the the sunny is is",
    output: "the 4\nis 3\nsunny 2\nday 1",
    explanation: "Each distinct word appears once with its total count, most frequent first.",
  },
  tags: ["Shell"],
  approaches: [
    {
      id: "awk-counts",
      name: "awk associative array",
      tagline: "One pass over the fields keeps a counter per word; sort the pairs at the end.",
      time: "O(n + k log k)",
      space: "O(k), k distinct words",
      pseudocode: [
        "for every line of words.txt:",
        "    for i in 1..NF: counts[$i] += 1",
        "END: for w in counts: print w, counts[w]",
        "sort -k2 -nr: order by count descending",
      ],
      code: `awk '{ for (i = 1; i <= NF; i++) counts[$i]++ } END { for (w in counts) print w, counts[w] }' words.txt \\
  | sort -k2 -nr`,
      steps: [
        {
          title: "awk splits the line into fields",
          body:
            "awk's `NF` is the number of fields on the current line and `$i` is the i-th one. Words are separated by spaces, so each field is one word.\n\nThe pointer marks the field being counted.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "fields on the line",
              values: TOKENS,
              states: { 0: "active" },
              pointers: [{ name: "$1", index: 0 }],
              caption: "NF = 10 words",
            },
          ],
        },
        {
          title: "counts[$i]++ tallies each word",
          body:
            "The associative array maps a word to a number - like a hash map. Every occurrence adds 1, so after the full pass the counts are final: the 4, is 3, sunny 2, day 1.\n\nNothing is sorted yet - array order is meaningless.",
          pseudoLine: 2,
          codeLine: 1,
          visual: [
            {
              kind: "hash",
              label: "counts after the loop",
              entries: [
                { key: "the", value: "4", state: "active" },
                { key: "is", value: "3" },
                { key: "sunny", value: "2" },
                { key: "day", value: "1" },
              ],
            },
          ],
        },
        {
          title: "END prints each pair",
          body:
            "The `END` block runs once after the last line. `for (w in counts)` visits every key - the order is unspecified, which is exactly why the next command sorts.",
          pseudoLine: 3,
          codeLine: 1,
          visual: [
            {
              kind: "hash",
              label: "printed pairs (any order)",
              entries: [
                { key: "sunny", value: "2" },
                { key: "the", value: "4" },
                { key: "day", value: "1" },
                { key: "is", value: "3" },
              ],
            },
          ],
        },
        {
          title: "sort -k2 -nr orders by count",
          body:
            "`-k2` sorts on the second column (the count), `-n` compares numerically and `-r` reverses - biggest first. The output is now the required report.",
          pseudoLine: 4,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "final output",
              rows: [
                ["the", 4],
                ["is", 3],
                ["sunny", 2],
                ["day", 1],
              ],
              caption: "word count, most frequent first",
            },
            { kind: "answer", label: "stdout", value: "the 4 · is 3 · sunny 2 · day 1", sub: "one line per word" },
          ],
        },
      ],
    },
    {
      id: "pipeline-uniq",
      name: "xargs + sort + uniq -c",
      tagline: "Turn the text into one word per line, sort, and let uniq count the runs.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "xargs -n1 puts one word per line",
        "sort brings equal words together",
        "uniq -c collapses each run to count + word",
        "sort -k1 -nr orders by count, awk swaps the columns",
      ],
      code: `xargs -n1 < words.txt | sort | uniq -c | sort -k1 -nr | awk '{ print $2, $1 }'`,
      steps: [
        {
          title: "One word per line",
          body:
            "`xargs -n1` reads the file and prints every argument on its own line - the text stream becomes a stream of single words.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "after xargs -n1",
              values: TOKENS,
              caption: "same words, one per line",
            },
          ],
        },
        {
          title: "sort puts equal words together",
          body:
            "Sorting the lines lexicographically groups every copy of a word into one contiguous run - the precondition for `uniq`.",
          pseudoLine: 2,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "after sort",
              values: ["day", "is", "is", "is", "sunny", "sunny", "the", "the", "the", "the"],
              states: { 0: "active", 1: "compare", 4: "compare", 6: "compare" },
              caption: "runs: day, is, sunny, the",
            },
          ],
        },
        {
          title: "uniq -c counts each run",
          body:
            "`uniq -c` replaces each run with its length followed by the value - the same counts as the awk version, but produced by collapsing instead of tallying.",
          pseudoLine: 3,
          codeLine: 1,
          visual: [
            {
              kind: "matrix",
              label: "after uniq -c",
              rows: [
                [1, "day"],
                [3, "is"],
                [2, "sunny"],
                [4, "the"],
              ],
              caption: "count first, word second",
            },
          ],
        },
        {
          title: "Sort by count, swap the columns",
          body:
            "`sort -k1 -nr` orders on the count; awk then prints `$2 $1` so the word comes first. Same answer, different machine.",
          pseudoLine: 4,
          codeLine: 1,
          visual: [
            {
              kind: "matrix",
              label: "final output",
              rows: [
                ["the", 4],
                ["is", 3],
                ["sunny", 2],
                ["day", 1],
              ],
            },
            { kind: "answer", label: "stdout", value: "the 4 · is 3 · sunny 2 · day 1", sub: "matches the awk solution" },
          ],
        },
      ],
    },
  ],
};
