import { useEffect, useState } from "react";

const TYPE_MS = 45, DELETE_MS = 18, HOLD_MS = 2400, GAP_MS = 400;
type Phase = "typing" | "hold" | "deleting" | "gap";

/**
 * Code-snippet typewriter (Figma CodeSnippet 246:6404): types each line in order, holds, deletes, moves on, loops.
 * The not-yet-typed rest stays in the flow as invisible text, so line wraps never jump while typing.
 */
export function CodeTypewriter({ lines }: { lines: string[] }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const line = lines[i];

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      t = setTimeout(() => (n >= line.length ? setPhase("hold") : setN(n + 1)), n >= line.length ? 0 : TYPE_MS);
    } else if (phase === "hold") t = setTimeout(() => setPhase("deleting"), HOLD_MS);
    else if (phase === "deleting") t = setTimeout(() => (n <= 0 ? setPhase("gap") : setN(n - 1)), n <= 0 ? 0 : DELETE_MS);
    else t = setTimeout(() => { setI((x) => (x + 1) % lines.length); setPhase("typing"); }, GAP_MS);
    return () => clearTimeout(t);
  }, [phase, n, line, lines.length]);

  return (
    <div className="code" role="img" aria-label={`Code comment: ${line}`}>
      <div className="code__nums" aria-hidden="true"><span>1</span><span>2</span><span>3</span></div>
      <p className="code__text" aria-hidden="true">
        <span>{line.slice(0, n)}</span><span className="code__caret" data-blink={phase === "hold"} />
        <span className="code__rest">{line.slice(n)}</span>
      </p>
    </div>
  );
}
