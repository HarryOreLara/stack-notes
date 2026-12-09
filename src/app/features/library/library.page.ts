import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ContentService } from '../../core/content.service';
import { Filters, filterTopics, topicUrl } from '../../core/search';
import { Manifest, TopicIndex } from '../../core/content.model';

@Component({
  selector: 'app-library-page',
  imports: [RouterLink],
  template: ` <div class="page">
    <nav class="breadcrumbs" aria-label="Ruta"><a routerLink="/">Inicio</a> / Biblioteca</nav>
    <div class="library-header">
      <div>
        <p class="kicker">BÚSQUEDA GLOBAL</p>
        <h1>Biblioteca</h1>
        <p>Busca en todas las áreas y combina filtros cuando necesites una referencia concreta.</p>
      </div>
      <span class="count-pill">{{ results().length }} temas</span>
    </div>
    <div class="library-layout">
      <section class="results-pane" aria-label="Resultados">
        <label class="search-field"
          ><span>⌕</span
          ><input
            type="search"
            placeholder="Buscar conceptos, comandos, etiquetas..."
            aria-label="Buscar temas"
            [value]="filters().q"
            (input)="setFilter('q', $event)"
        /></label>
        @if (content.manifest(); as data) {
          <div class="results-meta">
            {{ results().length }} resultados <span>Explorar contenido</span>
          </div>
          @for (topic of results(); track topic.id) {
            <a class="result-card" [routerLink]="url(data, topic)"
              ><div class="result-top">
                <small>{{ tech(data, topic) }} · {{ module(data, topic) }}</small
                ><span>{{ topic.difficulty }}</span>
              </div>
              <h2>{{ topic.title }}</h2>
              <p>{{ topic.summary }}</p>
              <div class="tags">
                @for (tag of topic.tags; track tag) {
                  <span>{{ tag }}</span>
                }
              </div>
              <b aria-hidden="true">↗</b></a
            >
          } @empty {
            <div class="empty-state">
              <h2>Sin resultados</h2>
              <p>Prueba otra búsqueda o ajusta los filtros.</p>
              <button type="button" (click)="clear()">Limpiar filtros</button>
            </div>
          }
        } @else if (content.error()) {
          <p class="message error">
            {{ content.error() }} <button type="button" (click)="retry()">Reintentar</button>
          </p>
        } @else {
          <p class="message">Cargando biblioteca…</p>
        }
      </section>
      <aside class="filter-pane" aria-label="Filtros">
        <details [open]="filterOpen()" (toggle)="onFilterToggle($event)">
          <summary>Filtros <span>⌄</span></summary>
          <div class="filter-body">
            <div class="filter-title">
              <strong>Refinar resultados</strong
              ><button type="button" (click)="clear()">Limpiar</button>
            </div>
            @if (content.manifest(); as data) {
              <label
                >Área<select [value]="filters().area" (change)="setFilter('area', $event)">
                  <option value="">Todas las áreas</option>
                  @for (item of data.areas; track item.id) {
                    <option [value]="item.id">{{ item.title }}</option>
                  }
                </select></label
              >
              <label
                >Tecnología<select
                  [value]="filters().technology"
                  (change)="setFilter('technology', $event)"
                >
                  <option value="">Todas</option>
                  @for (item of data.technologies; track item.id) {
                    <option [value]="item.id">{{ item.title }}</option>
                  }
                </select></label
              >
              <label
                >Módulo<select [value]="filters().module" (change)="setFilter('module', $event)">
                  <option value="">Todos</option>
                  @for (item of data.modules; track item.id) {
                    <option [value]="item.id">{{ item.title }}</option>
                  }
                </select></label
              >
              <label
                >Dificultad<select
                  [value]="filters().difficulty"
                  (change)="setFilter('difficulty', $event)"
                >
                  <option value="">Cualquier nivel</option>
                  <option>Inicial</option>
                  <option>Intermedio</option>
                  <option>Avanzado</option>
                </select></label
              >
              <label
                >Versión<select [value]="filters().version" (change)="setFilter('version', $event)">
                  <option value="">Todas</option>
                  @for (item of versions(data); track item) {
                    <option [value]="item">{{ item }}</option>
                  }
                </select></label
              >
              <label
                >Tipo de contenido<select
                  [value]="filters().type"
                  (change)="setFilter('type', $event)"
                >
                  <option value="">Todos</option>
                  <option value="code">Código</option>
                  <option value="command">Comandos</option>
                  <option value="steps">Pasos</option>
                  <option value="troubleshooting">Solución de problemas</option>
                </select></label
              >
            }
          </div>
        </details>
      </aside>
    </div>
  </div>`,
})
export class LibraryPage implements OnInit {
  readonly content = inject(ContentService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly filters = signal<Filters>({
    q: '',
    area: '',
    technology: '',
    module: '',
    difficulty: '',
    version: '',
    type: '',
  });
  readonly filterOpen = signal(typeof window === 'undefined' || window.innerWidth > 800);
  readonly results = computed(() =>
    this.content.manifest() ? filterTopics(this.content.manifest()!, this.filters()) : [],
  );
  readonly url = topicUrl;
  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) =>
      this.filters.set({
        q: params.get('q') ?? '',
        area: params.get('area') ?? '',
        technology: params.get('technology') ?? '',
        module: params.get('module') ?? '',
        difficulty: params.get('difficulty') ?? '',
        version: params.get('version') ?? '',
        type: params.get('type') ?? '',
      }),
    );
    void this.content.loadManifest().catch(() => {});
  }
  setFilter(key: keyof Filters, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    const active = { ...this.filters(), [key]: value };
    const queryParams = Object.fromEntries(Object.entries(active).filter(([, item]) => item));
    void this.router.navigate(['/biblioteca'], { queryParams, replaceUrl: key === 'q' });
  }
  clear(): void {
    void this.router.navigate(['/biblioteca']);
  }
  tech(data: Manifest, topic: TopicIndex): string {
    return data.technologies.find((t) => t.id === topic.technologyId)?.title ?? '';
  }
  module(data: Manifest, topic: TopicIndex): string {
    return data.modules.find((m) => m.id === topic.moduleId)?.title ?? '';
  }
  versions(data: Manifest): string[] {
    return [...new Set(data.topics.flatMap((t) => t.versions))].sort();
  }
  retry(): void {
    void this.content.loadManifest().catch(() => {});
  }
  onFilterToggle(event: Event): void {
    this.filterOpen.set((event.target as HTMLDetailsElement).open);
  }
}
