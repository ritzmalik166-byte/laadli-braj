import type { CSSProperties } from "react";

/** Text whose words rise one after another as it is scrolled into view. "\n" is a line break. */
export default function Words({ children }: { children: string }) {
  const lines = children.split("\n").map((l) => l.split(" "));
  const n = lines.flat().length;
  let i = 0;
  return (
    <span className="words" style={{ "--n": n } as CSSProperties}>
      {lines.map((line, l) => (
        <span key={l}>
          {l > 0 && <br />}
          {line.map((w, k) => <span key={k}>{k > 0 && " "}<span className="word" style={{ "--i": i++ } as CSSProperties}>{w}</span></span>)}
        </span>
      ))}
    </span>
  );
}
