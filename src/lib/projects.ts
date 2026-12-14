import { getCollection, type CollectionEntry } from 'astro:content';
import type { LensId } from '../data/profile';

export type Project = CollectionEntry<'projects'>;

export async function allProjects(): Promise<Project[]> {
  const items = await getCollection('projects');
  return items.sort((a, b) => b.data.year - a.data.year || a.data.rank.govtech - b.data.rank.govtech);
}

export const byLens = (items: Project[], lens: LensId) =>
  [...items].sort((a, b) => a.data.rank[lens] - b.data.rank[lens]);

export const teamLabel: Record<string, string> = {
  nwt: 'New Wave Technologies team',
  makerere: 'Makerere University colleagues',
};

export const roleLabel: Record<string, string> = {
  lead: 'Lead',
  team: 'Built with team',
  maintenance: 'Maintain & evolve',
  qa: 'QA & testing',
};
