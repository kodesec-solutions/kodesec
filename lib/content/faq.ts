export type FaqItem = { question: string; answer: string };

const plain = (s: string) =>
  s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/**
 * Pulls question/answer pairs out of a post's "## FAQ" / "## Frequently Asked Questions" section so the page can
 * emit FAQPage JSON-LD. A question is a `### heading`, a line that is only **bold**, or a line that is only `code`.
 */
export function extractFaq(body: string): FaqItem[] {
  const m = body.match(/^##\s+(?:FAQ|Frequently Asked Questions)\s*$([\s\S]*?)(?=^##\s|(?![\s\S]))/im);
  if (!m) return [];
  const items: FaqItem[] = [];
  let current: { question: string; lines: string[] } | null = null;
  const flush = () => {
    if (current) {
      const answer = plain(current.lines.join(" "));
      if (answer) items.push({ question: current.question, answer });
    }
  };
  for (const raw of m[1].split("\n")) {
    const line = raw.trim();
    const q = line.match(/^###\s+(.+)$/) ?? line.match(/^\*\*(.+\?)\*\*$/) ?? line.match(/^`(.+\?)`$/);
    if (q) {
      flush();
      current = { question: plain(q[1]), lines: [] };
    } else if (current && line && line !== "---") {
      current.lines.push(line);
    }
  }
  flush();
  return items;
}
