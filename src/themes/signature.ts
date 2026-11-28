/**
 * Signature palettes for the neo-brutalist design.
 *
 * Each entry is a VS Code color theme (used by Expressive Code for code blocks) plus
 * site-level colors (merged into `siteConfig.themes.overrides`). Both palettes keep code
 * blocks on dark ink so syntax colors stay vivid on the cream page as well as the dark one.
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
  foreground: '#f6eed6',
  muted: '#9a9174',
  lineNumber: '#6f6750',
  selection: '#ff4fa855',
  keyword: '#ff5fae',
  operator: '#ff9bd0',
  string: '#ffd84f',
  constant: '#ff9d5c',
  func: '#3fdcc9',
  type: '#9ab8ff',
  property: '#b8e3ff',
  punctuation: '#cdbf9f',
  inserted: '#5be3a4',
  deleted: '#ff7a6b',
  ansi: {
    black: '#16130d',
    red: '#ff6b5a',
    green: '#2fd4c2',
    yellow: '#ffd23f',
    blue: '#7aa2ff',
    magenta: '#ff4fa8',
    cyan: '#2fd4c2',
    white: '#fbf0d9',
  },
}

export const signatureCodeThemes = {
  'pine-paper': codeTheme('pine-paper', {
    ...codePalette,
    background: '#1b1710',
    chrome: '#262017',
  }),
  'pine-ink': codeTheme('pine-ink', {
    ...codePalette,
    background: '#0f0c07',
    chrome: '#1d1810',
  }),
} satisfies Record<SignatureThemeName, unknown>

/** Site-level colors: the page is cream paper or warm ink; code stays dark. */
export const signatureSiteColors = {
  'pine-paper': {
    background: '#fcf2dd',
    foreground: '#17130d',
    accent: '#ec1c8b',
    heading1: '#17130d',
    heading2: '#17130d',
    heading3: '#a3105f',
    heading4: '#0a6f66',
    heading5: '#5b3fd6',
    heading6: '#b4321a',
    list: '#d0157c',
    italic: '#17130d',
    link: '#a3105f',
    separator: '#17130d',
    note: '#2450c8',
    tip: '#08756a',
    important: '#6b3bd6',
    caution: '#855600',
    warning: '#bb2a1e',
    blue: '#2f6bff',
    green: '#11b3a3',
    red: '#ff5a3c',
    yellow: '#ffcf2e',
    magenta: '#ec1c8b',
    cyan: '#11b3a3',
  },
  'pine-ink': {
    background: '#16120b',
    foreground: '#fbf0d9',
    accent: '#ff3d9e',
    heading1: '#fbf0d9',
    heading2: '#fbf0d9',
    heading3: '#ff7ac0',
    heading4: '#3fd8c6',
    heading5: '#b79bff',
    heading6: '#ff8a5c',
    list: '#ff4fa8',
    italic: '#fbf0d9',
    link: '#ff8ac4',
    separator: '#fbf0d9',
    note: '#7aa2ff',
    tip: '#3fd8c6',
    important: '#b79bff',
    caution: '#ffd23f',
    warning: '#ff6b5a',
    blue: '#5b8cff',
    green: '#2fd4c2',
    red: '#ff6b5a',
    yellow: '#ffd23f',
    magenta: '#ff3d9e',
    cyan: '#2fd4c2',
  },
} satisfies Record<SignatureThemeName, Record<string, string>>
