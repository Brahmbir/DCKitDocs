import type { LanguageRegistration } from "shiki";

/** TextMate grammar for DCKit console commands. Use it with ```dckit fences. */
const W = String.raw`[A-Za-z_][^\s#"'\x60$(),;\[\]{}]*`;

export const dckitGrammar: LanguageRegistration = {
  name: "dckit",
  scopeName: "source.dckit",
  patterns: [{ include: "#command" }, { include: "#value" }],
  repository: {
    // first word of a line, or after ; && ||
    command: {
      match: String.raw`(^|;|&&|\|\|)\s*(?!(?:true|false|null)\b)(?![rt]["'\x60])(${W})`,
      captures: {
        1: { name: "keyword.operator.dckit" },
        2: { name: "entity.name.function.dckit" },
      },
    },
    value: {
      patterns: [
        { match: "#.*$", name: "comment.line.dckit" },
        { include: "#string" },
        { include: "#variable" },
        { include: "#constructor" },
        { include: "#nested" },
        { match: String.raw`;|&&|\|\|`, name: "keyword.operator.dckit" },
        {
          match: String.raw`(?<![\w.])[+-]?(?:0[xX][0-9a-fA-F]+|0[bB][01]+|0[oO][0-7]+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|inf|nan)(?![\w.])`,
          name: "constant.numeric.dckit",
        },
        { match: String.raw`(?<![\w.])(?:true|false|null)(?![\w.])`, name: "constant.language.dckit" },
        { match: String.raw`[A-Za-z_]\w*(?=\s*:)`, name: "variable.other.property.dckit" },
        { match: String.raw`[\[\]{},:)]`, name: "punctuation.dckit" },
        // any other bare word is text
        { match: W, name: "string.unquoted.dckit" },
      ],
    },
    // Vector3(UP): word directly followed by "("
    constructor: {
      begin: String.raw`(?<![\w.])([A-Za-z_]\w*)(\()`,
      beginCaptures: { 1: { name: "support.class.dckit" }, 2: { name: "punctuation.dckit" } },
      end: String.raw`\)`,
      endCaptures: { 0: { name: "punctuation.dckit" } },
      patterns: [
        { match: String.raw`\b[A-Z][A-Z0-9_]*\b`, name: "constant.language.dckit" },
        { include: "#value" },
      ],
    },
    // (math.add 1 2): a nested command
    nested: {
      begin: String.raw`(\()\s*(${W})?`,
      beginCaptures: { 1: { name: "punctuation.dckit" }, 2: { name: "entity.name.function.dckit" } },
      end: String.raw`\)`,
      endCaptures: { 0: { name: "punctuation.dckit" } },
      patterns: [{ include: "#afterOperator" }, { include: "#value" }],
    },
    afterOperator: {
      match: String.raw`(;|&&|\|\|)\s*(${W})`,
      captures: {
        1: { name: "keyword.operator.dckit" },
        2: { name: "entity.name.function.dckit" },
      },
    },
    string: {
      patterns: [
        { match: String.raw`(?<!\w)r("[^"]*"?|'[^']*'?|\x60[^\x60]*\x60?)`, name: "string.quoted.raw.dckit" },
        {
          begin: String.raw`(?<!\w)t(["'\x60])`,
          end: String.raw`\1`,
          name: "string.template.dckit",
          patterns: [{ include: "#escape" }, { include: "#variable" }],
        },
        {
          begin: String.raw`(?:\^|&(?!&))?(["'\x60])`,
          end: String.raw`\1`,
          name: "string.quoted.dckit",
          patterns: [{ include: "#escape" }],
        },
      ],
    },
    escape: { match: String.raw`\\.`, name: "constant.character.escape.dckit" },
    variable: {
      patterns: [
        {
          match: String.raw`(\$\{)([A-Za-z_]\w*)([?:])?([^}]*)(\})`,
          captures: {
            1: { name: "keyword.operator.dckit" },
            2: { name: "variable.other.dckit" },
            3: { name: "keyword.operator.dckit" },
            4: { name: "string.unquoted.dckit" },
            5: { name: "keyword.operator.dckit" },
          },
        },
        { match: String.raw`\$[A-Za-z_]\w*`, name: "variable.other.dckit" },
      ],
    },
  },
};
