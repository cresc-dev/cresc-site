import * as path from 'path';
import { execFileSync } from 'child_process';
import { defineConfig } from '@rspress/core';
import { pluginSass } from '@rsbuild/plugin-sass';
import rspressPluginMermaid from 'rspress-plugin-mermaid';

export default defineConfig({
  llms: true,
  outDir: 'out',
  root: path.join(__dirname, 'pages'),
  route: {
    cleanUrls: true,
  },
  title: 'Cresc',
  description: 'React Native OTA updates with delta patches, rollback safety, CI/CD publishing, and migration paths for CodePush and Expo Updates teams.',
  icon: '/images/logo.svg',
  logo: {
    light: '/images/logo.svg',
    dark: '/images/logo.svg',
  },
  logoText: 'Cresc',
  themeConfig: {
    socialLinks: [
      { icon: 'github', mode: 'link', content: 'https://github.com/reactnativecn/react-native-update' },
    ],
    darkMode: false,
    lastUpdated: true,
    llmsUI: {
      viewOptions: ['markdownLink', 'chatgpt', 'claude'],
      placement: 'outline',
    },
    nav: [
      { text: 'Home', link: '/', activeMatch: '^/$' },
      { text: 'CodePush & Expo Alternative', link: '/codepush-alternative' },
      { text: 'Documentation', link: '/docs/intro', activeMatch: '^/docs/' },
      { text: 'Pricing', link: '/pricing' },
      { text: 'FAQ', link: '/docs/faq' },
      { text: 'Login', link: 'https://admin.cresc.dev' },
      { text: 'Register', link: 'https://admin.cresc.dev/#/register' },
    ],
    sidebar: {
      '/docs/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/docs/intro' },
            { text: 'Set Up with AI', link: '/docs/skills' },
            { text: 'Installation', link: '/docs/getting-started' },
            { text: 'Integration', link: '/docs/integration' },
            { text: 'HarmonyOS', link: '/docs/harmony' },
            { text: 'Publishing', link: '/docs/publish' },
          ],
        },
        {
          text: 'Advanced Usage',
          items: [
            { text: 'API Reference', link: '/docs/api' },
            { text: 'Native Configuration and Updates', link: '/docs/native-api' },
            { text: 'API Key', link: '/docs/api-token' },
            { text: 'MCP Server', link: '/docs/mcp' },
            { text: 'CLI Tools', link: '/docs/cli' },
            { text: 'Analytics', link: '/docs/analytics' },
            { text: 'JS Error Monitoring', link: '/docs/errors' },
            { text: 'Brownfield Integration', link: '/docs/brownfield' },
            { text: 'Best Practices', link: '/docs/bestpractice' },
          ],
        },
        {
          text: 'Others',
          items: [
            { text: 'FAQ', link: '/docs/faq' },
            { text: 'Changelog', link: '/docs/changelog' },
          ],
        }
      ],
    },
  },
  builderConfig: {
    plugins: [pluginSass()],
    html: {
      tags: [
        {
          tag: 'link',
          attrs: {
            rel: 'manifest',
            href: '/manifest.webmanifest',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'apple-touch-icon',
            sizes: '512x512',
            href: '/images/logo-512.png',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            content: '#fdfdfc',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'apple-mobile-web-app-capable',
            content: 'yes',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'apple-mobile-web-app-title',
            content: 'Cresc',
          },
        },
        {
          tag: 'script',
          attrs: {
            src: '/register-pwa.js',
            defer: true,
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'keywords',
            content: 'react native ota update,codepush alternative,expo updates alternative,expo update pricing,react native hot update',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'robots',
            content: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:site_name',
            content: 'Cresc',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:card',
            content: 'summary_large_image',
          },
        },
      ],
    },
  },
  plugins: [
    rspressPluginMermaid(),
    {
      // lastUpdatedTime is a locale string for display; structured data
      // needs ISO 8601, so record the page's first and last commit dates.
      name: 'cresc-last-modified',
      extendPageData(pageData) {
        try {
          const last = execFileSync('git', ['log', '-1', '--format=%cI', '--', pageData._filepath], {
            encoding: 'utf8',
          }).trim();
          if (last) pageData.lastModified = last;
          const first = execFileSync(
            'git',
            ['log', '--diff-filter=A', '--follow', '--format=%cI', '-1', '--', pageData._filepath],
            { encoding: 'utf8' },
          ).trim();
          if (first) pageData.firstPublished = first;
          else if (last) pageData.firstPublished = last;
        } catch {}
      },
    },
  ],
});
