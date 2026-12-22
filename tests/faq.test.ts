import { describe, expect, it } from "vitest";
import { extractFaq } from "@/lib/content/faq";

describe("extractFaq", () => {
  it("reads ### headings, **bold** and `code` questions", () => {
    const body = "## FAQ\n\n### What is A?\nAnswer **one**.\n\n**What is B?**\nSee [this](https://x.com).\n\n`What is C?`\nThree.\n\n## References\n\nnope";
    expect(extractFaq(body)).toEqual([
      { question: "What is A?", answer: "Answer one." },
      { question: "What is B?", answer: "See this." },
      { question: "What is C?", answer: "Three." },
    ]);
  });
  it("returns nothing without a FAQ section", () => expect(extractFaq("## Intro\n\ntext")).toEqual([]));
});
