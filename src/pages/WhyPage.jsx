import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import PillSwap from '../components/PillSwap';
import { surfaces } from '../lib/surfaces';
import { useSitePage } from '../lib/useSitePage.js';
import { ShieldCheck, Send, Ban, ArrowRight } from 'lucide-react';

const FEATURE_ICONS = [ShieldCheck, Send, Ban];
const FEATURE_ICON_CLASS = [
  'h-5 w-5 text-[var(--rw-accent)]',
  'h-5 w-5 text-[var(--rw-accent-2)]',
  'h-5 w-5 text-[var(--rw-accent-3)]',
];

export default function WhyPage() {
  const page = useSitePage('why');
  const featureCards = page.featureCards || [];
  const compareRows = page.compareRows || [];
  const steps = page.steps || [];

  return (
    <div className="min-h-screen rw-paper-wash text-[var(--rw-ink)] selection:bg-[var(--rw-accent-4)] selection:text-white flex flex-col justify-between">
      <div>
        <Navbar />

        <div className="rw-page-hero">
          <div className="mx-auto max-w-3xl px-4 sm:px-8 text-center space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--rw-muted)]">
              {page.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--rw-ink)] leading-[1.05]">
              {page.title}
            </h1>
            <p className="text-sm sm:text-base text-[var(--rw-muted)] leading-relaxed max-w-xl mx-auto whitespace-pre-wrap">
              {page.subtitle}
            </p>
          </div>
        </div>

        <main className="relative z-10 mx-auto max-w-5xl px-4 sm:px-8 pt-8 sm:pt-10 pb-16 sm:pb-24 space-y-16 sm:space-y-20">
          {featureCards.length ? (
            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
                {featureCards.map((card, i) => {
                  const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
                  return (
                    <div
                      key={`${card.title}-${i}`}
                      className="rounded-2xl border border-[var(--rw-line)] rw-surface p-6 space-y-3"
                    >
                      <Icon className={FEATURE_ICON_CLASS[i % FEATURE_ICON_CLASS.length]} />
                      <h3 className="font-display text-lg font-semibold text-[var(--rw-ink)]">
                        {card.title}
                      </h3>
                      <p className="text-sm text-[var(--rw-muted)] leading-relaxed whitespace-pre-wrap">
                        {card.body}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          ) : null}

          <section className="space-y-6">
            <Reveal>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--rw-ink)] text-center">
                {page.compareHeading}
              </h2>
              <p className="mt-2 text-sm text-[var(--rw-muted)] text-center max-w-lg mx-auto whitespace-pre-wrap">
                {page.compareSubtitle}
              </p>
            </Reveal>

            <div className="overflow-x-auto scrollbar-thin -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="min-w-[40rem] rounded-2xl border border-[var(--rw-line)] rw-surface overflow-hidden">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[var(--rw-line)] bg-[var(--rw-paper-deep)] text-[11px] font-semibold uppercase tracking-wider text-[var(--rw-muted)]">
                      <th className="py-4 px-4 sm:px-5 w-1/4">Criteria</th>
                      <th className="py-4 px-3 w-1/4 text-[var(--rw-accent-3)]">Auto-apply bots</th>
                      <th className="py-4 px-3 w-1/4 text-[var(--rw-accent-2)]">Agencies</th>
                      <th className="py-4 pl-3 pr-4 sm:pr-5 w-1/4 text-[var(--rw-accent)]">RightWay</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--rw-line)]">
                    {compareRows.map((row) => (
                      <tr key={row.criterion}>
                        <td className="py-4 px-4 sm:px-5 font-semibold text-[var(--rw-ink)] align-top">
                          {row.criterion}
                        </td>
                        <td className="py-4 px-3 text-[var(--rw-muted)] align-top leading-relaxed">
                          {row.bots}
                        </td>
                        <td className="py-4 px-3 text-[var(--rw-muted)] align-top leading-relaxed">
                          {row.agencies}
                        </td>
                        <td className="py-4 pl-3 pr-4 sm:pr-5 text-[var(--rw-ink)] font-medium align-top leading-relaxed">
                          {row.rightway}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="rw-band-ink rounded-2xl px-5 sm:px-10 py-12 sm:py-16 space-y-10">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                {page.stepsHeading}
              </h3>
              <p className="text-sm text-white/55 whitespace-pre-wrap">{page.stepsSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {steps.map((s, i) => {
                const n = String(i + 1).padStart(2, '0');
                return (
                  <div
                    key={`${s.title}-${i}`}
                    className="rounded-2xl border border-white/15 bg-white/5 p-5 space-y-2"
                  >
                    <p className="font-display text-3xl text-white/25 tabular-nums">{n}</p>
                    <h4 className="font-semibold text-white text-sm">{s.title}</h4>
                    <p className="text-xs text-white/55 leading-relaxed whitespace-pre-wrap">{s.body}</p>
                  </div>
                );
              })}
            </div>

            <PillSwap
              tone="inverse"
              className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3"
              defaultActive={0}
              itemClassName="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-6 py-3 text-xs font-semibold transition cursor-pointer rw-cta-nudge"
            >
              <a href={surfaces.candidateRegister()}>
                <span>Create free account</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <Link to="/jobs">Browse jobs</Link>
            </PillSwap>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}
