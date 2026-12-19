import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

// Every HTML page is an entry so Vite builds a true multi-page site.
const pages = [
  'index', 'login', 'register', 'opportunities', 'opportunity',
  'student/dashboard', 'student/profile', 'student/applications', 'student/saved',
  'company/dashboard', 'company/post', 'company/applicants', 'company/profile',
  'admin/dashboard', 'admin/companies', 'admin/postings', 'admin/reports', 'admin/users',
];

export default defineConfig({
  server: { port: 5173 },
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p.replace('/', '-'), resolve(root, `${p}.html`)])),
    },
  },
});
