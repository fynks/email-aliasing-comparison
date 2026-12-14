import { defineConfig } from 'vitepress'

const site = 'https://email-aliasing-comparison.pages.dev'

export default defineConfig({
  lang: 'en-US',
  title: 'Email Aliasing Comparison',
  titleTemplate: ':title | Privacy Guide',
  description: 'Compare 13+ email alias services by features, pricing, privacy and security.',
  cleanUrls: true,
  lastUpdated: true,
  rewrites: {
    'README.md': 'index.md'
  },
  head: [
    ['link', { rel: 'preload', href: '/favicon.svg', as: 'image' }],
    ['link', { rel: 'preconnect', href: 'https://img.shields.io', crossorigin: '' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' }],
    ['link', { rel: 'shortcut icon', href: '/favicon.ico' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/manifest.json' }],
    ['link', { rel: 'canonical', href: site }],
    ['link', { rel: 'author', href: '/humans.txt' }],
    ['meta', { name: 'theme-color', content: '#620d1e' }],
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
    ['meta', { name: 'keywords', content: 'email aliasing, email aliases, email privacy, Addy.io, SimpleLogin, DuckDuckGo email, email forwarding, hide email address' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Email Aliasing Comparison' }],
    ['meta', { property: 'og:description', content: 'Compare 13+ email alias services by features, pricing, privacy and security.' }],
    ['meta', { property: 'og:url', content: site }],
    ['meta', { property: 'og:image', content: `${site}/og.png` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Email Aliasing Comparison' }],
    ['meta', { name: 'twitter:description', content: 'Compare 13+ email alias services by features, pricing, privacy and security.' }],
    ['meta', { name: 'twitter:image', content: `${site}/og.png` }],
    ['meta', { name: 'google-site-verification', content: 'yh6OZ9qZhOAVRs3tkFAwwBYIb3BKrveBy6C0QEVHpw0' }],
    ['script', { type: 'application/ld+json' }, JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Email Aliasing Comparison',
      description: 'Compare 13+ email alias services by features, pricing, privacy and security.',
      url: site,
      inLanguage: 'en-US'
    })],
    ['script', { type: 'application/ld+json' }, JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is email aliasing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Email aliasing gives you alternate addresses that forward to your real inbox, so you can use a different address for each service.'
          }
        },
        {
          '@type': 'Question',
          name: 'Which is the best email alias provider?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'DuckDuckGo Email is the quickest free start, Addy.io offers the best value, and SimpleLogin suits users who want Swiss jurisdiction and Proton backing.'
          }
        },
        {
          '@type': 'Question',
          name: 'Are email aliases secure?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Aliases hide your real address, reduce spam and limit exposure in data breaches. They do not encrypt message content.'
          }
        }
      ]
    })]
  ],
  themeConfig: {
    logo: {
      light: '/favicon.svg',
      dark: '/favicon.svg',
      alt: 'Email Aliasing Comparison logo'
    },
    siteTitle: 'Email Aliasing Comparison',
    search: {
      provider: 'local',
      options: {
        detailedView: true,
        miniSearch: {
          searchOptions: {
            fuzzy: 0.2,
            prefix: true,
            boost: { title: 4, text: 2, titles: 3, heading: 3 }
          }
        }
      }
    },
    nav: [
      {
        text: 'Getting Started',
        items: [
          { text: 'What is Email Aliasing?', link: '/#what-is-email-aliasing' },
          { text: 'Key Benefits', link: '/#key-benefits' },
          { text: 'How it Works', link: '/#how-email-aliasing-works' },
          { text: 'Provider Selector', link: '/#provider-selector' },
          { text: 'Top Recommendations', link: '/#top-recommendations' }
        ]
      },
      {
        text: 'Comparisons',
        items: [
          { text: 'Quick Reference Table', link: '/#quick-reference-table' },
          { text: 'Free Plans', link: '/#free-plans-detailed-comparison' },
          { text: 'Paid Plans', link: '/#paid-plans-detailed-comparison' },
          { text: 'Addy.io vs SimpleLogin', link: '/#addy-io-vs-simplelogin' },
          { text: 'Brave Email Aliases', link: '/#brave-email-aliases' }
        ]
      },
      {
        text: 'Privacy and Security',
        items: [
          { text: 'Data Collection', link: '/#data-collection-and-retention' },
          { text: 'Legal and Compliance', link: '/#legal-and-compliance' },
          { text: 'Cancellation Policies', link: '/#cancellation-and-downgrade-policies' }
        ]
      },
      {
        text: 'Resources',
        items: [
          { text: 'Community Submissions', link: '/community-submissions' },
          { text: 'Best Practices', link: '/#best-practices' },
          { text: 'Common Mistakes', link: '/#common-mistakes-to-avoid' },
          { text: 'FAQ', link: '/#frequently-asked-questions' },
          { text: 'Troubleshooting', link: '/#troubleshooting-guide' }
        ]
      }
    ],
    sidebar: {
      '/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'What is Email Aliasing?', link: '/#what-is-email-aliasing' },
            { text: 'Key Benefits', link: '/#key-benefits' },
            { text: 'How it Works', link: '/#how-email-aliasing-works' },
            { text: 'Types of Email Aliasing', link: '/#types-of-email-aliasing' },
            { text: 'Provider Selector', link: '/#provider-selector' },
            { text: 'Top Recommendations', link: '/#top-recommendations' }
          ]
        },
        {
          text: 'Provider Comparisons',
          items: [
            { text: 'Quick Reference Table', link: '/#quick-reference-table' },
            { text: 'Free Plans', link: '/#free-plans-detailed-comparison' },
            { text: 'Paid Plans', link: '/#paid-plans-detailed-comparison' },
            { text: 'Addy.io vs SimpleLogin', link: '/#addy-io-vs-simplelogin' },
            { text: 'Brave Email Aliases', link: '/#brave-email-aliases' }
          ]
        },
        {
          text: 'Privacy and Security',
          items: [
            { text: 'Data Collection and Retention', link: '/#data-collection-and-retention' },
            { text: 'Legal and Compliance', link: '/#legal-and-compliance' },
            { text: 'Cancellation and Downgrade Policies', link: '/#cancellation-and-downgrade-policies' }
          ]
        },
        {
          text: 'Best Practices',
          items: [
            { text: 'Alias Naming Conventions', link: '/#alias-naming-conventions' },
            { text: 'Organization Strategies', link: '/#organization-strategies' },
            { text: 'Common Mistakes to Avoid', link: '/#common-mistakes-to-avoid' }
          ]
        },
        {
          text: 'Reference',
          items: [
            { text: 'Feature Glossary', link: '/#feature-glossary' },
            { text: 'Troubleshooting', link: '/#troubleshooting-guide' },
            { text: 'FAQ', link: '/#frequently-asked-questions' },
            { text: 'Additional Resources', link: '/#additional-resources' },
            { text: 'Community Submissions', link: '/community-submissions' },
            { text: 'Contributing', link: '/#contributing' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/fynks/email-aliasing-comparison' }
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright 2024 to 2026 Email Aliasing Comparison'
    },
    editLink: {
      pattern: 'https://github.com/fynks/email-aliasing-comparison/edit/main/:path',
      text: 'Edit this page on GitHub'
    },
    lastUpdated: {
      text: 'Updated at'
    }
  }
})
