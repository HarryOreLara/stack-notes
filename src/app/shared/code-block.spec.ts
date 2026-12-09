import { tokenizeCode } from './code-block';

describe('resaltado seguro de código', () => {
  it('conserva el texto original y separa comentarios y palabras clave', () => {
    const source = 'const value = "<script>"; // comentario';
    const tokens = tokenizeCode(source);
    expect(tokens.map(token => token.text).join('')).toBe(source);
    expect(tokens.some(token => token.kind === 'token-keyword')).toBeTrue();
    expect(tokens.some(token => token.kind === 'token-string')).toBeTrue();
    expect(tokens.some(token => token.kind === 'token-comment')).toBeTrue();
  });
});
