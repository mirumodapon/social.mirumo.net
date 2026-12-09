import { getCollection } from 'astro:content';

// getCollection() warns on every call while the collection is empty,
// so skip it until at least one comment file exists.
const commentFiles = import.meta.glob('/src/content/comments/**/*.md');

export async function getComments() {
  if (Object.keys(commentFiles).length === 0) return [];
  return getCollection('comments');
}
