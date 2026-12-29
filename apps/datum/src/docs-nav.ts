export const pkg = '@codetograph/rakasync';

export const brand = {
  name: 'RakaSync',
  footer: 'is an engine by',
  logo: '/logo.svg',
};

export const banner: { tag: string; text: string } | undefined = undefined;

export const nav = [
  { title: 'Start', items: [
    { title: 'Getting started', href: '/docs/' },
    { title: 'How it works', href: '/docs/how-it-works/' },
  ] },
  { title: 'Guides', items: [
    { title: 'Collections and merge kinds', href: '/docs/collections/' },
    { title: 'The sync loop', href: '/docs/sync-loop/' },
    { title: 'Running the server', href: '/docs/server/' },
  ] },
  { title: 'Reference', items: [
    { title: 'Client API', href: '/docs/api/' },
    { title: 'Server API', href: '/docs/server-api/' },
  ] },
];
