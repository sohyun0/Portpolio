import tokenSource from "../../../tokens/design-token.json";

export interface Token {
  name: string;
  type: string;
  value: unknown;
  layer: string;
}

function collectTokens(
  group: Record<string, unknown>,
  layer: string,
  path: string[] = [],
): Token[] {
  return Object.entries(group).flatMap(([key, value]) => {
    if (key.startsWith("$") || !value || typeof value !== "object") return [];
    const item = value as Record<string, unknown>;
    const name = [...path, key];
    if ("$value" in item && typeof item.$type === "string") {
      return [
        { name: name.join("."), type: item.$type, value: item.$value, layer },
      ];
    }
    return collectTokens(item, layer, name);
  });
}

const source = tokenSource as Record<string, unknown>;
export const tokens = tokenSource.$metadata.tokenSetOrder.flatMap((name) => {
  const group = source[name];
  return group && typeof group === "object"
    ? collectTokens(group as Record<string, unknown>, name)
    : [];
});
export const cssName = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function groupColors(layer: "Primitives" | "Semantic") {
  const groups = new Map<string, Token[]>();
  for (const token of tokens.filter(
    (item) => item.type === "color" && item.layer.includes(layer),
  )) {
    const [root, ...parts] = token.name.split(".");
    const group =
      layer === "Primitives" && parts.at(-1) === "accent"
        ? `${root} · accent`
        : root;
    const entries = groups.get(group) ?? [];
    entries.push(token);
    groups.set(group, entries);
  }
  return [...groups.entries()];
}
