import { defineConfig, passthroughImageService } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import { readFileSync } from 'node:fs';
const technicalNavigation=JSON.parse(readFileSync(new URL('./src/data/technical/navigation.json',import.meta.url),'utf8'));

export default defineConfig({
  site: 'https://zencodeai.github.io',
  base: '/care-link-docs',
  trailingSlash: 'always',
  image: { service: passthroughImageService() },
  integrations: [starlight({
    title: 'CARE-Link Documentation',
    description: 'Explore the CARE-Link system model and synthetic demonstrator.',
    logo: { src: './src/assets/mark.svg' },
    customCss: ['./src/styles/theme.css'],
    social: [{ icon: 'github', label: 'Documentation repository', href: 'https://github.com/zencodeai/care-link-docs' }],
    sidebar: technicalNavigation,
  }), react()],
});
