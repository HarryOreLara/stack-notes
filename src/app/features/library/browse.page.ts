import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService } from '../../core/content.service';
import { Area, Manifest, Module, Technology } from '../../core/content.model';
import { topicUrl } from '../../core/search';

@Component({
  selector: 'app-browse-page',
  imports: [RouterLink],
  template: `
    <div class="page browse-page">
      @if (content.manifest(); as data) {
        @if (invalidPath()) {
          <div class="empty-state">
            <h1>Sección no encontrada</h1>
            <p>Revisa la dirección o vuelve a las áreas.</p>
            <a routerLink="/">Ir al inicio</a>
          </div>
        } @else if (area(); as currentArea) {
          <nav class="breadcrumbs" aria-label="Ruta">
            <a routerLink="/">Inicio</a> /
            <a [routerLink]="['/areas', currentArea.slug]">{{ currentArea.title }}</a>
            @if (technology(); as currentTechnology) {
              /
              <a [routerLink]="['/areas', currentArea.slug, currentTechnology.slug]">{{
                currentTechnology.title
              }}</a>
            }
            @if (module(); as currentModule) {
              / {{ currentModule.title }}
            }
          </nav>
          <header class="browse-heading">
            <p class="kicker">
              {{ module() ? 'TEMAS' : technology() ? 'MÓDULOS' : 'TECNOLOGÍAS' }}
            </p>
            <h1>{{ module()?.title ?? technology()?.title ?? currentArea.title }}</h1>
            <p>{{ technology()?.description ?? currentArea.description }}</p>
          </header>

          @if (!technology()) {
            <div class="browse-intro">
              <h2>Tecnologías de {{ currentArea.title }}</h2>
              <p>Elige una tecnología para explorar sus módulos.</p>
            </div>
            <div class="area-grid browse-grid">
              @for (item of technologies(); track item.id) {
                <a class="area-card" [routerLink]="['/areas', currentArea.slug, item.slug]">
                  <span class="area-icon">{{ item.title.slice(0, 1) }}</span>
                  <h3>{{ item.title }}</h3>
                  <p>{{ item.description }}</p>
                  <span class="area-bottom"
                    >{{
                      topicCount(data, item.id)
                        ? topicCount(data, item.id) + ' temas'
                        : 'Contenido pendiente'
                    }}
                    <b>↗</b></span
                  >
                </a>
              } @empty {
                <div class="empty-state">
                  <h2>Aún no hay tecnologías</h2>
                  <p>Esta área está preparada para incorporar contenido.</p>
                </div>
              }
            </div>
          } @else if (!module()) {
            <div class="browse-intro">
              <h2>Módulos de {{ technology()!.title }}</h2>
              <p>Abre un módulo para ver sus temas en orden.</p>
            </div>
            <div class="area-grid browse-grid">
              @for (item of modules(); track item.id) {
                <a
                  class="area-card"
                  [routerLink]="['/areas', currentArea.slug, technology()!.slug, item.slug]"
                >
                  <span class="area-icon">{{ $index + 1 }}</span>
                  <h3>{{ item.title }}</h3>
                  <p>
                    {{
                      topicCountByModule(data, item.id)
                        ? 'Conceptos y ejemplos de ' + item.title.toLowerCase()
                        : 'Contenido pendiente de publicar'
                    }}
                  </p>
                  <span class="area-bottom"
                    >{{
                      topicCountByModule(data, item.id)
                        ? topicCountByModule(data, item.id) + ' temas'
                        : 'Pendiente'
                    }}
                    <b>↗</b></span
                  >
                </a>
              } @empty {
                <div class="empty-state">
                  <h2>Aún no hay módulos</h2>
                  <p>Esta tecnología está preparada para incorporar contenido.</p>
                </div>
              }
            </div>
          } @else {
            <div class="browse-intro">
              <h2>Temas de {{ module()!.title }}</h2>
              <p>Selecciona un tema para abrir su explicación y ejemplos.</p>
            </div>
            <div class="browse-topics">
              @for (item of topics(); track item.id) {
                <a class="result-card" [routerLink]="url(data, item)">
                  <div class="result-top">
                    <small>{{ technology()!.title }} · {{ module()!.title }}</small
                    ><span>{{ item.difficulty }}</span>
                  </div>
                  <h2>{{ item.title }}</h2>
                  <p>{{ item.summary }}</p>
                  <div class="tags">
                    @for (tag of item.tags; track tag) {
                      <span>{{ tag }}</span>
                    }
                  </div>
                  <b aria-hidden="true">↗</b>
                </a>
              } @empty {
                <div class="empty-state">
                  <h2>Contenido pendiente</h2>
                  <p>Este módulo aún no tiene temas publicados.</p>
                  <a [routerLink]="['/areas', currentArea.slug, technology()!.slug]"
                    >Volver a módulos</a
                  >
                </div>
              }
            </div>
          }
        } @else {
          <div class="empty-state">
            <h1>Sección no encontrada</h1>
            <p>Revisa la dirección o vuelve a las áreas.</p>
            <a routerLink="/">Ir al inicio</a>
          </div>
        }
      } @else if (content.error()) {
        <p class="message error">
          {{ content.error() }} <button type="button" (click)="retry()">Reintentar</button>
        </p>
      } @else {
        <p class="message">Cargando contenido…</p>
      }
    </div>
  `,
})
export class BrowsePage {
  readonly content = inject(ContentService);
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  readonly url = topicUrl;

  private readonly requestedTechnology = computed(() =>
    this.content
      .manifest()
      ?.technologies.find((item) => item.slug === this.params().get('technology')),
  );
  readonly area = computed<Area | undefined>(() =>
    this.content
      .manifest()
      ?.areas.find((item) =>
        this.params().get('area')
          ? item.slug === this.params().get('area')
          : item.id === this.requestedTechnology()?.areaId,
      ),
  );
  readonly technology = computed<Technology | undefined>(() => {
    const item = this.requestedTechnology();
    return item?.areaId === this.area()?.id ? item : undefined;
  });
  readonly module = computed<Module | undefined>(() =>
    this.content
      .manifest()
      ?.modules.find(
        (item) =>
          item.slug === this.params().get('module') && item.technologyId === this.technology()?.id,
      ),
  );
  readonly invalidPath = computed(
    () =>
      (this.params().has('technology') && !this.technology()) ||
      (this.params().has('module') && !this.module()),
  );
  readonly technologies = computed(
    () =>
      this.content.manifest()?.technologies.filter((item) => item.areaId === this.area()?.id) ?? [],
  );
  readonly modules = computed(
    () =>
      this.content
        .manifest()
        ?.modules.filter((item) => item.technologyId === this.technology()?.id) ?? [],
  );
  readonly topics = computed(
    () =>
      this.content.manifest()?.topics.filter((item) => item.moduleId === this.module()?.id) ?? [],
  );

  topicCount(data: Manifest, technologyId: string): number {
    return data.topics.filter((item) => item.technologyId === technologyId).length;
  }
  topicCountByModule(data: Manifest, moduleId: string): number {
    return data.topics.filter((item) => item.moduleId === moduleId).length;
  }
  retry(): void {
    void this.content.loadManifest().catch(() => {});
  }
}
