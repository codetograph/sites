export const pkg = '@codetograph/enclave';

export const brand = {
  name: 'PiriLock',
  footer: 'by',
  mark: '<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M14 3l9 4v6c0 6-4 10-9 12-5-2-9-6-9-12V7z" stroke="#998CFD" stroke-width="1.8" stroke-linejoin="round"></path><rect x="10" y="12" width="8" height="6" rx="1.5" fill="#D760FB"></rect><path d="M11.5 12v-1.5a2.5 2.5 0 015 0V12" stroke="#D760FB" stroke-width="1.6"></path></svg>',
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
