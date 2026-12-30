export const brand = {
  name: 'KinuKey',
  footer: 'by',
  logo: '/logo.svg',
};

export const banner: { tag: string; text: string } | undefined = {
  tag: 'In development',
  text: 'Not reviewed yet. Use made-up data only.',
};

export const nav = [
  { title: 'Start', items: [
    { title: 'Getting started', href: '/docs/' },
    { title: 'How it works', href: '/docs/how-it-works/' },
  ] },
  { title: 'Guides', items: [
    { title: 'Sign people in', href: '/docs/sign-in/' },
    { title: 'Unlocking and local data', href: '/docs/unlocking/' },
    { title: 'Identity histories', href: '/docs/histories/' },
  ] },
  { title: 'Security', items: [
    { title: 'Security model', href: '/docs/security/' },
    { title: 'Keys and algorithms', href: '/docs/keys/' },
  ] },
  { title: 'Reference', items: [
    { title: 'Packages', href: '/docs/packages/' },
  ] },
];
