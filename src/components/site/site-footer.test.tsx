import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { SiteFooter } from "./site-footer";

test("the footer shows the Medialane logo in the server-rendered page, for both themes", () => {
  const html = renderToStaticMarkup(<SiteFooter />);
  const heading = html.match(/<h2[^>]*>.*?<\/h2>/s)?.[0] ?? "";
  expect(heading).toContain("medialane-dark-logo.png");
  expect(heading).toContain("medialane-light-logo.png");
  expect(heading.match(/alt="Medialane"/g)).toHaveLength(2);
});
