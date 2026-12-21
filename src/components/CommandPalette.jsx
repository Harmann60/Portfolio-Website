import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { sections, email, github } from '../data/portfolio';
import { CopyEmail } from './ContactSection';

export default function CommandPalette({ menu, paused, onPause }) {
  const [query, setQuery] = useState('');
  const close = () => menu.current.close();
  const matches = [...sections, { id: 'github', label: 'GitHub' }].filter(({ label }) =>
    label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <dialog data-lenis-prevent className="palette" ref={menu} aria-label="Navigation"
      onClose={() => setQuery('')} onClick={e => { if (e.target === menu.current) close(); }}>
      <div>
        <button className="round close" onClick={close} aria-label="Close menu"><X /></button>
        <p className="label">Navigation</p>
        <input type="search" placeholder="Find a link" aria-label="Find a link" value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') menu.current.querySelector('nav a')?.click();
          }} />
        <nav aria-label="Quick links">
          {matches.map(({ id, label }) => (
            <a key={id} onClick={close} href={id === 'github' ? github : '#' + id}>{label} <ArrowUpRight /></a>
          ))}
          {!matches.length && <p>No matching links</p>}
        </nav>
        <div className="email"><a href={'mailto:' + email}>{email}</a><CopyEmail /></div>
        <button className="pause" onClick={onPause}>{paused ? 'Resume snowfall' : 'Pause snowfall'}</button>
      </div>
    </dialog>
  );
}
