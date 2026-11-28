import { useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { skills } from '../data';
import { techIcons } from '../techIcons';
import { prefersReducedMotion } from '../hooks';
import Section from './Section';
import Icon from './Icon';

type Group = keyof typeof skills;
const groups = Object.keys(skills) as Group[];

const TechIcon = ({ name }: { name: string }) =>
  techIcons[name] ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={techIcons[name]} /></svg> : null;

/**
 * Expandable bento: one tile per skill group; clicking a tile grows it into a panel with every skill.
 * The grow/shrink is a view transition between the tile and the panel (same view-transition-name).
 */
export default function Skills() {
  const [open, setOpen] = useState<Group | null>(null);
  const [last, setLast] = useState<Group | null>(null); // the tile the panel grows from and shrinks back to
  const dialog = useRef<HTMLDialogElement>(null);

  const morph = (update: () => void) => {
    if (!document.startViewTransition || prefersReducedMotion()) return update();
    document.startViewTransition(() => flushSync(update));
  };
  const show = (g: Group) => {
    flushSync(() => setLast(g)); // name the tile before the transition takes its "before" picture
    morph(() => setOpen(g));
  };
  const hide = () => morph(() => setOpen(null));

  // Layout effect so the dialog is open in the same frame the transition captures.
  useLayoutEffect(() => {
    const d = dialog.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const named = (g: Group) => (g === last && open !== g ? 'bento' : undefined);

  return (
    <Section id="skills" title="Skills & Technologies">
      <ul className="bento">
        {groups.map(g => (
          <li key={g}>
            <button type="button" className="bento-tile" onClick={() => show(g)} aria-haspopup="dialog" style={{ viewTransitionName: named(g) }}>
              <span className="bento-icons">{skills[g].filter(s => techIcons[s]).slice(0, 5).map(s => <TechIcon key={s} name={s} />)}</span>
              <h3 style={{ viewTransitionName: named(g) && 'bento-title' }}>{g}</h3>
              <p>{skills[g].join(' · ')}</p>
              <span className="bento-count">{skills[g].length}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="bento-panel" aria-labelledby="bento-title" style={{ viewTransitionName: open ? 'bento' : undefined }}
        onCancel={e => { e.preventDefault(); hide(); }} onClick={e => { if (e.target === dialog.current) hide(); }}>
        {open && <>
          <div className="bento-head">
            <h3 id="bento-title" style={{ viewTransitionName: 'bento-title' }}>{open}</h3>
            <button type="button" className="bento-close" onClick={hide} aria-label="Close"><Icon name="x" /></button>
          </div>
          <ul className="skills">
            {skills[open].map(s => <li key={s} className="liquid"><TechIcon name={s} />{s}</li>)}
          </ul>
        </>}
      </dialog>
    </Section>
  );
}
