export const THEMES = {
  emerald: {
    badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    primaryBtn: 'bg-emerald-900 hover:bg-emerald-800 text-white',
    accentText: 'text-emerald-800',
    accentSoft: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    heroGradient: 'from-emerald-950 via-emerald-900 to-teal-900',
    ring: 'focus:ring-emerald-700',
  },
  navy: {
    badgeBg: 'bg-sky-50 text-sky-900 border-sky-200',
    primaryBtn: 'bg-slate-900 hover:bg-slate-800 text-white',
    accentText: 'text-sky-900',
    accentSoft: 'bg-sky-50',
    accentBorder: 'border-sky-200',
    heroGradient: 'from-slate-950 via-slate-900 to-sky-950',
    ring: 'focus:ring-sky-700',
  },
  rose: {
    badgeBg: 'bg-rose-50 text-rose-900 border-rose-200',
    primaryBtn: 'bg-stone-900 hover:bg-stone-800 text-white',
    accentText: 'text-rose-900',
    accentSoft: 'bg-rose-50/70',
    accentBorder: 'border-rose-200',
    heroGradient: 'from-stone-950 via-stone-900 to-rose-950',
    ring: 'focus:ring-rose-700',
  },
};

export function getTheme(themeName) {
  return THEMES[themeName] || THEMES.emerald;
}
