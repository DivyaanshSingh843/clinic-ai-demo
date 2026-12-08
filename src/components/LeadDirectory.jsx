import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Sparkles } from 'lucide-react';

export default function LeadDirectory({ clients, studio }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [sentMap, setSentMap] = useState(() => {
    const initial = {};
    for (const [slug, c] of Object.entries(clients)) {
      if (c.sent) initial[slug] = true;
    }
    try {
      return { ...initial, ...JSON.parse(localStorage.getItem('sent_leads_v1') || '{}') };
    } catch {
      return initial;
    }
  });
  const origin = window.location.origin;

  function copyText(key, text) {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  function toggleSent(slug) {
    const next = { ...sentMap, [slug]: !sentMap[slug] };
    setSentMap(next);
    try {
      localStorage.setItem('sent_leads_v1', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  function buildSubject(c) {
    return `Quick speed & booking preview for ${c.shortName}`;
  }

  function buildPitch(slug, c) {
    const url = `${origin}/?c=${slug}`;
    const siteLabel = c.website ? c.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : 'your current website';
    const auditText = c.auditNote ? c.auditNote.charAt(0).toLowerCase() + c.auditNote.slice(1) : '';
    const auditLine = auditText
      ? `I checked ${siteLabel} and noticed ${auditText}`
      : `I checked ${siteLabel} and noticed there isn't an instant 24/7 booking concierge for mobile visitors.`;
    const priceLabel = c.currency === '£' ? `${studio.offerPrice} (~£320)` : studio.offerPrice;

    return `Hi ${c.shortName} team,\n\n${auditLine}\n\nI'm ${studio.founder} (${studio.credential}), and I built a fast, mobile-first interactive preview specifically for ${c.name} so you can test it right now:\n${url}\n\nTry clicking "Ask AI Receptionist" in the bottom right—it answers treatment questions and captures patient bookings in 30 seconds.\n\nIf you'd like me to put this live on your domain with instant clinic alerts in ${studio.turnaround}, it's ${priceLabel} flat (50% to start, 50% once live). Worth a quick look?\n\n— ${studio.founder}`;
  }

  const total = Object.keys(clients).length;
  const sentCount = Object.values(sentMap).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-stone-950 px-4 py-10 text-stone-100 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800 pb-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" /> Private Outreach Command Center
            </p>
            <h1 className="mt-1 text-2xl font-bold">
              Prospect Demo Links ({total}) · Sent: {sentCount}/{total}
            </h1>
          </div>
          <p className="text-xs text-stone-400">
            Click <strong>Copy 1-Click Pitch</strong> or <strong>Open Email</strong>, then check off each lead.
          </p>
        </div>

        <div className="mt-6 space-y-4">
          {Object.entries(clients).map(([slug, client], idx) => {
            const subject = buildSubject(client);
            const pitch = buildPitch(slug, client);
            const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
              client.email
            )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(pitch)}`;
            const isSent = !!sentMap[slug];

            return (
              <div
                key={slug}
                className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 transition lg:flex-row lg:items-center ${
                  isSent
                    ? 'border-emerald-800/60 bg-emerald-950/20 opacity-75'
                    : 'border-stone-800 bg-stone-900'
                }`}
              >
                <div className="max-w-xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-stone-500">#{idx + 1}</span>
                    {client.region && (
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                        {client.region}
                      </span>
                    )}
                    <h2 className="text-base font-bold text-white">{client.name}</h2>
                    <span className="rounded-full bg-stone-800 px-2.5 py-0.5 text-xs text-stone-300">
                      {client.city}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-stone-300">
                    <span className="font-semibold text-stone-100">{client.email}</span>
                    {client.phone ? ` · ${client.phone}` : ''}
                  </p>
                  {client.auditNote && (
                    <p className="mt-1 text-xs text-amber-300/90">Audit hook: {client.auditNote}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`/?c=${slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-700 px-3 py-2 text-xs font-semibold text-stone-200 hover:bg-stone-800"
                  >
                    Demo <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    onClick={() => copyText(`email-${slug}`, client.email)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-stone-800 px-3 py-2 text-xs font-semibold text-stone-100 hover:bg-stone-700 cursor-pointer"
                  >
                    {copiedKey === `email-${slug}` ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedKey === `email-${slug}` ? 'Email Copied' : 'Copy Email'}
                  </button>

                  <button
                    onClick={() => copyText(`pitch-${slug}`, `${subject}\n\n${pitch}`)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                  >
                    {copiedKey === `pitch-${slug}` ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedKey === `pitch-${slug}` ? 'Copied Pitch' : 'Copy Pitch'}
                  </button>

                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => !isSent && toggleSent(slug)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-stone-950 hover:bg-stone-200"
                  >
                    <Mail className="h-3.5 w-3.5" /> Open Gmail
                  </a>

                  <button
                    onClick={() => toggleSent(slug)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                      isSent
                        ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                        : 'border-stone-700 text-stone-300 hover:bg-stone-800'
                    }`}
                  >
                    {isSent ? 'Sent ✓' : 'Mark Sent'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
