import type { Lesson } from "../../lib/types";

const INPUT = [
  ["name", "age"],
  ["alice", "21"],
  ["ryan", "30"],
];

const OUTPUT = [
  ["name alice ryan"],
  ["age 21 30"],
];

export const transposeFile: Lesson = {
  question: 194,
  statement:
    "Given a text file `file.txt` whose rows contain space-separated words, transpose it: print the first column as one line, the second column as the next line, and so on.",
  example: {
    input: "name age\nalice 21\nryan 30",
    output: "name alice ryan\nage 21 30",
    explanation: "Rows become columns: the first column (name, alice, ryan) is the first output line.",
  },
  tags: ["Shell"],
  approaches: [
    {
      id: "awk-accumulate",
      name: "awk string accumulation",
      tagline: "Keep one growing string per column and append each field as it is read.",
      time: "O(n)",
      space: "O(n) output",
      pseudocode: [
        "for every row and field i:",
        "    cols[i] = cols[i] \" \" $i   (or just $i on the first row)",
        "END: for i = 1, 2, ... print cols[i]",
      ],
      code: `awk '{
    for (i = 1; i <= NF; i++)
        cols[i] = (NR == 1) ? $i : cols[i] " " $i
}
END { for (i = 1; i in cols; i++) print cols[i] }' file.txt`,
      steps: [
        {
          title: "Each row is a set of fields",
          body:
            "`NF` fields on the current row, `NR` is the row number. Every field belongs to a column, and column `i` is exactly the i-th field of every row.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "matrix",
              label: "file.txt",
              rows: INPUT,
              caption: "3 rows × 2 columns",
            },
          ],
        },
        {
          title: "Field i lands in column i",
          body:
            "For column 0 the code concatenates name, then alice, then ryan into one string. `NR == 1` starts the string while later rows append with a leading space - that is what keeps the words separated.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "reading column 0",
              rows: INPUT,
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
              labels: { "0,0": "cols[1]", "1,0": "+ alice", "2,0": "+ ryan" },
              caption: "cols[1] = name alice ryan",
            },
          ],
        },
        {
          title: "END prints each accumulated column",
          body:
            "The `END` block runs after the last row, when every column string is complete. Printing them in column order turns rows into columns - the transpose.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "stdout",
              rows: OUTPUT,
            },
            { kind: "answer", label: "stdout", value: "name alice ryan / age 21 30", sub: "rows -> columns" },
          ],
        },
      ],
    },
    {
      id: "awk-matrix",
      name: "awk 2D array",
      tagline: "Store every field as m[column, row], then print column by column.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "store every field as m[column, row]",
        "remember width = max NF and height = rows read",
        "for each column i:",
        "    stitch rows 1..height together and print",
      ],
      code: `awk '{
    for (i = 1; i <= NF; i++) m[i, NR] = $i
    if (NF > width) width = NF
    height = NR
}
END {
    for (i = 1; i <= width; i++) {
        line = m[i, 1]
        for (j = 2; j <= height; j++) line = line " " m[i, j]
        print line
    }
}' file.txt`,
      steps: [
        {
          title: "m[column, row] keeps the coordinates",
          body:
            "awk arrays can be keyed by two numbers written as one index. Every field is stored with its position, so the data keeps its shape instead of being flattened into strings.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "file.txt",
              rows: INPUT,
              labels: { "0,0": "m[1,1]", "0,1": "m[2,1]", "1,0": "m[1,2]", "1,1": "m[2,2]", "2,0": "m[1,3]", "2,1": "m[2,3]" },
              caption: "field -> (column, row)",
            },
          ],
        },
        {
          title: "One column at a time",
          body:
            "For column 1 the inner loop reads m[1,1], m[1,2], m[1,3] - a whole output line - before moving to column 2. The loop bounds are `width` and `height`, remembered while reading.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "reading column 1",
              rows: INPUT,
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
              caption: "m[1,1] m[1,2] m[1,3] -> name alice ryan",
            },
          ],
        },
        {
          title: "Print the stitched columns",
          body: "Each column becomes one line of the output - the same transpose, built from a real 2D array.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "stdout",
              rows: OUTPUT,
            },
            { kind: "answer", label: "stdout", value: "name alice ryan / age 21 30", sub: "column-major order" },
          ],
        },
      ],
    },
  ],
};
