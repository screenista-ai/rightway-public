import React from 'react';
import { ShieldCheck, Lock, KeyRound, Server } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useSitePage } from '../../lib/useSitePage.js';

const CARD_ICONS = [Lock, KeyRound, Server];

export default function SecurityPage() {
  const page = useSitePage('security');
  const cards = page.featureCards || [];

  return (
    <div className="min-h-screen rw-paper-wash text-[var(--rw-ink)] selection:bg-[var(--rw-ink)] selection:text-[var(--rw-paper)] flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="relative z-10 mx-auto max-w-3xl px-4 py-12">
          <div className="rounded-2xl border border-[var(--rw-line)] bg-[var(--rw-surface)] p-6 sm:p-10 shadow-sm space-y-8">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{page.badge}</span>
              </div>
              <h1 className="mt-4 text-2xl sm:text-3xl font-display font-bold tracking-tight text-[var(--rw-ink)]">
                {page.title}
              </h1>
              <p className="mt-1 text-xs text-[var(--rw-muted)]">{page.versionLine}</p>
            </div>

            {cards.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {cards.map((card, i) => {
                  const Icon = CARD_ICONS[i % CARD_ICONS.length];
                  return (
                    <div
                      key={`${card.title}-${i}`}
                      className="rounded-2xl border border-[var(--rw-line)] bg-[var(--rw-paper-deep)] p-4 space-y-2"
                    >
                      <Icon className="h-5 w-5 text-emerald-600" />
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--rw-muted)]">
                        {card.title}
                      </h3>
                      <p className="text-xs text-[var(--rw-muted)] whitespace-pre-wrap">{card.body}</p>
                    </div>
                  );
                })}
              </div>
            ) : null}

            {(page.sections || []).map((section) => (
              <section
                key={section.heading}
                className="space-y-3 text-xs sm:text-sm text-[var(--rw-muted)] leading-relaxed"
              >
                <h2 className="text-base font-semibold text-[var(--rw-ink)]">{section.heading}</h2>
                <p className="whitespace-pre-wrap">{section.body}</p>
              </section>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
