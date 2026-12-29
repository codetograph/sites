export const pkg = '@codetograph/datum';

export const brand = {
  name: 'RakaSync',
  footer: 'is an engine by',
  mark: '<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="7" cy="14" r="4" fill="#00CDFF"></circle><circle cx="21" cy="14" r="4" fill="#998CFD"></circle><path d="M11 11c2-3 4-3 6 0M17 17c-2 3-4 3-6 0" stroke="#E9F1F4" stroke-width="1.6" stroke-linecap="round"></path></svg>',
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
