const DEFAULT_SERVICES = {
  dental: (c) => [
    {
      name: 'Invisalign & Clear Aligners',
      price: `Consult Available`,
      duration: '30-min 3D scan',
      description: 'Digital intraoral scanning with predictable smile simulation and clear pricing.',
    },
    {
      name: 'Porcelain Veneers & Whitening',
      price: `From ${c}395`,
      duration: '1–2 visits',
      description: 'Natural-translucency veneers and sensitivity-free chairside whitening.',
    },
    {
      name: 'Dental Implants & Restoration',
      price: '3D CT Consult',
      duration: 'Guided placement',
      description: 'Permanent, precision-guided tooth replacement built to match your natural bite.',
    },
    {
      name: 'Same-Day Urgent Care',
      price: 'Priority Slots',
      duration: '45-min relief',
      description: 'Fast evaluation for toothaches, broken teeth, or lost crowns.',
    },
  ],
  implant: (c) => [
    {
      name: 'Single & Full-Arch Implants',
      price: '3D CT Consult',
      duration: 'Guided surgery',
      description: 'Precision titanium and zirconia implants planned with 3D CBCT imaging.',
    },
    {
      name: 'All-on-4® Smile Restoration',
      price: `Financing Available`,
      duration: 'Same-day teeth',
      description: 'Full-arch fixed restoration engineered for immediate comfort and function.',
    },
    {
      name: 'Bone Grafting & Sinus Lifts',
      price: 'Specialist Care',
      duration: 'Custom plan',
      description: 'Predictable foundation rebuilding for complex implant cases.',
    },
    {
      name: 'IV Sedation Dentistry',
      price: 'Comfort-First',
      duration: 'Stress-free visit',
      description: 'Board-certified sedation options for calm, anxiety-free procedures.',
    },
  ],
  medspa: (c) => [
    {
      name: 'HydraFacial & Medical Peels',
      price: `From ${c}175`,
      duration: '45 mins',
      description: 'Deep lymphatic cleansing, hydration infusion, and barrier restoration.',
    },
    {
      name: 'Laser & BBL Skin Renewal',
      price: `From ${c}295`,
      duration: '40 mins',
      description: 'Targeted tone, pigment, and collagen remodeling with minimal downtime.',
    },
    {
      name: 'Aesthetic Injectables',
      price: 'Clinician-Led',
      duration: '30 mins',
      description: 'Conservative, anatomy-first treatments tailored to natural expression.',
    },
    {
      name: 'RF Microneedling & Scar Care',
      price: 'Custom Plan',
      duration: '45 mins',
      description: 'Precision collagen induction paired with medical-grade aftercare.',
    },
  ],
};

function defaultTestimonials(shortName, city, services) {
  return [
    {
      author: 'Rachel M.',
      treatment: services[0].name,
      quote: `Booked online in under a minute and had my consultation at ${shortName} the very next day.`,
    },
    {
      author: 'David K.',
      treatment: services[1].name,
      quote: `Clear treatment options upfront and one of the most attentive teams in ${city}.`,
    },
    {
      author: 'Elena S.',
      treatment: services[2].name,
      quote: 'Calm clinic, modern scheduling, and zero waiting room frustration.',
    },
  ];
}

export function resolveClient(raw) {
  const kind = raw.kind || (raw.category?.toLowerCase().includes('medspa') ? 'medspa' : 'dental');
  const currency = raw.currency || '$';
  const services = raw.services || (DEFAULT_SERVICES[kind] || DEFAULT_SERVICES.dental)(currency);
  const testimonials = raw.testimonials || defaultTestimonials(raw.shortName, raw.city, services);

  return {
    hours: 'Mon–Fri 8:30 AM – 6:00 PM · Sat by Appointment',
    insuranceNote:
      kind === 'medspa'
        ? 'Personalized clinician consultation & flexible treatment plans'
        : 'Major plans accepted · Flexible monthly financing available',
    address: `Serving ${raw.city}`,
    ...raw,
    services,
    testimonials,
  };
}
