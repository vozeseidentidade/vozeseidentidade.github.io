// @ts-check
import { defineConfig } from 'astro/config';
const [owner, repo] = (process.env.GITHUB_REPOSITORY || '').split('/');
const pages = process.env.GITHUB_ACTIONS === 'true' && owner && repo;
const base = pages && repo.toLowerCase() !== `${owner.toLowerCase()}.github.io` ? `/${repo}` : '/';
export default defineConfig({
  ...(pages ? { site: `https://${owner.toLowerCase()}.github.io`, base } : {}),
});
