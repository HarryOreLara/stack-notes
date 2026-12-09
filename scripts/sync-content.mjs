import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../public/content/', import.meta.url);
const manifestUrl = new URL('manifest.json', root);
const manifest = JSON.parse(readFileSync(manifestUrl, 'utf8'));
for (const index of manifest.topics) {
  if (!/^areas\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+\.json$/.test(index.file)) throw new Error(`Ruta no válida: ${index.file}`);
  const topic = JSON.parse(readFileSync(new URL(index.file, root), 'utf8'));
  index.sectionTypes = [...new Set(topic.sections.map(section => section.type))];
  index.searchText = topic.sections.flatMap(section => [section.title, section.text, section.code, section.explanation, section.requirements, section.platform]).filter(Boolean).join(' ');
}
writeFileSync(manifestUrl, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Índice actualizado para ${manifest.topics.length} temas.`);
