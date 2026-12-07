import { useState } from 'react';
import { Check, Copy, ExternalLink, Sparkles } from 'lucide-react';

export default function LeadDirectory({ clients, studio }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const origin = window.location.origin;

  function copyText(key, text) {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  function buildPitch(slug, c) {
    const url = `${origin}/?c=${slug}`;
    return `Hi ${c.shortName} team,\n\nI noticed your ${c.rating}★ rating (${c.reviewCount}+ reviews) in ${c.city}, and I noticed your current site doesn't have an instant mobile booking flow or 24/7 patient chat.\n\nI'm ${studio.founder} (${studio.credential}), and I built a working interactive redesign preview specifically for ${c.name} so you can test it right now:\n${url}\n\nTry clicking "Ask AI Receptionist" in the bottom right—it answers FAQs and captures patient slots in 30 seconds.\n\nIf you'd like me to connect this to your domain with live WhatsApp/email lead alerts in ${studio.turnaround}, it's ${studio.offerPrice} flat (50% to start, 50% on launch). Happy to hop on a quick 10-min call this week!`;
  }

  return (
    <div className="min-h-screen bg-stone-950 px-4 py-12 text-stone-100 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800 pb-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" /> Private Outreach Command Center
            </p>
            <h1 className="mt-1 text-2xl font-bold">Prospect Demo Links ({Object.keys(clients).length})</h1>
          </div>
          <p className="text-xs text-stone-400">
            Add prospects via <code className="rounded bg-stone-800 px-1.5 py-0.5 text-stone-200">python3 scripts/add_lead.py</code>
          </p>
        </div>

        <div className="mt-6 space-y-4">
          {Object.entries(clients).map(([slug, client]) => {
            const url = `${origin}/?c=${slug}`;
            const pitch = buildPitch(slug, client);
            return (
              <div
                key={slug}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-800 bg-stone-900 p-5"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-base font-bold text-white">{client.name}</h2>
                    <span className="rounded-full bg-stone-800 px-2.5 py-0.5 text-xs text-stone-300">
                      {client.city}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-stone-400">
                    {client.category} · {client.rating}★ ({client.reviewCount} reviews) · Slug: <code>{slug}</code>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`/?c=${slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-700 px-3.5 py-2 text-xs font-semibold text-stone-200 hover:bg-stone-800"
                  >
                    Open Demo <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    onClick={() => copyText(`url-${slug}`, url)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-stone-800 px-3.5 py-2 text-xs font-semibold text-stone-100 hover:bg-stone-700 cursor-pointer"
                  >
                    {copiedKey === `url-${slug}` ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedKey === `url-${slug}` ? 'Copied Link' : 'Copy URL'}
                  </button>

                  <button
                    onClick={() => copyText(`pitch-${slug}`, pitch)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                  >
                    {copiedKey === `pitch-${slug}` ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedKey === `pitch-${slug}` ? 'Copied Pitch' : 'Copy 1-Click Pitch'}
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
