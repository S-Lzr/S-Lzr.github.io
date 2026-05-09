import { defineConfig } from 'astro/config';

const owner = process.env.GITHUB_REPOSITORY_OWNER;
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isUserPage = owner && repository === `${owner}.github.io`;

export default defineConfig({
  output: 'static',
  site: process.env.SITE ?? (owner ? `https://${owner}.github.io` : 'http://localhost:4321'),
  base: process.env.BASE_PATH ?? (repository && !isUserPage ? `/${repository}` : '/'),
});
