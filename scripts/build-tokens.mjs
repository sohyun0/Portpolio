import { readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";

const sourcePath = new URL("../tokens/design-token.json", import.meta.url);
const cssPath = new URL(
  "../src/shared/styles/design-tokens.css",
  import.meta.url,
);
const { values } = parseArgs({ options: { check: { type: "boolean" } } });
const source = JSON.parse(readFileSync(sourcePath, "utf8"));
const order = source.$metadata?.tokenSetOrder;
const isObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);
const kebab = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const alias = /^\{([^{}]+)\}$/;
const hexColor = /^#(?:[a-f0-9]{3}|[a-f0-9]{4}|[a-f0-9]{6}|[a-f0-9]{8})$/i;

if (!Array.isArray(order) || order.some((name) => typeof name !== "string")) {
  throw new Error(
    "토큰 세트 순서를 $metadata.tokenSetOrder에서 찾을 수 없습니다.",
  );
}

const sets = order.map((name) => ({
  name,
  parts: name.split("/").map((part) => part.trim()),
}));
for (const layer of ["Primitives", "Semantic"]) {
  const matches = sets.filter(
    ({ parts }) => parts[0] === "Portfolio" && parts[1] === layer,
  );
  if (matches.length !== 1 || matches[0].parts[2] !== "Mode 1") {
    throw new Error(`Portfolio/${layer}에서 Mode 1 하나를 기대합니다.`);
  }
}

const tokens = new Map();
function collect(group, layer, path = []) {
  for (const [key, item] of Object.entries(group)) {
    if (key.startsWith("$")) continue;
    const parts = [...path, key];
    const name = parts.join(".");
    if (!isObject(item)) throw new Error(`${name}: 토큰 객체가 필요합니다.`);
    if (!Object.hasOwn(item, "$value")) {
      collect(item, layer, parts);
      continue;
    }
    if (tokens.has(name)) throw new Error(`토큰 이름이 중복됩니다: ${name}`);
    const cssName = kebab(name);
    if (!cssName) throw new Error(`${name}: CSS 이름을 만들 수 없습니다.`);
    tokens.set(name, { type: item.$type, value: item.$value, layer, cssName });
  }
}

for (const { name, parts } of sets) {
  if (
    name !== "Global" &&
    (parts[0] !== "Portfolio" || !["Primitives", "Semantic"].includes(parts[1]))
  )
    continue;
  if (!isObject(source[name])) throw new Error(`토큰 세트가 없습니다: ${name}`);
  collect(source[name], parts[1]);
}

function follow(key, chain) {
  if (chain.includes(key))
    throw new Error(`토큰 참조 순환: ${[...chain, key].join(" → ")}`);
  const target = tokens.get(key);
  if (!target)
    throw new Error(`${chain.at(-1)}: 참조하는 토큰이 없습니다 (${key}).`);
  return target;
}

function resolve(value, chain) {
  if (Array.isArray(value)) return value.map((item) => resolve(item, chain));
  if (isObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, resolve(item, chain)]),
    );
  }
  const reference = typeof value === "string" && value.match(alias);
  if (!reference) return value;
  const key = reference[1];
  return resolve(follow(key, chain).value, [...chain, key]);
}

function colorName(token) {
  return token.layer === "Semantic"
    ? `--color-${token.cssName}`
    : `--portfolio-${token.cssName}`;
}

function color(value, chain) {
  if (typeof value === "string" && hexColor.test(value)) return value;
  if (typeof value !== "string")
    throw new Error(`${chain.at(-1)}: 색상 값이 필요합니다.`);
  const reference = value.match(alias);
  const alpha = value.match(
    /^rgba\(\s*\{([^{}]+)\}\s*,\s*(0(?:\.\d+)?|1(?:\.0+)?)\s*\)$/i,
  );
  if (reference || alpha) {
    const key = (reference ?? alpha)[1];
    const target = follow(key, chain);
    if (target.type !== "color")
      throw new Error(`${chain.at(-1)}: ${key}는 컬러 토큰이 아닙니다.`);
    color(target.value, [...chain, key]);
    const css = `var(${colorName(target)})`;
    return alpha
      ? `color-mix(in srgb, ${css} ${Number(alpha[2]) * 100}%, transparent)`
      : css;
  }
  throw new Error(`${chain.at(-1)}: 지원하지 않는 색상 ${value}`);
}

function length(value, name, percentUnit) {
  if (typeof value === "number" && Number.isFinite(value))
    return `${value / 16}rem`;
  if (typeof value === "string" && /^-?(?:\d+\.?\d*|\.\d+)px$/.test(value))
    return `${Number.parseFloat(value) / 16}rem`;
  if (
    typeof value === "string" &&
    /^-?(?:\d+\.?\d*|\.\d+)(px|rem|em)$/.test(value)
  )
    return value;
  if (
    typeof value === "string" &&
    percentUnit &&
    /^-?(?:\d+\.?\d*|\.\d+)%$/.test(value)
  ) {
    return percentUnit === "em" ? `${Number.parseFloat(value) / 100}em` : value;
  }
  throw new Error(`${name}: 지원하지 않는 길이 ${value}`);
}

