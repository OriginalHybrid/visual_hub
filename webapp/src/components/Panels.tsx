import { useEffect, useState } from "react";
import type { Approach, Step } from "../lib/types";
import { RichText } from "../lib/RichText";
import { autoCallExample, getPyodide } from "../lib/pyodide";
import { Icon } from "./Icon";

/* ------------------------------------------------------------------ */
/* Panels                                                              */
/* ------------------------------------------------------------------ */

export function StepCard({
  step,
  index,
  total,
  approach,
  nextTitle,
  isDone,
  onPrev,
  onNext,
  onFinish,
}: {
  step: Step;
  index: number;
  total: number;
  approach: Approach;
  nextTitle?: string;
  isDone: boolean;
  onPrev: () => void;
  onNext: () => void;
  onFinish: () => void;
}) {
  const isLast = index === total - 1;
  const noteIcon = step.note?.kind === "warn" ? "alert" : step.note?.kind === "tip" ? "bulb" : "info";
  return (
    <div className="card step-card">
      <div className="step-card__head">
        <span className="step-card__at">
          Step {index + 1} <span className="step-card__of">/ {total}</span>
        </span>
        <span className="chip chip--tag">{approach.name}</span>
      </div>
      <h2 className="step-card__title">{step.title}</h2>
      <div className="step-card__body">
        {step.body.split("\n\n").map((p, i) => (
          <p key={i}>
            <RichText text={p} />
          </p>
        ))}
      </div>
      {step.note && (
        <div className={`note note--${step.note.kind}`}>
          <span className="note__icon">
            <Icon name={noteIcon} />
          </span>
          <div>
            <div className="eyebrow">{step.note.title}</div>
            <p>{step.note.text}</p>
          </div>
        </div>
      )}
      <div className="step-card__nav">
        <button className="btn" onClick={onPrev} disabled={index === 0}>
          <Icon name="left" /> Back
        </button>
        {isLast ? (
          <button className={`btn btn--primary ${isDone ? "is-complete" : ""}`} onClick={onFinish} disabled={isDone}>
            {isDone ? "Completed" : "Finish"} <Icon name="check" />
          </button>
        ) : (
          <button className="btn btn--primary btn--next" onClick={onNext}>
            <span>Next: {nextTitle ?? "continue"}</span> <Icon name="right" />
          </button>
        )}
      </div>
    </div>
  );
}

export function PseudoPanel({ approach, activeLine }: { approach: Approach; activeLine?: number }) {
  return (
    <div className="card panel-card">
      <div className="panel-card__head">
        <Icon name="code" className="panel-card__icon" />
        <h3 className="card__title">Pseudocode</h3>
        <span className="panel-card__meta">{approach.pseudocode.length} lines</span>
      </div>
      <ol className="pseudo">
        {approach.pseudocode.map((line, i) => (
          <li key={i} className={`pseudo__line ${activeLine === i + 1 ? "is-active" : ""}`}>
            <span className="pseudo__num">{i + 1}</span>
            <span className="pseudo__text">{line}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function CodePanel({ code, example }: { code: string; activeLine?: number; example?: string }) {
  const [copied, setCopied] = useState(false);
  const [text, setText] = useState(code);
  const [inputDraft, setInputDraft] = useState(example ?? "");
  const [output, setOutput] = useState<{ text: string; kind: "ok" | "error" } | null>(null);
  const [running, setRunning] = useState(false);
  const [loading, setLoading] = useState(false);

  // A new step or approach supplies new code - reset the editable text and output.
  useEffect(() => {
    setText(code);
    setOutput(null);
    setInputDraft(example ?? "");
  }, [code, example]);


  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // Clipboard API can be unavailable (permissions, http) - fall back.
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(area);
    }
    setCopied(ok);
    window.setTimeout(() => setCopied(false), 1400);
  };

  const run = async () => {
    if (running) return;
    setRunning(true);
    setOutput(null);
    let out = "";
    try {
      if (!window.loadPyodide) setLoading(true);
      const py = await getPyodide();
      setLoading(false);
      py.setStdout({ batched: (msg) => (out += msg + "\n") });
      py.setStderr({ batched: (msg) => (out += msg + "\n") });
      await py.runPythonAsync(text);
      if (!out && (inputDraft || example)) {
        const auto = await autoCallExample(py, inputDraft || example || "");
        if (auto) out = auto + "\n";
      }
      setOutput({ text: out || "(no output - add a print(...) call, or set Input to values matching the function's parameters)", kind: "ok" });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setOutput({ text: (out ? out + "\n" : "") + message, kind: "error" });
    } finally {
      setLoading(false);
      setRunning(false);
    }
  };

  const reset = () => {
    setText(code);
    setInputDraft(example ?? "");
    setOutput(null);
  };

  return (
    <div className="card panel-card code-card">
      <div className="panel-card__head">
        <Icon name="python" className="panel-card__icon" />
        <h3 className="card__title">Python</h3>
        <button className={`mini-btn mini-btn--run ${running ? "is-busy" : ""}`} onClick={run} disabled={running}>
          <Icon name={running ? "pause" : "play"} /> {running ? (loading ? "Loading…" : "Running…") : "Run"}
        </button>
        <button className="mini-btn mini-btn--icon" onClick={reset} title="Reset to the sample code" aria-label="Reset code">
          <Icon name="rotate" />
        </button>
        <button className="mini-btn" onClick={copy}>
          <Icon name={copied ? "check" : "copy"} /> {copied ? "Copied" : "Copy"}
        </button>
      </div>
      {example !== undefined && (
        <label className="code-input">
          <span>Input</span>
          <input
            value={inputDraft}
            onChange={(e) => setInputDraft(e.target.value)}
            spellCheck={false}
            placeholder="nums = [2, 7, 11, 15], target = 9"
            aria-label="Example input used when the code prints nothing"
          />
        </label>
      )}
      <textarea
        className="code-edit"
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
        rows={Math.max(6, text.split("\n").length)}
        aria-label="Editable Python code"
      />
      {output && <pre className={`code-out code-out--${output.kind}`}>{output.text}</pre>}
    </div>
  );
}

export function FactsCard({ approach }: { approach: Approach }) {
  return (
    <div className="card facts-card">
      <div className="facts-card__head">
        <Icon name="spark" className="panel-card__icon" />
        <h3 className="card__title">{approach.name}</h3>
      </div>
      <p className="facts-card__tagline">{approach.tagline}</p>
      <dl>
        <div>
          <dt>Time</dt>
          <dd>
            <span className="chip chip--mono">{approach.time}</span>
          </dd>
        </div>
        <div>
          <dt>Space</dt>
          <dd>
            <span className="chip chip--mono">{approach.space}</span>
          </dd>
        </div>
      </dl>
    </div>
  );
}
