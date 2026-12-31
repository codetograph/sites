export const brand = {
  name: 'KinuKey',
  footer: 'by',
  logo: '/logo.svg',
};

export const banner = {
  tag: 'In development',
  guide: 'You can’t install KinuKey yet, and nobody outside has reviewed it.',
  developers: 'Nobody outside has reviewed KinuKey yet. Use made-up data only.',
};

/** For anyone. One picture and one idea on each page, in this order. No code. */
export const guide = [
  { title: 'Your identity', text: 'What it is, and where it lives', href: '/docs/your-identity/' },
  { title: 'Signing in', text: 'Scan, say yes, type a number', href: '/docs/signing-in/' },
  { title: 'What a site sees', text: 'Your identity address, not your name', href: '/docs/what-a-site-sees/' },
  { title: 'Showing one detail', text: '“Over 18”, without your birthday', href: '/docs/one-detail/' },
  { title: 'Losing your phone', text: 'Get the same identity back', href: '/docs/losing-your-phone/' },
  { title: 'People you trust', text: 'Two of three can bring you back', href: '/docs/people-you-trust/' },
];

/** For people who build with KinuKey. */
export const nav = [
  { title: 'Start', items: [
    { title: 'Sign people in', href: '/docs/developers/' },
    { title: 'How it works in detail', href: '/docs/developers/how-it-works/' },
  ] },
  { title: 'Guides', items: [
    { title: 'Ask for a detail', href: '/docs/developers/ask-for-a-detail/' },
    { title: 'Unlocking and local data', href: '/docs/developers/unlocking/' },
    { title: 'Identity histories', href: '/docs/developers/histories/' },
  ] },
  { title: 'Security', items: [
    { title: 'Security model', href: '/docs/developers/security/' },
    { title: 'Keys and algorithms', href: '/docs/developers/keys/' },
  ] },
  { title: 'Reference', items: [
    { title: 'Packages', href: '/docs/developers/packages/' },
  ] },
];