const fontWeights = new Map([
  ["thin", 100],
  ["extralight", 200],
  ["light", 300],
  ["regular", 400],
  ["normal", 400],
  ["medium", 500],
  ["semibold", 600],
  ["bold", 700],
  ["extrabold", 800],
  ["black", 900],
  ["heavy", 900],
]);

function typography(value, name) {
  if (
    !isObject(value) ||
    typeof value.fontFamily !== "string" ||
    !/^[\p{L}\p{N} ._-]+$/u.test(value.fontFamily)
  ) {
    throw new Error(`${name}: 유효한 글꼴 이름이 필요합니다.`);
  }
  const weight =
    fontWeights.get(
      String(value.fontWeight).replace(/[\s-]/g, "").toLowerCase(),
    ) ?? Number(value.fontWeight);
  if (!Number.isFinite(weight) || weight < 1 || weight > 1000)
    throw new Error(`${name}: 유효한 글꼴 굵기가 필요합니다.`);
  const textCase = value.textCase ?? "none";
  const textDecoration = value.textDecoration ?? "none";
  if (
    !["none", "uppercase", "lowercase", "capitalize"].includes(textCase) ||
    !["none", "underline", "line-through", "overline"].includes(textDecoration)
  ) {
    throw new Error(`${name}: 지원하지 않는 텍스트 변형 또는 장식입니다.`);
  }

  const fallback =
    value.fontFamily === "IBM Plex Mono" ? "monospace" : "sans-serif";
  const properties = [
    ...(value.fontFamily === "SUIT Variable"
      ? []
      : [
          [
            "font-family",
            value.fontFamily === "Outfit"
              ? `var(--font-outfit, "Outfit"), ${fallback}`
              : `${JSON.stringify(value.fontFamily)}, ${fallback}`,
          ],
        ]),
    ["font-size", length(value.fontSize, name)],
    ["font-weight", weight],
    [
      "line-height",
      value.lineHeight === "AUTO"
        ? "normal"
        : length(value.lineHeight, name, "%"),
    ],
    ["letter-spacing", length(value.letterSpacing ?? 0, name, "em")],
    ["text-indent", length(value.paragraphIndent ?? 0, name)],
    ["text-transform", textCase],
    ["text-decoration-line", textDecoration],
    ["--type-paragraph-spacing", length(value.paragraphSpacing ?? 0, name)],
  ];
  return properties
    .map(([property, content]) => `  ${property}: ${content};`)
    .join("\n");
}

function shadow(value, name) {
  const layers = Array.isArray(value) ? value : [value];
  if (!layers.length) throw new Error(`${name}: 그림자 레이어가 필요합니다.`);
  return layers
    .map((layer) => {
      if (
        !isObject(layer) ||
        !["dropShadow", "innerShadow"].includes(layer.type)
      ) {
        throw new Error(`${name}: 유효한 그림자 레이어가 필요합니다.`);
      }
      const lengths = [layer.x, layer.y, layer.blur, layer.spread].map((item) =>
        length(item, name),
      );
      const inset = layer.type === "innerShadow" ? "inset " : "";
      return `${inset}${lengths.join(" ")} ${color(layer.color, [name])}`;
    })
    .join(", ");
}

const primitiveCss = new Map();
const themeCss = new Map();
const utilities = new Map();
function add(output, name, value) {
  if (output.has(name))
    throw new Error(`변환된 CSS 이름이 중복됩니다: ${name}`);
  output.set(name, value);
}

const supportedScalars = new Set([
  "fontFamilies",
  "fontWeights",
  "fontSizes",
  "lineHeights",
  "letterSpacing",
  "dimension",
  "paragraphSpacing",
  "textCase",
  "textDecoration",
]);

for (const [name, token] of tokens) {
  if (token.type === "color") {
    add(
      token.layer === "Semantic" ? themeCss : primitiveCss,
      colorName(token),
      color(token.value, [name]),
    );
    continue;
  }
  const value = resolve(token.value, [name]);
  if (token.type === "typography") {
    add(utilities, `type-${token.cssName}`, typography(value, name));
  } else if (token.type === "boxShadow") {
    const styleName = token.cssName.replace(/^shadow-/, "");
    add(themeCss, `--shadow-${styleName}`, shadow(value, name));
  } else if (!supportedScalars.has(token.type)) {
    throw new Error(`${name}: 지원하지 않는 토큰 유형 ${token.type}`);
  }
}

function render(name, entries) {
  return `${name} {\n${[...entries].map(([key, value]) => `  ${key}: ${value};`).join("\n")}\n}`;
}

const css =
  [
    "/* Generated by npm run tokens:build from tokens/design-token.json. */",
    render(":root", primitiveCss),
    render("@theme static", themeCss),
    ...[...utilities].map(
      ([name, properties]) => `@utility ${name} {\n${properties}\n}`,
    ),
  ].join("\n\n") + "\n";

if (values.check) {
  if (readFileSync(cssPath, "utf8") !== css)
    throw new Error(
      "CSS가 원본 토큰과 다릅니다. npm run tokens:build를 실행하세요.",
    );
} else {
  writeFileSync(cssPath, css);
}
console.log(
  `${tokens.size}개 토큰 검증 · 색상 ${primitiveCss.size + [...themeCss.keys()].filter((name) => name.startsWith("--color-")).length}개 · 텍스트 스타일 ${utilities.size}개`,
);
