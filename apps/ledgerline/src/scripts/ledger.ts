// Live ledger card: every few seconds a new movement row slides in at the
// top and the oldest drops off. Holds still under Reduce Motion, and pauses
// when the card is off screen or the tab is hidden.

export type Row = { verb: string; what: string; where: string; qty: string };

export const POOL: Row[] = [
  { verb: 'added', what: 'Cordless drill', where: 'Garage › Shelf 2', qty: '+1' },
  { verb: 'moved', what: 'Box A', where: 'Garage › Shelf 2 → Attic', qty: 'box' },
  { verb: 'used', what: 'Wood screws', where: 'Attic › Box A', qty: '−12' },
  { verb: 'added', what: 'Paint brushes', where: 'Attic › Box A · from scan', qty: '+4' },
  { verb: 'adjusted', what: 'Wood screws', where: 'Attic › Box A', qty: '=48' },
  { verb: 'moved', what: 'Cordless drill', where: 'Shelf 2 → Workbench', qty: '1' },
  { verb: 'removed', what: 'Old router', where: 'Garage · given away', qty: '−1' },
];

export function startLedger(list: HTMLElement, visibleRows = 5) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let next = visibleRows % POOL.length;
  let timer = 0;
  let onScreen = true;

  const makeRow = (r: Row) => {
    const li = document.createElement('li');
    li.className = 'row row-new';
    const verb = document.createElement('span');
    verb.className = `verb verb-${r.verb}`;
    verb.textContent = r.verb;
    const body = document.createElement('span');
    const what = document.createElement('span');
    what.className = 'what';
    what.textContent = r.what;
    const where = document.createElement('span');
    where.className = 'where';
    where.textContent = r.where;
    body.append(what, where);
    const qty = document.createElement('span');
    qty.className = 'qty';
    qty.textContent = r.qty;
    li.append(verb, body, qty);
    return li;
  };

  const tick = () => {
    const row = POOL[next];
    if (!row) return;
    next = (next + 1) % POOL.length;
    list.querySelector('.row-new')?.classList.remove('row-new');
    list.prepend(makeRow(row));
    while (list.children.length > visibleRows) list.lastElementChild?.remove();
  };

  const sync = () => {
    window.clearInterval(timer);
    timer = 0;
    if (!mq.matches && onScreen && !document.hidden) timer = window.setInterval(tick, 2600);
  };

  mq.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      onScreen = entries[0]?.isIntersecting ?? true;
      sync();
    }).observe(list);
  }
  sync();
}
