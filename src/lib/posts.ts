import type { CollectionEntry } from 'astro:content';
import { withBase } from './site';

export type Post = CollectionEntry<'posts'>;

export const sectionOrder = [
  'Essays',
  'Short posts',
  'Projects',
  'Research notes',
  'Op-eds',
  'Interviews',
] as const;

export function isPublished(post: Post) {
  return !post.data.draft;
}

export function sortNewestFirst(posts: Post[]) {
  return [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function getPostHref(post: Post) {
  if (post.data.externalUrl) return post.data.externalUrl;
  return withBase(`/${post.data.type}/${post.id}/`);
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
