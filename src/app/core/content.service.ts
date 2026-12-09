import { Injectable, signal } from '@angular/core';
import { Manifest, parseManifest, parseTopic, Topic } from './content.model';

@Injectable({ providedIn: 'root' })
export class ContentService {
  readonly manifest = signal<Manifest | null>(null);
  readonly error = signal('');
  private pending?: Promise<Manifest>;
  private readonly topicCache = new Map<string, Topic>();

  loadManifest(): Promise<Manifest> {
    if (this.manifest()) return Promise.resolve(this.manifest()!);
    this.pending ??= fetch('/content/manifest.json').then(async response => {
      if (!response.ok) throw new Error(`No se pudo cargar el índice (${response.status}).`);
      const manifest = parseManifest(await response.json());
      this.manifest.set(manifest);
      this.error.set('');
      return manifest;
    }).catch((error: unknown) => {
      this.pending = undefined;
      this.error.set(error instanceof Error ? error.message : 'Error desconocido al cargar el contenido.');
      throw error;
    });
    return this.pending;
  }

  async loadTopic(id: string): Promise<Topic> {
    const cached = this.topicCache.get(id);
    if (cached) return cached;
    const manifest = await this.loadManifest();
    const index = manifest.topics.find(item => item.id === id);
    if (!index) throw new Error('Tema no encontrado.');
    const response = await fetch(`/content/${index.file}`);
    if (!response.ok) throw new Error(`No se pudo cargar el tema (${response.status}).`);
    const topic = parseTopic(await response.json(), index, manifest);
    this.topicCache.set(id, topic);
    return topic;
  }
}
