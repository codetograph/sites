export const pkg = '@codetograph/ledgerline';

export const brand = {
  name: 'Ledgerline',
  footer: 'is an engine by',
  mark: '<svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true" fill="none" stroke-width="2" stroke-linecap="round"><path d="M5 8h18" stroke="#F5B544"></path><path d="M5 14h18" stroke="#F5B544" stroke-opacity="0.65"></path><path d="M5 20h11" stroke="#F5B544" stroke-opacity="0.35"></path><circle cx="21" cy="20" r="2.4" fill="#5CE1E6" stroke="none"></circle></svg>',
};

export const banner: { tag: string; text: string } | undefined = undefined;

export const nav = [
  { title: 'Start', items: [
    { title: 'Getting started', href: '/docs/' },
    { title: 'Core concepts', href: '/docs/concepts/' },
  ] },
  { title: 'Guides', items: [
    { title: 'Places and moving boxes', href: '/docs/places/' },
    { title: 'Custom fields', href: '/docs/custom-fields/' },
    { title: 'Search', href: '/docs/search/' },
    { title: 'Box scan', href: '/docs/box-scan/' },
  ] },
  { title: 'Reference', items: [
    { title: 'API', href: '/docs/api/' },
  ] },
];
