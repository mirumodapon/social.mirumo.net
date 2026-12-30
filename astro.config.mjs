// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://social.mirumo.net',
  // Astro 7 defaults to 'jsx', which drops whitespace between inline elements
  compressHTML: true,
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
