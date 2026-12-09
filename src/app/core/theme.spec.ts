import { ThemeService } from './theme.service';
describe('ThemeService', () => {
  it('aplica y guarda el tema', () => {
    const service = new ThemeService();
    service.set('dark-developer');
    expect(document.documentElement.dataset['theme']).toBe('dark-developer');
    expect(localStorage.getItem('stack-notes-theme')).toBe('dark-developer');
    service.set('liquid-glass');
  });
});
