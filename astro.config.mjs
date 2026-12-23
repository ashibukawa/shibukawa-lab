import { defineConfig } from 'astro/config';

// GitHub Pages project repositories use /<repository>/ as their base URL.
// The workflow supplies GITHUB_REPOSITORY automatically. For custom domains,
// set PUBLIC_SITE_URL and PUBLIC_SITE_BASE=/ in GitHub Actions settings.
const [owner, repo] = (process.env.GITHUB_REPOSITORY || '').split('/');
const isRootRepo = repo && repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;
const autoBase = repo && !isRootRepo ? `/${repo}` : '/';
const base = process.env.PUBLIC_SITE_BASE || autoBase;
const site = process.env.PUBLIC_SITE_URL || (owner ? `https://${owner}.github.io` : 'http://localhost:4321');

export default defineConfig({
  output: 'static',
  site,
  base,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ja'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
