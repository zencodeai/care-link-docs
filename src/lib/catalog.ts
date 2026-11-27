import catalog from '../data/catalog.json';
export const { baseline, sources, roles, features, workflows, components, scenarios } = catalog;
export const siteLink = (route: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + route.replace(/^\//, '');
export const labels = (ids: string[]) => ids.map(id => roles.find(r => r.id === id)?.title ?? id).join(', ');
