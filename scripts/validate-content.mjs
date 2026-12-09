import { readFileSync } from 'node:fs';

const root = new URL('../public/content/', import.meta.url);
const read = (file) => JSON.parse(readFileSync(new URL(file, root), 'utf8'));
const data = read('manifest.json');
const ids = (items, name) => {
  const values = items.map(item => item.id);
  if (new Set(values).size !== values.length) throw new Error(`IDs duplicados en ${name}`);
  const slugs = items.map(item => item.slug);
  if (new Set(slugs).size !== slugs.length) throw new Error(`Slugs duplicados en ${name}`);
};
for (const [name, items] of Object.entries({areas:data.areas, technologies:data.technologies, modules:data.modules, topics:data.topics})) ids(items, name);
const areaIds = new Set(data.areas.map(item => item.id));
const techIds = new Set(data.technologies.map(item => item.id));
const modules = new Map(data.modules.map(item => [item.id, item.technologyId]));
const areasById = new Map(data.areas.map(item => [item.id, item]));
const technologiesById = new Map(data.technologies.map(item => [item.id, item]));
const modulesById = new Map(data.modules.map(item => [item.id, item]));
const topicIds = new Set(data.topics.map(item => item.id));
for (const technology of data.technologies) if (!areaIds.has(technology.areaId)) throw new Error(`Área desconocida: ${technology.id}`);
for (const module of data.modules) if (!techIds.has(module.technologyId)) throw new Error(`Tecnología desconocida: ${module.id}`);
for (const index of data.topics) {
  if (!/^areas\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+\.json$/.test(index.file)) throw new Error(`Ruta no válida: ${index.file}`);
  if (!techIds.has(index.technologyId) || modules.get(index.moduleId) !== index.technologyId) throw new Error(`Jerarquía inválida: ${index.id}`);
  const technology = technologiesById.get(index.technologyId);
  const module = modulesById.get(index.moduleId);
  const area = areasById.get(technology.areaId);
  if (index.file !== `areas/${area.slug}/${technology.slug}/${module.slug}/${index.slug}.json`) throw new Error(`Archivo fuera de la jerarquía: ${index.id}`);
  const topic = read(index.file);
  for (const field of ['id','slug','technologyId','moduleId','title','summary','difficulty']) if (topic[field] !== index[field]) throw new Error(`Índice desactualizado: ${index.id}.${field}`);
  if (!Array.isArray(topic.sections) || !topic.sections.length) throw new Error(`Sin secciones: ${index.id}`);
  ids(topic.sections.map(item => ({...item, slug:item.id})), index.id);
  for (const section of topic.sections) {
    if (!section.title || !section.type) throw new Error(`Sección incompleta: ${index.id}`);
    if (['code','command'].includes(section.type) && (!section.code || !section.language)) throw new Error(`Código incompleto: ${index.id}`);
  }
  for (const id of topic.relatedTopicIds) if (!topicIds.has(id)) throw new Error(`Tema relacionado desconocido: ${id}`);
  for (const reference of topic.references) if (!/^https:\/\//.test(reference.url)) throw new Error(`URL no segura: ${index.id}`);
  const sectionTypes = [...new Set(topic.sections.map(section => section.type))];
  const searchText = topic.sections.flatMap(section => [section.title, section.text, section.code, section.explanation, section.requirements, section.platform]).filter(Boolean).join(' ');
  if (JSON.stringify(index.sectionTypes) !== JSON.stringify(sectionTypes) || index.searchText !== searchText) throw new Error(`Índice de búsqueda desactualizado: ${index.id}. Ejecuta npm run sync:content.`);
}
console.log(`Contenido válido: ${data.areas.length} áreas, ${data.technologies.length} tecnologías y ${data.topics.length} temas.`);
