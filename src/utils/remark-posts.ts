/**
 * What the posts need on top of plain Markdown, as one remark plugin:
 *
 * - `--` and `---` become an em dash, outside code.
 * - A blockquote's last paragraph that starts with a dash is its attribution
 *   and becomes a `<footer>`. A blockquote that starts with `[!aside]` gets
 *   the `aside` class.
 * - Footnotes get book-style marks (*, †, ‡ …), and the "-dwk" signature goes
 *   before them. `public/js/footnote-popup.js` and `global.css` use this markup.
 * - A bare address in the text stays text. Only Markdown links become links.
 * - An emoji domain in a link becomes Punycode, which every feed reader opens.
 * - `/images/blog/{file}` points at the original in `src/assets/blog/`, so
 *   Astro optimizes it.
 *
 * Astro keeps rendered posts in a cache. After a change to this file, run
 * `npx astro build --force` once, or the posts keep their old HTML.
 */

import { dirname, relative, resolve } from "node:path";
import { domainToASCII } from "node:url";

export interface MdNode {
  type: string;
  value?: string;
  url?: string;
  identifier?: string;
  children?: MdNode[];
  position?: { start: { offset?: number } };
  data?: { hName?: string; hProperties?: Record<string, unknown> };
}

const BLOG_IMAGES = "/images/blog/";
const ASIDE_RE = /^\s*\[!aside\]\s*/;
const ATTRIBUTION_RE = /^\s*[—–]\s*/;

/** Marks in print order. After the sixth footnote they double, then triple. */
const FOOTNOTE_MARKS = ["*", "†", "‡", "§", "¶", "‖"];

export function footnoteMark(index: number): string {
  const mark = FOOTNOTE_MARKS[index % FOOTNOTE_MARKS.length];
  return mark.repeat(Math.floor(index / FOOTNOTE_MARKS.length) + 1);
}

/** Whether a post body defines footnotes (and so carries its own signature). */
export function hasFootnotes(body: string | undefined): boolean {
  return /^\[\^[^\]]+\]:/m.test(body ?? "");
}

function walk(node: MdNode, visit: (node: MdNode) => void): void {
  visit(node);
  for (const child of node.children ?? []) walk(child, visit);
}

/** A node that renders as the HTML element `name`. */
function element(
  name: string,
  properties: Record<string, unknown>,
  children: MdNode[],
): MdNode {
  return {
    type: "paragraph",
    data: { hName: name, hProperties: properties },
    children,
  };
}

const text = (value: string): MdNode => ({ type: "text", value });

/** Removes `pattern` from the start of a paragraph. False if it isn't there. */
function stripStart(paragraph: MdNode | undefined, pattern: RegExp): boolean {
  const first = paragraph?.type === "paragraph" ? paragraph.children?.[0] : undefined;
  if (first?.type !== "text" || !pattern.test(first.value ?? "")) return false;
  first.value = (first.value ?? "").replace(pattern, "");
  if (!first.value) paragraph?.children?.shift();
  return true;
}

function formatBlockquote(quote: MdNode): void {
  const children = quote.children ?? [];
  if (stripStart(children[0], ASIDE_RE)) {
    quote.data = { hProperties: { className: ["aside"] } };
    if (children[0].children?.length === 0) children.shift();
  }
  const last = children.at(-1);
  if (last && stripStart(last, ATTRIBUTION_RE)) last.data = { hName: "footer" };
}

function formatFootnotes(tree: MdNode): void {
  const definitions = new Map<string, MdNode>();
  tree.children = (tree.children ?? []).filter((node) => {
    if (node.type !== "footnoteDefinition") return true;
    definitions.set(node.identifier ?? "", node);
    return false;
  });
  if (definitions.size === 0) return;

  /** Identifiers in the order of their first reference, with a count of each. */
  const references = new Map<string, number>();
  walk(tree, (node) => {
    if (node.type !== "footnoteReference") return;
    const id = node.identifier ?? "";
    const count = (references.get(id) ?? 0) + 1;
    references.set(id, count);
    const index = [...references.keys()].indexOf(id);
    const mark = footnoteMark(index);
    const suffix = count > 1 ? `:${count - 1}` : "";
    Object.assign(
      node,
      element("sup", { className: ["footnote-ref"] }, [
        element("a", { href: `#footnote${index + 1}`, dataFnMark: mark }, [text(mark)]),
        element(
          "a",
          { id: `footnote-ref${index + 1}${suffix}`, className: ["footnote-anchor"] },
          [],
        ),
      ]),
    );
  });

  const items = [...references].flatMap(([id, count], index) => {
    const blocks = definitions.get(id)?.children;
    if (!blocks) return [];
    const mark = footnoteMark(index);
    const symbol = element(
      "span",
      { className: ["footnote-symbol"], dataFnMark: mark },
      [text(mark)],
    );
    const backrefs = Array.from({ length: count }, (_, i) => [
      text(" "),
      element(
        "a",
        {
          href: `#footnote-ref${index + 1}${i > 0 ? `:${i}` : ""}`,
          className: ["footnote-backref"],
        },
        [text("⏎")],
      ),
    ]).flat();
    const first = blocks[0];
    if (first?.type === "paragraph") first.children?.unshift(symbol);
    else blocks.unshift({ type: "paragraph", children: [symbol] });
    const last = blocks.at(-1);
    if (last?.type === "paragraph") last.children?.push(...backrefs);
    else blocks.push(...backrefs);
    return [
      element("li", { id: `footnote${index + 1}`, className: ["footnote-item"] }, blocks),
    ];
  });

  tree.children.push(
    element("p", { className: ["signature"] }, [text("-dwk")]),
    element("hr", { className: ["footnotes-sep"] }, []),
    element("section", { className: ["footnotes"] }, [
      element("ol", { className: ["footnotes-list"] }, items),
    ]),
  );
}

/** A link that GFM made from a bare address, not from `[text](url)` or `<url>`. */
function isBareAddress(node: MdNode, source: string): boolean {
  const start = node.position?.start.offset;
  return start === undefined || !/[[<]/.test(source[start]);
}

function formatLink(node: MdNode, source: string): void {
  if (isBareAddress(node, source)) {
    Object.assign(node, text(node.children?.[0]?.value ?? ""), { children: undefined });
    return;
  }
  node.url = node.url?.replace(
    /^(https?:\/\/)([^/?#]*[^\x00-\x7F][^/?#]*)/,
    (address, scheme: string, host: string) => {
      const ascii = domainToASCII(host);
      return ascii ? scheme + ascii : address;
    },
  );
}

export default function remarkPosts() {
  return (tree: MdNode, file: { path?: string; value?: unknown }) => {
    const source = String(file.value ?? "");
    walk(tree, (node) => {
      if (node.type === "link") formatLink(node, source);
      if (node.type === "text") {
        node.value = (node.value ?? "").replace(/---?/g, "—");
      } else if (node.type === "image" && node.url?.startsWith(BLOG_IMAGES) && file.path) {
        const original = resolve("src/assets/blog", node.url.slice(BLOG_IMAGES.length));
        node.url = relative(dirname(file.path), original).replaceAll("\\", "/");
      }
    });
    walk(tree, (node) => {
      if (node.type === "blockquote") formatBlockquote(node);
    });
    formatFootnotes(tree);
  };
}
