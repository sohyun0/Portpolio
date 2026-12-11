import { describe, expect, it } from "vitest";

import { groupColors, tokens } from "./token-data";

describe("디자인 토큰 색상 분류", () => {
  it("기본 팔레트의 10단계와 별도 accent를 구분한다", () => {
    const groups = new Map(groupColors("Primitives"));
    expect(groups.get("primary-blue")).toHaveLength(10);
    expect(groups.get("gray")).toHaveLength(10);
    expect(groups.get("secondary-neon")).toHaveLength(10);
    expect(groups.get("negative-red")).toHaveLength(10);
    expect(groups.get("negative-red · accent")).toHaveLength(1);
  });
  it("semantic 색상을 용도별로 나누고 테스트 토큰 삭제를 반영한다", () => {
    const groups = new Map(groupColors("Semantic"));
    expect(groups.get("primary")?.map((item) => item.name)).toContain(
      "primary.default",
    );
    expect(groups.get("surface")?.map((item) => item.name)).toContain(
      "surface.canvas",
    );
    expect(tokens.some((token) => token.name === "sync-test")).toBe(false);
  });
});
