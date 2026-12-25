import { describe, it, expect } from "vitest";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import remarkPosts, { footnoteMark, hasFootnotes } from "./remark-posts.ts";

const processor = await createMarkdownProcessor({
  smartypants: false,
  syntaxHighlight: false,
  remarkPlugins: [remarkPosts],
});
const render = async (markdown: string) => (await processor.render(markdown)).code;

describe("remarkPosts", () => {
  it("turns double and triple hyphens into em dashes, but not in code", async () => {
    expect(await render("a--b --- c `--flag`")).toBe(
      "<p>a—b — c <code>--flag</code></p>",
    );
  });

  it("marks footnotes and puts the signature before them", async () => {
    const html = await render("One[^a], two[^b], one[^a].\n\n[^b]: B\n[^a]: A");
    expect(html).toContain(
      '<sup class="footnote-ref"><a href="#footnote1" data-fn-mark="*">*</a><a id="footnote-ref1" class="footnote-anchor"></a></sup>',
    );
    expect(html).toContain('<a id="footnote-ref1:1" class="footnote-anchor">');
    expect(html).toMatch(/-dwk<\/p>\s*<hr class="footnotes-sep">\s*<section/);
    expect(html).toContain(
      '<li id="footnote1" class="footnote-item"><p><span class="footnote-symbol" data-fn-mark="*">*</span>A <a href="#footnote-ref1" class="footnote-backref">⏎</a> <a href="#footnote-ref1:1" class="footnote-backref">⏎</a></p></li>',
    );
    expect(html.indexOf('id="footnote1"')).toBeLessThan(html.indexOf('id="footnote2"'));
  });

  it("formats quote attributions and asides", async () => {
    expect(await render("> Quote\n>\n> --Someone")).toContain(
      "<footer>Someone</footer>",
    );
    const aside = await render("> [!aside] Note");
    expect(aside).toContain('<blockquote class="aside">');
    expect(aside).toContain("<p>Note</p>");
  });

  it("links Markdown links only", async () => {
    expect(await render("See http://example.com/ now")).toBe(
      "<p>See http://example.com/ now</p>",
    );
    expect(await render("[a](http://example.com/)")).toContain("<a href=");
    expect(await render("<http://example.com/>")).toContain("<a href=");
  });

  it("writes emoji domains as Punycode", async () => {
    expect(await render("[a](https://🐔.tk/b)")).toContain('href="https://xn--co8h.tk/b"');
  });
});

describe("footnoteMark", () => {
  it("doubles the marks after the sixth footnote", () => {
    expect([0, 1, 5, 6].map(footnoteMark)).toEqual(["*", "†", "‖", "**"]);
  });
});

describe("hasFootnotes", () => {
  it("looks for a definition", () => {
    expect(hasFootnotes("a[^1]\n\n[^1]: b")).toBe(true);
    expect(hasFootnotes("a[^1]")).toBe(false);
    expect(hasFootnotes(undefined)).toBe(false);
  });
});
