import type { ReactNode } from "react";

type TokenType = "comment" | "kw" | "str" | "fn" | "num" | "plain";

interface CodeToken {
  t: TokenType;
  c: string;
}

interface CodeBlockProps {
  /** File name shown in the window chrome. */
  title?: string;
  /** Badge label (e.g. "TS", "JS"). */
  badge?: string;
  /** Code lines; auto-tokenized for lightweight syntax coloring. */
  lines: string[];
  className?: string;
}

const COMMENT_PREFIXES = ["//", "#", "/*"];

const KEYWORDS = [
  "const", "let", "var", "function", "return", "import", "export",
  "from", "async", "await", "new", "class", "if", "else", "type",
  "interface", "extends", "of", "in", "this", "true", "false", "null",
  "undefined", "default", "for", "while",
];

function tokenize(line: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let i = 0;

  while (i < line.length) {
    const rest = line.slice(i);

    if (COMMENT_PREFIXES.some((p) => rest.startsWith(p))) {
      tokens.push({ t: "comment", c: rest });
      break;
    }

    const str = rest.match(/^"(?:[^"\\]|\\.)*"/);
    if (str) {
      tokens.push({ t: "str", c: str[0] });
      i += str[0].length;
      continue;
    }

    const sq = rest.match(/^'(?:[^'\\]|\\.)*'/);
    if (sq) {
      tokens.push({ t: "str", c: sq[0] });
      i += sq[0].length;
      continue;
    }

    const num = rest.match(/^\d+(?:\.\d+)?/);
    if (num) {
      tokens.push({ t: "num", c: num[0] });
      i += num[0].length;
      continue;
    }

    const kw = KEYWORDS.find((k) => rest.startsWith(`${k}`) && /^[A-Za-z_$]/.test(k));
    if (kw && (rest.length === kw.length || /[\s()[\]{}.,;:<>'"`+\-*&=!?|/]/.test(rest[kw.length]))) {
      tokens.push({ t: "kw", c: kw });
      i += kw.length;
      continue;
    }

    // Function-ish call pattern: identifier immediately followed by "("
    const fn = rest.match(/^[A-Za-z_$][\w$]*(?=\()/);
    if (fn) {
      tokens.push({ t: "fn", c: fn[0] });
      i += fn[0].length;
      continue;
    }

    tokens.push({ t: "plain", c: rest[0] });
    i += 1;
  }

  return tokens;
}

export default function CodeBlock({
  title = "app.tsx",
  badge = "TS",
  lines,
  className = "",
}: CodeBlockProps) {
  const rows: ReactNode[] = lines.map((line, index) => {
    const tokens = tokenize(line);
    return (
      <div className="vv-codeblock__line" key={index}>
        <span className="vv-codeblock__ln">{index + 1}</span>
        <code className="vv-codeblock__tokens">
          {tokens.map((tk, j) => (
            <span key={j} className={`tk-${tk.t}`}>
              {tk.c}
            </span>
          ))}
        </code>
      </div>
    );
  });

  return (
    <div className={`vv-codeblock ${className}`}>
      <div className="vv-codeblock__bar">
        <span className="vv-codeblock__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="vv-codeblock__title">{title}</span>
        {badge ? <span className="vv-codeblock__badge">{badge}</span> : null}
      </div>
      <pre className="vv-codeblock__body">{rows}</pre>
    </div>
  );
}
