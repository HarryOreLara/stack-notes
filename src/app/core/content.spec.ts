import { Manifest, parseManifest, parseTopic } from './content.model';
import { filterTopics, topicUrl } from './search';

const data: Manifest = {
  areas: [{ id:'frontend', slug:'frontend', title:'Frontend', description:'Web' }],
  technologies: [{ id:'angular', areaId:'frontend', slug:'angular', title:'Angular', description:'Framework' }],
  modules: [{ id:'components', technologyId:'angular', slug:'components', title:'Componentes' }],
  topics: [{ id:'signals', slug:'signals', technologyId:'angular', moduleId:'components', title:'Estado con signals', summary:'Estado reactivo', difficulty:'Inicial', tags:['reactividad'], versions:['Angular 20'], sectionTypes:['code'], searchText:'signal update contador', file:'areas/frontend/angular/components/signals.json' }]
};
describe('contenido estático', () => {
  it('valida referencias del índice y rechaza JSON inválido', () => {
    expect(parseManifest(data).topics.length).toBe(1);
    expect(() => parseManifest({ ...data, modules: [] })).toThrowError(/Tema inválido/);
    expect(() => parseManifest({ ...data, topics: [{ ...data.topics[0], file:'../secreto.json' }] })).toThrowError();
  });
  it('valida las secciones y referencias de un tema', () => {
    const topic = { ...data.topics[0], relatedTopicIds: [], references:[{ label:'Angular', url:'https://angular.dev' }], sections:[{ id:'uso', title:'Uso', type:'code', code:'signal(0)', language:'typescript' }] };
    expect(parseTopic(topic, data.topics[0], data).sections.length).toBe(1);
    expect(() => parseTopic({ ...topic, relatedTopicIds:['desconocido'] }, data.topics[0], data)).toThrowError();
  });
  it('busca comandos y combina filtros', () => {
    const filters = { q:'CONTADOR', area:'frontend', technology:'angular', module:'components', difficulty:'Inicial', version:'Angular 20', type:'code' };
    expect(filterTopics(data, filters).length).toBe(1);
    expect(filterTopics(data, { ...filters, difficulty:'Avanzado' })).toEqual([]);
  });
  it('construye una ruta compartible', () => expect(topicUrl(data, data.topics[0])).toBe('/biblioteca/angular/components/signals'));
});
