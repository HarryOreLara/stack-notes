import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../core/content.service';
import { topicUrl } from '../../core/search';
import { Manifest, Technology, TopicIndex } from '../../core/content.model';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  template: ` <div class="page">
    <p class="eyebrow">● &nbsp; TU ESPACIO DE REFERENCIA</p>
    <section class="hero">
      <div>
        <p class="kicker">APRENDE · CONSULTA · CONSTRUYE</p>
        <h1>Conocimiento técnico,<br /><em>siempre a mano.</em></h1>
        <p class="lead">
          Conceptos, comandos y ejemplos claros para resolver dudas sin perder el ritmo. Todo
          organizado para encontrarlo en segundos.
        </p>
        <a class="primary-button" routerLink="/biblioteca">Explorar biblioteca ↗</a>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="art-dots">● ● ●</div>
        <pre><span>// tu siguiente respuesta empieza aquí</span>
const conocimiento = {{ '{' }}
  organizado: true,
  accesible: true,
  siempreListo: true
{{ '}' }};</pre>
      </div>
    </section>
    <a class="search-cta" routerLink="/biblioteca"
      ><span>⌕ &nbsp; Buscar temas, comandos, tecnologías...</span><strong>Explorar ↗</strong></a
    >
    <div class="section-heading">
      <div>
        <p class="kicker">MAPA DE CONOCIMIENTO</p>
        <h2>Explora por área</h2>
      </div>
      <a routerLink="/biblioteca">Ver toda la biblioteca →</a>
    </div>
    @if (content.manifest(); as data) {
      <div class="area-grid">
        @for (area of data.areas; track area.id) {
          <a class="area-card" [routerLink]="['/areas', area.slug]"
            ><span class="area-icon">{{ icons[$index] }}</span>
            <h3>{{ area.title }}</h3>
            <p>{{ area.description }}</p>
            <span class="area-bottom">{{ countLabel(data, area.id) }} <b>↗</b></span></a
          >
        }
      </div>
      <div class="section-heading">
        <div>
          <p class="kicker">ACCESOS RÁPIDOS</p>
          <h2>Tecnologías con contenido</h2>
        </div>
      </div>
      <div class="technology-grid">
        @for (technology of publishedTechnologies(data); track technology.id) {
          <a [routerLink]="['/areas', areaSlug(data, technology.areaId), technology.slug]"
            ><strong>{{ technology.title }}</strong
            ><span>{{ technology.description }} ↗</span></a
          >
        }
      </div>
      <div class="section-heading">
        <div>
          <p class="kicker">PARA EMPEZAR</p>
          <h2>Temas destacados</h2>
        </div>
      </div>
      <div class="featured-grid">
        @for (topic of data.topics.slice(0, 4); track topic.id) {
          <a class="featured-card" [routerLink]="url(data, topic)"
            ><small>{{ tech(data, topic) }}</small>
            <h3>{{ topic.title }}</h3>
            <p>{{ topic.summary }}</p>
            <span>Leer tema →</span></a
          >
        }
      </div>
    } @else if (content.error()) {
      <p class="message error">
        {{ content.error() }} <button type="button" (click)="retry()">Reintentar</button>
      </p>
    } @else {
      <p class="message">Cargando biblioteca…</p>
    }
  </div>`,
})
export class HomePage {
  readonly content = inject(ContentService);
  readonly url = topicUrl;
  readonly icons = ['◇', '{ }', '▣', '☁', '⬡', '▤', '⚙'];
  count(data: Manifest, areaId: string): number {
    const ids = new Set(data.technologies.filter((t) => t.areaId === areaId).map((t) => t.id));
    return data.topics.filter((t) => ids.has(t.technologyId)).length;
  }
  countLabel(data: Manifest, areaId: string): string {
    const count = this.count(data, areaId);
    return count ? `${count} ${count === 1 ? 'tema' : 'temas'}` : 'Contenido pendiente';
  }
  tech(data: Manifest, topic: TopicIndex): string {
    return data.technologies.find((t) => t.id === topic.technologyId)?.title ?? '';
  }
  areaSlug(data: Manifest, areaId: string): string {
    return data.areas.find((area) => area.id === areaId)?.slug ?? '';
  }
  publishedTechnologies(data: Manifest): Technology[] {
    const ids = new Set(data.topics.map((topic) => topic.technologyId));
    return data.technologies.filter((item) => ids.has(item.id));
  }
  retry(): void {
    void this.content.loadManifest().catch(() => {});
  }
}
