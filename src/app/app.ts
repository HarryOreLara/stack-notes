import { Component, HostListener, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ContentService } from './core/content.service';
import { Theme, ThemeService, themes } from './core/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `<a class="skip-link" href="#main">Saltar al contenido</a>
    <header class="topbar">
      <a class="brand" routerLink="/"
        ><span class="brand-mark">&#123; &#125;</span> stack<span>notes</span></a
      >
      <!-- <span class="tagline">Tu biblioteca de conocimiento técnico</span> -->
      <div class="top-actions">
        <a class="top-search" routerLink="/biblioteca">⌕ <span>Buscar en la biblioteca</span></a
        ><label for="theme" class="sr-only">Tema visual</label
        ><select id="theme" [value]="theme.current()" (change)="changeTheme($event)">
          @for (item of themes; track item.id) {
            <option [value]="item.id">{{ item.label }}</option>
          }</select
        ><button
          type="button"
          class="menu-button"
          (click)="menuOpen.set(!menuOpen())"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="sidebar"
        >
          ☰ Menú
        </button>
      </div>
    </header>
    <div class="layout">
      <aside
        id="sidebar"
        class="sidebar"
        [class.open]="menuOpen()"
        aria-label="Navegación principal"
      >
        <p class="nav-label">EXPLORAR</p>
        <a routerLink="/" (click)="menuOpen.set(false)">⌂ &nbsp; Inicio</a
        ><a routerLink="/biblioteca" (click)="menuOpen.set(false)">▦ &nbsp; Biblioteca</a>
        <p class="nav-label spaced">ÁREAS DE CONOCIMIENTO</p>
        @if (content.manifest(); as data) {
          @for (area of data.areas; track area.id) {
            <a
              routerLink="/biblioteca"
              [queryParams]="{ area: area.id }"
              (click)="menuOpen.set(false)"
              ><span class="nav-dot"></span>{{ area.title }}</a
            >
          }
        }
        <div class="sidebar-footer">● &nbsp; Biblioteca local · sin cuenta</div>
      </aside>
      <main id="main"><router-outlet /></main>
    </div>`,
})
export class App implements OnInit {
  readonly content = inject(ContentService);
  readonly theme = inject(ThemeService);
  readonly themes = themes;
  readonly menuOpen = signal(false);
  ngOnInit(): void {
    void this.content.loadManifest().catch(() => {});
  }
  changeTheme(event: Event): void {
    this.theme.set((event.target as HTMLSelectElement).value as Theme);
  }
  @HostListener('document:keydown.escape') closeMenu(): void {
    this.menuOpen.set(false);
  }
}
