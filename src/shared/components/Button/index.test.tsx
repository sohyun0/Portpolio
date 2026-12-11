import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Button } from ".";

describe("Button", () => {
  it("defaults to a non-submitting button and forwards accessibility attributes", () => {
    const html = renderToStaticMarkup(
      <Button disabled aria-label="저장">
        저장
      </Button>,
    );
    expect(html).toContain('type="button"');
    expect(html).toContain('disabled=""');
    expect(html).toContain('aria-label="저장"');
  });
  it("allows an explicit submit type", () => {
    expect(renderToStaticMarkup(<Button type="submit">제출</Button>)).toContain(
      'type="submit"',
    );
  });
  it("places decorative icons before or after the text", () => {
    const icon = <svg data-icon="arrow" />;
    const left = renderToStaticMarkup(
      <Button icon={icon} iconPosition="left">
        보기
      </Button>,
    );
    const right = renderToStaticMarkup(
      <Button icon={icon} iconPosition="right">
        보기
      </Button>,
    );
    expect(left.indexOf('data-icon="arrow"')).toBeLessThan(
      left.indexOf("보기"),
    );
    expect(right.indexOf('data-icon="arrow"')).toBeGreaterThan(
      right.indexOf("보기"),
    );
    expect(left).toContain('aria-hidden="true"');
  });
  it("renders external and internal navigation as links", () => {
    const anchor = renderToStaticMarkup(
      <Button as="a" href="https://example.com">
        외부
      </Button>,
    );
    const link = renderToStaticMarkup(
      <Button as="link" href="/projects">
        내부
      </Button>,
    );
    expect(anchor).toContain('href="https://example.com"');
    expect(link).toContain('href="/projects"');
    expect(anchor).not.toContain('type="button"');
    expect(link).not.toContain('type="button"');
  });
});
