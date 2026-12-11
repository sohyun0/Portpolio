import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Container } from ".";

describe("Container", () => {
  it("renders a section by default and forwards its attributes", () => {
    const html = renderToStaticMarkup(
      <Container id="about" aria-label="소개">
        내용
      </Container>,
    );
    expect(html).toContain("<section");
    expect(html).toContain('id="about"');
    expect(html).toContain('aria-label="소개"');
  });
  it("renders the requested semantic element and retains class names", () => {
    const html = renderToStaticMarkup(
      <Container as="main" className="example">
        내용
      </Container>,
    );
    expect(html).toContain("<main");
    expect(html).toContain("example");
  });
});
