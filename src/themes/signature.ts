/**
 * Signature palettes for the neo-brutalist design.
 *
 * Each entry is a VS Code color theme (used by Expressive Code for code blocks) plus
 * site-level colors (merged into `siteConfig.themes.overrides`). Both palettes keep code
 * blocks on dark pine-black so syntax colors stay vivid on the light page as well as the dark one.
 */

export const signatureThemeNames = ['pine-paper', 'pine-ink'] as const
export type SignatureThemeName = (typeof signatureThemeNames)[number]

export const isSignatureTheme = (theme: string): theme is SignatureThemeName =>
  (signatureThemeNames as readonly string[]).includes(theme)

type CodePalette = {
  background: string
  chrome: string
  foreground: string
  muted: string
  lineNumber: string
  selection: string
  keyword: string
  operator: string
  string: string
  constant: string
  func: string
  type: string
  property: string
  punctuation: string
  inserted: string
  deleted: string
  ansi: {
    black: string
    red: string
    green: string
    yellow: string
    blue: string
    magenta: string
    cyan: string
    white: string
  }
}

const tokenColors = (p: CodePalette) => [
  {
    scope: ['comment', 'punctuation.definition.comment'],
    settings: { foreground: p.muted, fontStyle: 'italic' },
  },
  {
    scope: [
      'keyword',
      'keyword.control',
      'keyword.other',
      'storage',
      'storage.type',
      'storage.modifier',
      'entity.name.tag',
      'punctuation.definition.tag',
      'variable.language',
    ],
    settings: { foreground: p.keyword },
  },
  {
    scope: ['keyword.operator', 'punctuation.separator.key-value', 'string.regexp'],
    settings: { foreground: p.operator },
  },
  {
    scope: [
      'string',
      'string.quoted',
      'string.template',
      'punctuation.definition.string',
      'markup.inline.raw',
      'markup.fenced_code',
    ],
    settings: { foreground: p.string },
  },
  {
    scope: [
      'constant.numeric',
      'constant.language',
      'constant.character',
      'constant.other',
      'support.constant',
    ],
    settings: { foreground: p.constant },
  },
  {
    scope: [
      'entity.name.function',
      'support.function',
      'variable.function',
      'entity.other.attribute-name',
      'markup.underline.link',
      'string.other.link',
    ],
    settings: { foreground: p.func },
  },
  {
    scope: [
      'entity.name.type',
      'entity.name.class',
      'entity.name.namespace',
      'entity.other.inherited-class',
      'support.class',
      'support.type',
    ],
    settings: { foreground: p.type },
  },
  {
    scope: ['variable', 'variable.other', 'variable.parameter', 'meta.definition.variable'],
    settings: { foreground: p.foreground },
  },
  {
    scope: [
      'variable.other.property',
      'variable.other.object.property',
      'support.variable.property',
      'support.type.property-name',
      'meta.object-literal.key',
    ],
    settings: { foreground: p.property },
  },
  {
    scope: ['punctuation', 'meta.brace', 'punctuation.terminator'],
    settings: { foreground: p.punctuation },
  },
  {
    scope: ['markup.heading', 'entity.name.section'],
    settings: { foreground: p.keyword, fontStyle: 'bold' },
  },
  { scope: ['markup.bold'], settings: { fontStyle: 'bold' } },
  { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
  { scope: ['markup.inserted'], settings: { foreground: p.inserted } },
  { scope: ['markup.deleted', 'invalid'], settings: { foreground: p.deleted } },
]

const codeTheme = (name: SignatureThemeName, p: CodePalette) => ({
  name,
  type: 'dark',
  colors: {
    'editor.background': p.background,
    'editor.foreground': p.foreground,
    'editorLineNumber.foreground': p.lineNumber,
    'editorLineNumber.activeForeground': p.foreground,
    'editor.selectionBackground': p.selection,
    'editorGroupHeader.tabsBackground': p.chrome,
    'editorGroupHeader.tabsBorder': p.chrome,
    'tab.activeBackground': p.background,
    'tab.activeForeground': p.foreground,
    'tab.inactiveBackground': p.chrome,
    'tab.inactiveForeground': p.muted,
    'tab.border': p.chrome,
    'tab.activeBorderTop': p.keyword,
    'titleBar.activeBackground': p.chrome,
    'titleBar.activeForeground': p.punctuation,
    'titleBar.border': p.chrome,
    'terminal.background': p.background,
    'terminal.foreground': p.foreground,
    'terminal.ansiBlack': p.ansi.black,
    'terminal.ansiRed': p.ansi.red,
    'terminal.ansiGreen': p.ansi.green,
    'terminal.ansiYellow': p.ansi.yellow,
    'terminal.ansiBlue': p.ansi.blue,
    'terminal.ansiMagenta': p.ansi.magenta,
    'terminal.ansiCyan': p.ansi.cyan,
    'terminal.ansiWhite': p.ansi.white,
  },
  tokenColors: tokenColors(p),
})

const codePalette = {
  foreground: '#e3efe7',
  muted: '#6f8a7f',
  lineNumber: '#4d6a5f',
  selection: '#ff7a3d44',
  keyword: '#ff7a3d',
  operator: '#ffb08a',
  string: '#6ee7a4',
  constant: '#ffcf5c',
  func: '#5fd3f5',
  type: '#c4a7ff',
  property: '#a8e6ff',
  punctuation: '#9fb8ad',
  inserted: '#6ee7a4',
  deleted: '#ff7a70',
  ansi: {
    black: '#0b1411',
    red: '#ff6b5a',
    green: '#45d38a',
    yellow: '#ffcf5c',
    blue: '#5fd3f5',
    magenta: '#ff7ab8',
    cyan: '#3cc8f0',
    white: '#e3efe7',
  },
}

export const signatureCodeThemes = {
  'pine-paper': codeTheme('pine-paper', {
    ...codePalette,
    background: '#0f1d18',
    chrome: '#172a23',
  }),
  'pine-ink': codeTheme('pine-ink', {
    ...codePalette,
    background: '#070e0b',
    chrome: '#10201a',
  }),
} satisfies Record<SignatureThemeName, unknown>

/**
 * Site-level colors: engineering-pad paper or pine-black ink; code stays dark.
 * Signal orange leads, with electric cyan and pine green in support.
 */
export const signatureSiteColors = {
  'pine-paper': {
    background: '#edf2ea',
    foreground: '#0d1f19',
    accent: '#ff5a1f',
    heading1: '#0d1f19',
    heading2: '#0d1f19',
    heading3: '#b3400e',
    heading4: '#0b6e8f',
    heading5: '#1d7a47',
    heading6: '#6b3bd6',
    list: '#e8501a',
    italic: '#0d1f19',
    link: '#b3400e',
    separator: '#0d1f19',
    note: '#0b6e8f',
    tip: '#1d7a47',
    important: '#6b3bd6',
    caution: '#9a5a00',
    warning: '#c0281b',
    blue: '#1e88e5',
    green: '#2fb36f',
    red: '#e5484d',
    yellow: '#ffc53d',
    magenta: '#d6409f',
    cyan: '#13b5e8',
  },
  'pine-ink': {
    background: '#0b1411',
    foreground: '#e3efe7',
    accent: '#ff7a3d',
    heading1: '#e3efe7',
    heading2: '#e3efe7',
    heading3: '#ff9a66',
    heading4: '#5fd3f5',
    heading5: '#6ee7a4',
    heading6: '#c4a7ff',
    list: '#ff7a3d',
    italic: '#e3efe7',
    link: '#ff9a66',
    separator: '#e3efe7',
    note: '#5fd3f5',
    tip: '#6ee7a4',
    important: '#c4a7ff',
    caution: '#ffcf5c',
    warning: '#ff7a70',
    blue: '#4f9dff',
    green: '#45d38a',
    red: '#ff6b5a',
    yellow: '#ffcf5c',
    magenta: '#ff7ab8',
    cyan: '#3cc8f0',
  },
} satisfies Record<SignatureThemeName, Record<string, string>>

/** Explicit secondary/tertiary fills (cyan, pine green) for the signature palettes. */
export const signatureAccents: Record<SignatureThemeName, { accent2: string; accent3: string }> =
  {
    'pine-paper': { accent2: '#13b5e8', accent3: '#2fb36f' },
    'pine-ink': { accent2: '#3cc8f0', accent3: '#45d38a' },
  }