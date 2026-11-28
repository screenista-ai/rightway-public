import React from 'react';
import { Shield } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useSitePage } from '../../lib/useSitePage.js';

export default function PrivacyPage() {
  const page = useSitePage('privacy');

  return (
    <div className="min-h-screen rw-paper-wash text-[var(--rw-ink)] selection:bg-[var(--rw-ink)] selection:text-[var(--rw-paper)] flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="relative z-10 mx-auto max-w-3xl px-4 py-12">
          <div className="rounded-2xl border border-[var(--rw-line)] bg-[var(--rw-surface)] p-6 sm:p-10 shadow-sm space-y-8">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200">
                <Shield className="h-3.5 w-3.5" />
                <span>{page.badge}</span>
              </div>
              <h1 className="mt-4 text-2xl sm:text-3xl font-display font-bold tracking-tight text-[var(--rw-ink)]">
                {page.title}
              </h1>
              <p className="mt-1 text-xs text-[var(--rw-muted)]">{page.versionLine}</p>
            </div>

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
