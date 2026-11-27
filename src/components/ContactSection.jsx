import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, Send, Twitter } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { PORTFOLIO_DATA } from '../data/portfolio';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const socialLinks = [
    { label: 'GitHub', href: PORTFOLIO_DATA.socials.github, icon: Github },
    { label: 'LinkedIn', href: PORTFOLIO_DATA.socials.linkedin, icon: Linkedin },
    { label: 'X / Twitter', href: PORTFOLIO_DATA.socials.twitter, icon: Twitter },
  ];

  return (
    <section id="contact" className="relative z-10 px-6 pt-24 pb-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SpotlightCard
          className="p-8 sm:p-12"
          spotlightColor="rgba(129, 140, 248, 0.22)"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Left Info */}
            <div className="flex flex-col justify-between gap-8">
              <div>
                <p className="font-mono text-xs tracking-widest text-indigo-400 uppercase">
                  04 // Contact
                </p>
                <h2 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  Let&apos;s build something{' '}
                  <span className="bg-gradient-to-r from-indigo-400 to-sky-300 bg-clip-text text-transparent">
                    extraordinary.
                  </span>
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Have an ambitious project, role, or idea in mind? Drop a message or copy my email
                  directly.
                </p>
              </div>

              <div className="space-y-4">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="group flex w-full max-w-md items-center justify-between rounded-2xl border border-white/15 bg-black/40 px-5 py-4 text-left transition hover:border-indigo-400/50 hover:bg-black/60"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-indigo-400" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Direct Email
                      </p>
                      <p className="text-sm font-medium text-white">{PORTFOLIO_DATA.email}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-zinc-200">
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </span>
                </button>

                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block font-mono text-xs text-zinc-400">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-indigo-400/60"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-zinc-400">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-indigo-400/60"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block font-mono text-xs text-zinc-400">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about what you're building..."
                  className="w-full resize-none rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-indigo-400/60"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_25px_rgba(129,140,248,0.25)] transition hover:bg-indigo-50"
              >
                {submitted ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    Message Ready! (Connect your backend/Formspree to deliver)
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </div>
        </SpotlightCard>

        {/* Footer */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.name}. Crafted with React, Three.js &amp;
            Framer Motion.
          </p>
          <p className="font-mono">Press ⌘K / Ctrl+K for quick navigation</p>
        </footer>
      </div>
    </section>
  );
}
