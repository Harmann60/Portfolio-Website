import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { email, phone, profiles } from '../data/portfolio';

function CopyButton({ value, label }) {
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!status) return;
    const timeout = setTimeout(() => setStatus(''), 2800);
    return () => clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('Copied');
    } catch {
      setStatus('Select text to copy');
    }
  }
  return (
    <button className="copy" aria-label={'Copy ' + label} onClick={copy}>
      {status === 'Copied' ? <Check size={19} /> : <Copy size={19} />}
      <span role="status">{status}</span>
    </button>
  );
}

export function ContactDetails() {
  const number = phone.replaceAll(' ', '');
  return (
    <div className="contact-details">
      <div><a href={'mailto:' + email}>{email}</a><CopyButton value={email} label="email address" /></div>
      <div><a href={'tel:' + number}>{phone}</a><CopyButton value={number} label="phone number" /></div>
    </div>
  );
}

export default function ContactSection() {
  return (
    <footer id="contact" className="wrap">
      <h2><a href={'mailto:' + email}>Get in touch <ArrowUpRight strokeWidth={1.4} /></a></h2>
      <ContactDetails />
      <div className="foot">
        <small>© {new Date().getFullYear()} Harman Jassal</small>
        {profiles.map(({ id, label, href }) => (
          <a key={id} className="inline-link" href={href}>{label} <ArrowUpRight /></a>
        ))}
        <a className="inline-link" href="#root">Back to top <ArrowUp /></a>
      </div>
    </footer>
  );
}
