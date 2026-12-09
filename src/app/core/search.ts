import { Manifest, TopicIndex } from './content.model';

export interface Filters {
  q: string;
  area: string;
  technology: string;
  module: string;
  difficulty: string;
  version: string;
  type: string;
}
export const emptyFilters: Filters = {
  q: '',
  area: '',
  technology: '',
  module: '',
  difficulty: '',
  version: '',
  type: '',
};
const normalize = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export function filterTopics(manifest: Manifest, filters: Filters): TopicIndex[] {
  const terms = normalize(filters.q).split(/\s+/).filter(Boolean);
  const areaTechs = new Set(
    manifest.technologies.filter((tech) => tech.areaId === filters.area).map((tech) => tech.id),
  );
  return manifest.topics.filter(
    (topic) =>
      (!filters.area || areaTechs.has(topic.technologyId)) &&
      (!filters.technology || topic.technologyId === filters.technology) &&
      (!filters.module || topic.moduleId === filters.module) &&
      (!filters.difficulty || topic.difficulty === filters.difficulty) &&
      (!filters.version || topic.versions.includes(filters.version)) &&
      (!filters.type ||
        topic.sectionTypes.includes(filters.type as TopicIndex['sectionTypes'][number])) &&
      terms.every((term) =>
        normalize([topic.title, topic.summary, ...topic.tags, topic.searchText].join(' ')).includes(
          term,
        ),
      ),
  );
}

export function topicUrl(manifest: Manifest, topic: TopicIndex): string {
  const technology = manifest.technologies.find((item) => item.id === topic.technologyId)!;
  const module = manifest.modules.find((item) => item.id === topic.moduleId)!;
  return `/biblioteca/${technology.slug}/${module.slug}/${topic.slug}`;
}
