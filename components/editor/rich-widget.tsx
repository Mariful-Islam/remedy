import { MathBlock } from "./math-block";
import { RichDiagram } from "./rich-diagram";

export function RichWidget({ kind, source }: { kind: string; source: string }) {
  if (kind === "math") return <MathBlock source={source} />;
  if (kind === "diagram") return <RichDiagram source={source} />;
  return null;
}
