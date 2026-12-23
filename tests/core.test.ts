import assert from "node:assert/strict";
import { test } from "node:test";
import { slugify, safeUrl } from "../lib/site";
import { hashPassword, verifyPassword } from "../lib/password";
import { sanitizeArticle } from "../lib/sanitize";
test("slug normalization supports multilingual text and stable hyphens", () => {
  assert.equal(slugify("  Café & Wellness!  "), "cafe-wellness");
  assert.equal(
    slugify("প্রাকৃতিক স্বাস্থ্য"),
    "প্রাকৃতিক-স্বাস্থ্য".normalize("NFKD"),
  );
});
test("URL policy rejects script and protocol-relative URLs", () => {
  assert.equal(safeUrl("https://example.com/image.webp"), true);
  assert.equal(safeUrl("/media/image.webp"), true);
  assert.equal(safeUrl("//example.com"), false);
  assert.equal(safeUrl("javascript:alert(1)"), false);
});
test("scrypt uses different salts and verifies only the correct password", () => {
  const a = hashPassword("test-only-example"),
    b = hashPassword("test-only-example");
  assert.notEqual(a, b);
  assert.ok(verifyPassword("test-only-example", a));
  assert.equal(verifyPassword("wrong", a), false);
});
test("sanitizer preserves supported rich formatting", () => {
  const html = sanitizeArticle(
    '<h2>Heading</h2><p><strong>Bold</strong> <span style="color:#123456;font-size:18px">Color</span></p><table><tbody><tr><td>Cell</td></tr></tbody></table><div data-rich-block="true" data-kind="math" data-source="x^2"></div>',
  );
  assert.match(html, /<strong>Bold<\/strong>/);
  assert.match(html, /font-size:18px/);
  assert.match(html, /<table>/);
  assert.match(html, /data-kind="math"/);
});
test("sanitizer rejects execution attributes, embedded scripts and unsafe links", () => {
  const html = sanitizeArticle(
    '<script>alert(1)</script><img src="javascript:alert(1)" onerror="alert(1)"><a href="javascript:alert(1)">Text</a><iframe src="https://example.com"></iframe>',
  );
  assert.doesNotMatch(html, /script|onerror|javascript:|iframe/);
});
