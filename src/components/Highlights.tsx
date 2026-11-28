import type { CSSProperties } from 'react';
import { highlights, profile } from '../data';

// One accent per card, lit while the card is revealed
const accents = ['#fb4f43', '#ff7a45', '#f04f78', '#8b5cf6', '#3b82f6', '#14b8a6'];
import Section, { ViewAll } from './Section';

const Card = ({ h, i, copy }: { h: (typeof highlights)[number]; i: number; copy?: boolean }) => (
  <li className="hl ring" aria-hidden={copy || undefined} tabIndex={copy ? -1 : 0} style={{ '--accent': accents[i % accents.length] } as CSSProperties}>
    <div className="hl-card">
      <div className="hl-art"><b>{h.value}</b></div>
      <div className="hl-text"><span className="pill">{h.label}</span><p>{h.caption}</p></div>
    </div>
  </li>
);

/** A slow marquee; hovering (or focusing) a card pauses it and reveals that card in its accent colour.
 *  The list is drawn twice so the loop has no seam, and the copy is hidden from screen readers. */
export default function Highlights() {
  return (
    <Section id="highlights" title="Highlights">
      <div className="marquee">
        <ul className="track">
          {highlights.map((h, i) => <Card key={h.label} h={h} i={i} />)}
          {highlights.map((h, i) => <Card key={`${h.label}-copy`} h={h} i={i} copy />)}
        </ul>
      </div>
      <ViewAll href={profile.linkedin} />
    </Section>
  );
}
