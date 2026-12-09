import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService } from '../../core/content.service';
import { Manifest, Topic } from '../../core/content.model';
import { topicUrl } from '../../core/search';
import { CodeBlock } from '../../shared/code-block';

@Component({
  selector: 'app-topic-page',
  imports: [RouterLink, CodeBlock],
  template: ` <div class="page topic-page">
    @if (topic(); as item) {
      <nav class="breadcrumbs" aria-label="Ruta">
        <a routerLink="/">Inicio</a>
        @if (area(); as currentArea) {
          / <a [routerLink]="['/areas', currentArea.slug]">{{ currentArea.title }}</a>
          @if (technologyRecord(); as currentTechnology) {
            /
            <a [routerLink]="['/areas', currentArea.slug, currentTechnology.slug]">{{
              currentTechnology.title
            }}</a>
            @if (moduleRecord(); as currentModule) {
              /
              <a
                [routerLink]="[
                  '/areas',
                  currentArea.slug,
                  currentTechnology.slug,
                  currentModule.slug,
                ]"
                >{{ currentModule.title }}</a
              >
            }
          }
        }
        / {{ item.title }}
      </nav>
      <div class="topic-grid">
        <article>
          <p class="kicker">{{ technology() }} · {{ module() }}</p>
          <h1>{{ item.title }}</h1>
          <p class="lead">{{ item.summary }}</p>
          <div class="topic-meta">
            <span>{{ item.difficulty }}</span>
            @for (version of item.versions; track version) {
              <span>{{ version }}</span>
            }
          </div>
          <div class="tags">
            @for (tag of item.tags; track tag) {
              <span>{{ tag }}</span>
            }
          </div>
          @for (section of item.sections; track section.id) {
            <section class="topic-section" [id]="section.id">
              <h2>{{ section.title }}</h2>
              @if (section.text) {
                <p class="section-text">{{ section.text }}</p>
              }
              @if (section.code && section.language) {
                <app-code-block
                  [code]="section.code"
                  [language]="section.language"
                  [version]="section.version ?? ''"
                  [platform]="section.platform ?? ''"
                />
              }
              @if (section.requirements) {
                <p class="section-note"><strong>Requisitos:</strong> {{ section.requirements }}</p>
              }
              @if (section.explanation) {
                <p class="section-note">{{ section.explanation }}</p>
              }
            </section>
          }
          <section class="topic-section">
            <h2>Fuentes oficiales</h2>
            <ul>
              @for (ref of item.references; track ref.url) {
                <li>
                  <a [href]="ref.url" target="_blank" rel="noopener noreferrer"
                    >{{ ref.label }} ↗</a
                  >
                </li>
              }
            </ul>
          </section>
          @if (item.relatedTopicIds.length) {
            <section class="topic-section">
              <h2>Temas relacionados</h2>
              @for (id of item.relatedTopicIds; track id) {
                @if (related(id); as match) {
                  <a class="related-link" [routerLink]="url(data()!, match)">{{ match.title }} →</a>
                }
              }
            </section>
          }
        </article>
        <aside class="toc">
          <strong>EN ESTA PÁGINA</strong>
          @for (section of item.sections; track section.id) {
            <a [href]="'#' + section.id">{{ section.title }}</a>
          }
        </aside>
      </div>
    } @else if (error()) {
      <div class="empty-state">
        <h1>No se pudo abrir el tema</h1>
        <p>{{ error() }}</p>
        <a routerLink="/biblioteca">Volver a la biblioteca</a>
      </div>
    } @else {
      <p class="message">Cargando tema…</p>
    }
  </div>`,
})
export class TopicPage implements OnInit {
  readonly content = inject(ContentService);
  private readonly route = inject(ActivatedRoute);
  readonly topic = signal<Topic | null>(null);
  readonly data = signal<Manifest | null>(null);
  readonly error = signal('');
  readonly url = topicUrl;
  ngOnInit(): void {
    this.route.paramMap.subscribe(() => void this.load());
  }
  async load(): Promise<void> {
    this.topic.set(null);
    this.error.set('');
    try {
      const data = await this.content.loadManifest();
      this.data.set(data);
      const technology = data.technologies.find(
        (t) => t.slug === this.route.snapshot.paramMap.get('technology'),
      );
      const module = data.modules.find(
        (m) =>
          m.slug === this.route.snapshot.paramMap.get('module') &&
          m.technologyId === technology?.id,
      );
      const index = data.topics.find(
        (t) =>
          t.slug === this.route.snapshot.paramMap.get('topic') &&
          t.technologyId === technology?.id &&
          t.moduleId === module?.id,
      );
      if (!index) throw new Error('La ruta no corresponde a un tema publicado.');
      const topic = await this.content.loadTopic(index.id);
      this.topic.set(topic);
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'Error al abrir el tema.');
    }
  }
  technology(): string {
    return this.data()?.technologies.find((t) => t.id === this.topic()?.technologyId)?.title ?? '';
  }
  module(): string {
    return this.data()?.modules.find((m) => m.id === this.topic()?.moduleId)?.title ?? '';
  }
  technologyRecord() {
    return this.data()?.technologies.find((t) => t.id === this.topic()?.technologyId);
  }
  moduleRecord() {
    return this.data()?.modules.find((m) => m.id === this.topic()?.moduleId);
  }
  area() {
    return this.data()?.areas.find((a) => a.id === this.technologyRecord()?.areaId);
  }
  related(id: string) {
    return this.data()?.topics.find((t) => t.id === id);
  }
}
