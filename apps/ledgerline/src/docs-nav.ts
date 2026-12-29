export const pkg = '@codetograph/ledgerline';

export const brand = {
  name: 'TupLedger',
  footer: 'is an engine by',
  logo: '/logo.svg',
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
