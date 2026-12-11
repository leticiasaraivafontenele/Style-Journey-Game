export interface HtmlNode {
  key: string;
  tag: string;
  id?: string;
  class?: string;
  children: HtmlNode[];
}

const INDENT = '  ';

const openTag = ({ tag, id, class: className }: HtmlNode): string =>
  `<${tag}${id ? ` id="${id}"` : ''}${className ? ` class="${className}"` : ''}>`;

export function renderHtml(node: HtmlNode, depth = 0): string {
  const pad = INDENT.repeat(depth);
  if (node.children.length === 0) return `${pad}${openTag(node)}</${node.tag}>`;

  return [
    `${pad}${openTag(node)}`,
    ...node.children.map((child) => renderHtml(child, depth + 1)),
    `${pad}</${node.tag}>`,
  ].join('\n');
}

interface BuiltDom {
  root: DocumentFragment;
  keys: Map<Element, string>;
}

const domCache = new WeakMap<HtmlNode, BuiltDom>();

function buildDom(tree: HtmlNode): BuiltDom {
  const cached = domCache.get(tree);
  if (cached) return cached;

  const keys = new Map<Element, string>();
  const create = (node: HtmlNode): Element => {
    const el = document.createElement(node.tag);
    if (node.id) el.setAttribute('id', node.id);
    if (node.class) el.setAttribute('class', node.class);
    keys.set(el, node.key);
    el.append(...node.children.map(create));
    return el;
  };

  const root = document.createDocumentFragment();
  root.append(create(tree));

  const built = { root, keys };
  domCache.set(tree, built);
  return built;
}

export function selectKeys(tree: HtmlNode, selector: string): ReadonlySet<string> | null {
  const { root, keys } = buildDom(tree);
  try {
    return new Set(Array.from(root.querySelectorAll(selector), (el) => keys.get(el)!));
  } catch {
    return null;
  }
}

export const sameKeys = (a: ReadonlySet<string> | null, b: ReadonlySet<string> | null): boolean =>
  a !== null && b !== null && a.size === b.size && [...a].every((key) => b.has(key));
