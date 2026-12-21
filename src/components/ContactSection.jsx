import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { email, github } from '../data/portfolio';

export function CopyEmail() {
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!status) return;
    const timeout = setTimeout(() => setStatus(''), 2800);
    return () => clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Copied');
    } catch {
      setStatus('Select the address to copy it');
    }
  }
  return (
    <button className="copy" aria-label="Copy email address" onClick={copy}>
      {status === 'Copied' ? <Check size={19} /> : <Copy size={19} />}
      <span role="status">{status}</span>
    </button>
  );
}

export default function ContactSection() {
  return (
    <footer id="contact" className="wrap">
      <h2><a href={'mailto:' + email}>Get in touch <ArrowUpRight strokeWidth={1.4} /></a></h2>
      <div className="email"><a href={'mailto:' + email}>{email}</a><CopyEmail /></div>
      <div className="foot">
        <small>© {new Date().getFullYear()} Harman Jassal</small>
        <a className="inline-link" href={github}>GitHub <ArrowUpRight /></a>
        <a className="inline-link" href="#hero">Back to top <ArrowUp /></a>
      </div>
    </footer>
  );
}
