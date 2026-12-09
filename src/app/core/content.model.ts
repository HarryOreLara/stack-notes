export type SectionType =
  | 'explanation'
  | 'useCases'
  | 'steps'
  | 'code'
  | 'command'
  | 'comparison'
  | 'warning'
  | 'troubleshooting'
  | 'references';
export type Difficulty = 'Inicial' | 'Intermedio' | 'Avanzado';

export interface Area {
  id: string;
  slug: string;
  title: string;
  description: string;
}
export interface Technology {
  id: string;
  areaId: string;
  slug: string;
  title: string;
  description: string;
}
export interface Module {
  id: string;
  technologyId: string;
  slug: string;
  title: string;
}
export interface TopicIndex {
  id: string;
  slug: string;
  technologyId: string;
  moduleId: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  tags: string[];
  versions: string[];
  sectionTypes: SectionType[];
  searchText: string;
  file: string;
}
export interface Reference {
  label: string;
  url: string;
}
export interface Section {
  id: string;
  title: string;
  type: SectionType;
  text?: string;
  code?: string;
  language?: string;
  version?: string;
  platform?: string;
  requirements?: string;
  explanation?: string;
}
export interface Topic extends Omit<TopicIndex, 'searchText' | 'file' | 'sectionTypes'> {
  sections: Section[];
  relatedTopicIds: string[];
  references: Reference[];
}
export interface Manifest {
  areas: Area[];
  technologies: Technology[];
  modules: Module[];
  topics: TopicIndex[];
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;
const stringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(isString);
const unique = (values: string[]): boolean => new Set(values).size === values.length;

export function parseManifest(value: unknown): Manifest {
  if (
    !isRecord(value) ||
    !Array.isArray(value['areas']) ||
    !Array.isArray(value['technologies']) ||
    !Array.isArray(value['modules']) ||
    !Array.isArray(value['topics'])
  )
    throw new Error('El manifiesto de contenido no tiene la estructura esperada.');
  const data = value as unknown as Manifest;
  for (const collection of [data.areas, data.technologies, data.modules, data.topics]) {
    if (
      !collection.every(
        (item) =>
          isRecord(item) &&
          isString(item['id']) &&
          isString(item['slug']) &&
          isString(item['title']),
      )
    )
      throw new Error('Hay entradas incompletas en el manifiesto.');
    if (!unique(collection.map((item) => item.id)) || !unique(collection.map((item) => item.slug)))
      throw new Error('Hay IDs o slugs duplicados.');
  }
  const areaIds = new Set(data.areas.map((item) => item.id));
  const technologyIds = new Set(data.technologies.map((item) => item.id));
  const moduleIds = new Set(data.modules.map((item) => item.id));
  for (const tech of data.technologies)
    if (!areaIds.has(tech.areaId)) throw new Error(`Área desconocida: ${tech.areaId}`);
  for (const module of data.modules)
    if (!technologyIds.has(module.technologyId))
      throw new Error(`Tecnología desconocida: ${module.technologyId}`);
  for (const topic of data.topics) {
    const technology = data.technologies.find((item) => item.id === topic.technologyId);
    const module = data.modules.find((item) => item.id === topic.moduleId);
    const area = data.areas.find((item) => item.id === technology?.areaId);
    const expectedFile = `areas/${area?.slug}/${technology?.slug}/${module?.slug}/${topic.slug}.json`;
    if (
      !technologyIds.has(topic.technologyId) ||
      !moduleIds.has(topic.moduleId) ||
      module?.technologyId !== topic.technologyId ||
      !isString(topic.summary) ||
      !stringArray(topic.tags) ||
      !stringArray(topic.versions) ||
      !stringArray(topic.sectionTypes) ||
      !isString(topic.searchText) ||
      !/^areas\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+\.json$/.test(topic.file) ||
      topic.file !== expectedFile
    )
      throw new Error(`Tema inválido: ${topic.id}`);
  }
  return data;
}

export function parseTopic(value: unknown, index: TopicIndex, manifest: Manifest): Topic {
  if (
    !isRecord(value) ||
    value['id'] !== index.id ||
    value['slug'] !== index.slug ||
    value['technologyId'] !== index.technologyId ||
    value['moduleId'] !== index.moduleId ||
    !isString(value['title']) ||
    !isString(value['summary']) ||
    !stringArray(value['tags']) ||
    !stringArray(value['versions']) ||
    !Array.isArray(value['sections']) ||
    !Array.isArray(value['relatedTopicIds']) ||
    !Array.isArray(value['references'])
  )
    throw new Error('El archivo del tema no coincide con el índice.');
  const topic = value as unknown as Topic;
  if (!topic.sections.length || !unique(topic.sections.map((section) => section.id)))
    throw new Error('El tema no tiene secciones válidas.');
  for (const section of topic.sections)
    if (
      !isString(section.id) ||
      !isString(section.title) ||
      ![
        'explanation',
        'useCases',
        'steps',
        'code',
        'command',
        'comparison',
        'warning',
        'troubleshooting',
        'references',
      ].includes(section.type) ||
      (['code', 'command'].includes(section.type) &&
        (!isString(section.code) || !isString(section.language)))
    )
      throw new Error('Sección inválida.');
  if (
    !topic.relatedTopicIds.every((id) => manifest.topics.some((item) => item.id === id)) ||
    !topic.references.every((ref) => isString(ref.label) && /^https:\/\//.test(ref.url))
  )
    throw new Error('Referencias inválidas.');
  return topic;
}
