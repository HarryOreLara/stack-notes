import { Component, computed, input, signal } from '@angular/core';
import { LucideCopy } from '@lucide/angular';

type TokenKind =
  | ''
  | 'token-comment'
  | 'token-string'
  | 'token-number'
  | 'token-keyword'
  | 'token-type'
  | 'token-literal'
  | 'token-property'
  | 'token-instruction'
  | 'token-command'
  | 'token-flag'
  | 'token-decorator'
  | 'token-class';
interface CodeToken {
  text: string;
  kind: TokenKind;
}

const keywords = new Set([
  'import',
  'from',
  'export',
  'class',
  'interface',
  'const',
  'let',
  'readonly',
  'return',
  'new',
  'public',
  'private',
  'protected',
  'record',
  'abstract',
  'extends',
  'implements',
  'if',
  'else',
  'throw',
  'throws',
  'static',
  'async',
  'await',
]);
const types = new Set(['string', 'number', 'boolean', 'void', 'String', 'long', 'int', 'var']);
const literals = new Set(['true', 'false', 'null']);
const properties = new Set([
  'apiVersion',
  'kind',
  'metadata',
  'spec',
  'name',
  'type',
  'data',
  'image',
  'port',
  'targetPort',
  'selector',
  'labels',
  'containers',
  'namespace',
  'replicas',
  'requests',
  'storage',
  'resources',
]);
const instructions = new Set(['FROM', 'WORKDIR', 'COPY', 'RUN', 'EXPOSE', 'CMD']);
const commands = new Set(['docker', 'kubectl', 'npm', 'java', 'javac']);
const words = [
  ...keywords,
  ...types,
  ...literals,
  ...properties,
  ...instructions,
  ...commands,
].join('|');
const tokenPattern = new RegExp(
  `\\/\\/[^\\n]*|#[^\\n]*|"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\x60(?:\\\\.|[^\x60\\\\])*\x60|@[A-Za-z_]\\w*|--[a-z][\\w-]*|\\b(?:${words})\\b|\\b[A-Z][A-Za-z0-9_]*\\b|\\b\\d+(?:\\.\\d+)?\\b`,
  'g',
);

function tokenKind(value: string): TokenKind {
  if (value.startsWith('//') || value.startsWith('#')) return 'token-comment';
  if (/^["'`]/.test(value)) return 'token-string';
  if (value.startsWith('@')) return 'token-decorator';
  if (value.startsWith('--')) return 'token-flag';
  if (/^\d/.test(value)) return 'token-number';
  if (keywords.has(value)) return 'token-keyword';
  if (types.has(value)) return 'token-type';
  if (literals.has(value)) return 'token-literal';
  if (properties.has(value)) return 'token-property';
  if (instructions.has(value)) return 'token-instruction';
  if (commands.has(value)) return 'token-command';
  if (/^[A-Z]/.test(value)) return 'token-class';
  return '';
}
export function tokenizeCode(code: string): CodeToken[] {
  const result: CodeToken[] = [];
  let cursor = 0;
  for (const match of code.matchAll(tokenPattern)) {
    const index = match.index;
    if (index > cursor) result.push({ text: code.slice(cursor, index), kind: '' });
    const text = match[0];
    result.push({ text, kind: tokenKind(text) });
    cursor = index + text.length;
  }
  if (cursor < code.length) result.push({ text: code.slice(cursor), kind: '' });
  return result;
}

@Component({
  selector: 'app-code-block',
  imports: [LucideCopy],
  template: `<div class="code-block">
    <div class="code-toolbar">
      <span
        >{{ language() }}
        @if (version()) {
          · {{ version() }}
        }
        @if (platform()) {
          · {{ platform() }}
        }</span
      ><button
        type="button"
        (click)="copy()"
        [attr.aria-label]="copied() ? 'Código copiado' : 'Copiar código'"
      >
        <svg lucideCopy size="14" aria-hidden="true"></svg> {{ copied() ? 'Copiado ✓' : 'Copiar' }}
      </button>
    </div>
    <pre><code>@for (token of highlighted(); track $index) {<span [class]="token.kind">{{ token.text }}</span>}</code></pre>
  </div>`,
})
export class CodeBlock {
  readonly code = input.required<string>();
  readonly language = input.required<string>();
  readonly version = input('');
  readonly platform = input('');
  readonly copied = signal(false);
  readonly highlighted = computed(() => tokenizeCode(this.code()));
  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.code());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.copied.set(false);
    }
  }
}
