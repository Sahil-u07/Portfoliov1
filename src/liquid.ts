/**
 * Liquid buttons (.liquid): keeps the pointer position in --x/--y so the CSS ink grows from where the
 * pointer comes in, follows it and drains out where it leaves; a press also drops a ripple at --rx/--ry.
 * One set of document listeners covers every button, including ones React adds later.
 */
export function liquid() {
  const at = (e: PointerEvent) => {
    const el = (e.target as Element).closest?.<HTMLElement>('.liquid');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { el, x: `${e.clientX - r.left}px`, y: `${e.clientY - r.top}px` };
  };
  const follow = (e: PointerEvent) => {
    const p = at(e);
    if (p) { p.el.style.setProperty('--x', p.x); p.el.style.setProperty('--y', p.y); }
    return p;
  };

  for (const type of ['pointerover', 'pointermove', 'pointerout'] as const) addEventListener(type, follow, { passive: true });
  addEventListener('pointerdown', e => {
    const p = follow(e);
    if (!p) return;
    p.el.style.setProperty('--rx', p.x);
    p.el.style.setProperty('--ry', p.y);
    p.el.classList.remove('ripple');
    void p.el.offsetWidth; // restart the ripple on a quick second press
    p.el.classList.add('ripple');
  });
  addEventListener('animationend', e => e.animationName === 'ripple' && (e.target as Element).classList.remove('ripple'));
}
