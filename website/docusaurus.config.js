import {themes as prismThemes} from 'prism-react-renderer';
import { createConfig, withStructuredData } from './.shared-config/index.js';
import { providerName, providerTitle } from './provider.js';

// withStructuredData: JSON-LD via @stackql/docusaurus-plugin-structured-data
// (the shared config README, "Structured data"). The landing page's front
// matter carries softwareApplication: true (headerContent1.txt).
const config = withStructuredData(createConfig({
  providerName,
  providerTitle,
  prismThemes,
  overrides: {
    future: {
      v4: true,
      faster: true,
    },
  },
}), { providerName, providerTitle });

// The repo name carries the (historical) 'gemeni' spelling - the shared
// config's providerRepo derivation
// (stackql-provider-<name>) doesn't apply.
config.projectName = 'stackql-provider-gemeni';
config.presets[0][1].docs.editUrl =
  'https://github.com/stackql-registry/stackql-provider-gemeni/edit/main/website/';

// The site is served from gemeni-provider.stackql.io: the GitHub Pages
// custom domain, its DNS record and the stackql.io catalog entry all use the
// repo's spelling. The shared config derives https://gemini-provider.stackql.io
// from providerName, a host with no DNS record, and every canonical URL,
// og:url, the sitemap, llms.txt and the structured data come from this
// value. Move it together with static/CNAME and static/robots.txt if the
// site moves host.
config.url = 'https://gemeni-provider.stackql.io';

// withStructuredData names the source repository after the provider
// (stackql-provider-<name>); this site is built from stackql-provider-gemeni.
config.themeConfig.structuredData.softwareSourceCode = {
  ...config.themeConfig.structuredData.softwareSourceCode,
  name: 'stackql-provider-gemeni',
  codeRepository: 'https://github.com/stackql-registry/stackql-provider-gemeni',
};

// Answer engine optimisation: llms.txt / llms-full.txt and Markdown
// companion files for the docs, via @stackql/docusaurus-plugin-aeo. The
// shared config does not wire it yet; the registration follows
// stackql-deploy-rs.
config.plugins = [
  ...(config.plugins || []),
  [
    '@stackql/docusaurus-plugin-aeo',
    {
      llmsTxt: {
        header: 'The StackQL gemini provider: SQL access to the Google Gemini API (generativelanguage.googleapis.com) - content generation, token counting and embeddings, models, files, cached contents, file search stores, batches and long-running operations.',
        instanceSections: {
          'docusaurus-plugin-content-docs@default': { title: 'Documentation', order: 1 },
        },
      },
    },
  ],
  // The stackql-deploy template menu on resource pages, beside the Ask AI
  // button at the right of the breadcrumb row (desktop only). It provides
  // the breadcrumb row and renders the AEO plugin's Ask AI button in it, so
  // it is listed after that plugin (the build fails otherwise).
  '@stackql/docusaurus-plugin-stackql-deploy-template',
];

// Use the locally vendored registry-branded logos (STACKQL>> | REGISTRY)
// instead of the shared config's hotlinked main-site wordmark -
// self-contained assets, no cross-origin fetch. global.css swaps in the
// -mobile variants below 996px.
const registryLogo = {
  alt: 'StackQL',
  href: '/',
  src: 'img/stackql-registry-logo.svg',
  srcDark: 'img/stackql-registry-logo-white.svg',
};
config.themeConfig.navbar.logo = { ...registryLogo };
config.themeConfig.footer.logo = { ...registryLogo };

// URL form. Keep the Docusaurus default (pages emitted as <route>/index.html)
// regardless of the shared config's trailingSlash setting, so GitHub Pages
// serves both /services/x/y and /services/x/y/. A trailingSlash: false site
// emits <route>.html instead, which returns 404 for the trailing-slash URL.
delete config.trailingSlash;

export default config;
