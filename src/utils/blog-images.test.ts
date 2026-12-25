import { describe, it, expect } from "vitest";
import { rewriteBlogImageUrls, rewriteImagePlaceholders } from "./blog-images.ts";

const stub = async (p: string) =>
  p === "/images/blog/hero.png" ? "/_astro/hero.abc123.webp" : null;

describe("rewriteBlogImageUrls", () => {
  it("rewrites a markdown image URL", async () => {
    const out = await rewriteBlogImageUrls(
      "![alt](/images/blog/hero.png)",
      stub,
    );
    expect(out).toBe("![alt](/_astro/hero.abc123.webp)");
  });

  it("rewrites HTML attributes", async () => {
    const input =
      '<a href="/images/blog/hero.png"><img src="/images/blog/hero.png"></a>';
    const out = await rewriteBlogImageUrls(input, stub);
    expect(out).toBe(
      '<a href="/_astro/hero.abc123.webp"><img src="/_astro/hero.abc123.webp"></a>',
    );
  });

  it("leaves unresolvable blog tokens untouched", async () => {
    const out = await rewriteBlogImageUrls(
      "![x](/images/blog/missing.png)",
      stub,
    );
    expect(out).toBe("![x](/images/blog/missing.png)");
  });

  it("leaves non-blog URLs untouched", async () => {
    const out = await rewriteBlogImageUrls(
      "![x](/images/pages/foo.png)",
      stub,
    );
    expect(out).toBe("![x](/images/pages/foo.png)");
  });
});

describe("rewriteImagePlaceholders", () => {
  it("resolves the image and keeps its alt text and title", async () => {
    const html =
      '<img __ASTRO_IMAGE_="{&#x22;src&#x22;:&#x22;../../assets/blog/hero.png&#x22;,&#x22;alt&#x22;:&#x22;A \\&#x22;b\\&#x22; &#x26; c&#x22;,&#x22;title&#x22;:&#x22;T&#x22;,&#x22;index&#x22;:0}">';
    expect(await rewriteImagePlaceholders(html, stub)).toBe(
      '<img src="/_astro/hero.abc123.webp" alt="A &quot;b&quot; &amp; c" title="T">',
    );
  });
});
