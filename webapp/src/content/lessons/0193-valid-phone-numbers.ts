import type { Lesson } from "../../lib/types";

const FILE_LINES = ["987-123-4567", "123 456 7890", "(123) 456-7890", "123-456-7890", "(123) 456 7890"];

export const validPhoneNumbers: Lesson = {
  question: 193,
  statement:
    "Given a text file `file.txt` of phone numbers, one per line, print every line that is a valid number in one of these formats: `123-456-7890` or `(123) 456-7890`.",
  example: {
    input: '987-123-4567\n123 456 7890\n(123) 456-7890',
    output: "987-123-4567\n(123) 456-7890",
    explanation: "The middle line has no dash after the first group, so it is not a valid number.",
  },
  tags: ["Shell"],
  approaches: [
    {
      id: "grep-pcre",
      name: "grep -P",
      tagline: "One anchored regex with \\d shorthand - grep prints the lines that match.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "grep tests every line of file.txt",
        "^ and $ anchor the pattern to the whole line",
        "prefix: three digits + '-' or '(three digits) '",
        "then three digits, '-', four digits",
      ],
      code: `grep -P '^(\\d{3}-|\\(\\d{3}\\) )\\d{3}-\\d{4}$' file.txt`,
      steps: [
        {
          title: "One number per line",
          body:
            "grep is a line filter: for each line it asks 'does this match?'. The alternation inside the pattern has to describe the whole line, not just a part of it.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "file.txt",
              values: FILE_LINES,
              states: { 0: "active" },
              caption: "5 candidate lines",
            },
          ],
        },
        {
          title: "The pattern, piece by piece",
          body:
            "`^` and `$` pin the match to the start and end. The prefix is either `\\d{3}-` or `\\(\\d{3}\\) ` (a parenthesized area code followed by a space), then `\\d{3}-\\d{4}`.",
          pseudoLine: 2,
          codeLine: 1,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "^ ... $", value: "whole line only" },
                { name: "prefix", value: "\\d{3}-  |  (\\d{3}) " },
                { name: "middle", value: "\\d{3}-" },
                { name: "tail", value: "\\d{4}" },
              ],
            },
          ],
        },
        {
          title: "Two lines break the shape",
          body:
            "Line 2 has no dash after the first group and line 5 has a space where the last dash should be. The parentheses on line 3 are legal - but only because the pattern allows `\\( ... \\)` explicitly.",
          pseudoLine: 4,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "file.txt",
              values: FILE_LINES,
              states: { 1: "compare", 2: "compare", 4: "compare" },
              caption: "comparing the three suspicious lines",
            },
          ],
        },
        {
          title: "grep keeps the matches",
          body:
            "Three lines survive: 987-123-4567, (123) 456-7890 and 123-456-7890. grep prints them in file order, unchanged.",
          pseudoLine: 4,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "stdout",
              values: FILE_LINES,
              states: { 0: "found", 1: "out", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "stdout", value: "3 numbers", sub: "the two valid formats" },
          ],
        },
      ],
    },
    {
      id: "sed-ere",
      name: "sed -n -E",
      tagline: "Same idea with basic tools: an address regex selects the lines and p prints them.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "sed reads every line of file.txt",
        "-n suppresses automatic printing",
        "-E enables extended regex (no backslashes for groups)",
        "/regex/p prints the matching lines",
      ],
      code: `sed -n -E '/^([0-9]{3}-|\\([0-9]{3}\\) )[0-9]{3}-[0-9]{4}$/p' file.txt`,
      steps: [
        {
          title: "An address selects lines",
          body:
            "`/regex/` is an address: the command after it runs only on matching lines. Without `-n` sed would still echo everything, so `-n` is what makes the filter exact.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "file.txt",
              values: FILE_LINES,
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Extended regex reads like the grep version",
          body:
            "With `-E`, `(` `)` are groups and `[0-9]{3}` is a repetition - no backslash noise. `\\(` matches a literal parenthesis.",
          pseudoLine: 3,
          codeLine: 1,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "[0-9]{3}", value: "exactly 3 digits" },
                { name: "( ... | ... )", value: "either prefix" },
                { name: "\\( \\)", value: "literal parentheses" },
              ],
            },
          ],
        },
        {
          title: "p prints exactly the matches",
          body:
            "The `p` command prints a matching line (and only matching lines, thanks to -n). The result is identical to the grep solution.",
          pseudoLine: 4,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "stdout",
              values: FILE_LINES,
              states: { 0: "found", 1: "out", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "stdout", value: "3 numbers", sub: "sed -n -E ... p" },
          ],
        },
      ],
    },
  ],
};
