import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
describe('App', () => {
  beforeEach(async () => { await TestBed.configureTestingModule({ imports:[App], providers:[provideRouter(routes)] }).compileComponents(); });
  it('muestra navegación y selector de temas', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('a[href="/biblioteca"]')).toBeTruthy();
    expect(element.querySelector('#theme')).toBeTruthy();
  });
  it('define rutas de inicio, búsqueda y detalle', () => {
    expect(routes.map(route => route.path)).toContain('biblioteca/:technology/:module/:topic');
    expect(routes.map(route => route.path)).toContain('areas/:area');
    expect(routes.map(route => route.path)).toContain('areas/:area/:technology');
    expect(routes.map(route => route.path)).toContain('areas/:area/:technology/:module');
    expect(routes.map(route => route.path)).toContain('biblioteca/:technology/:module');
    expect(routes.map(route => route.path)).toContain('biblioteca/:technology');
    expect(routes.find(route => route.path === 'biblioteca')?.loadComponent).toBeDefined();
  });
});
