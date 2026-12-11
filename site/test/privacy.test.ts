import test from "node:test";
import assert from "node:assert/strict";
import { renderPrivacyPage } from "../lib/privacy";

test("privacy page has what Google's OAuth review checks", () => {
  const html = renderPrivacyPage();
  assert.match(html, /<title>Privacy policy/);
  assert.match(html, /YouTube Data API/);
  assert.match(html, /Limited Use/);
  assert.match(html, /myaccount\.google\.com\/permissions/);
});
