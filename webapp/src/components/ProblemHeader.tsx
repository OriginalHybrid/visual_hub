import type { QuestionMeta } from "../lib/types";
import { Icon } from "./Icon";

const label = { EASY: "Easy", MEDIUM: "Medium", HARD: "Hard" } as const;

export function ProblemHeader({ meta }: { meta: QuestionMeta }) {
  return (
    <header className="problem-head">
      <div className="problem-head__title">
        <span className="problem-head__num">#{meta.num}</span>
        <h1>{meta.title}</h1>
        <span className={`chip chip--diff chip--${meta.difficulty.toLowerCase()}`}>{label[meta.difficulty]}</span>
      </div>
      <a
        className="btn btn--ghost"
        href={`https://leetcode.com/problems/${meta.slug}/`}
        target="_blank"
        rel="noreferrer"
      >
        Problem <Icon name="external" />
      </a>
    </header>
  );
}
