export const pkg = '@codetograph/pirilock';

export const brand = {
  name: 'PiriLock',
  footer: 'by',
  logo: '/logo.svg',
};

export const banner: { tag: string; text: string } | undefined = {
  tag: 'Early preview',
  text: "Experimental and not reviewed yet. Don't protect real data with it before 1.0.",
};

export const nav = [
  { title: 'Start', items: [
    { title: 'Getting started', href: '/docs/' },
    { title: 'How it works', href: '/docs/how-it-works/' },
  ] },
  { title: 'Guides', items: [
    { title: 'Recovery', href: '/docs/recovery/' },
    { title: 'Pairing devices', href: '/docs/pairing/' },
    { title: 'React hooks', href: '/docs/react/' },
  ] },
  { title: 'Security', items: [
    { title: 'Security model', href: '/docs/security/' },
    { title: 'Protocol spec', href: '/docs/spec/' },
    { title: 'Test vectors', href: '/docs/test-vectors/' },
  ] },
  { title: 'Reference', items: [
    { title: 'Client API', href: '/docs/api/' },
    { title: 'Key directory API', href: '/docs/directory-api/' },
  ] },
];
