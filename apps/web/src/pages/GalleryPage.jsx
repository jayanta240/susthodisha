import React from 'react';
import { Helmet } from 'react-helmet';

const images = [
  { src: '/1.jpeg', alt: 'Susthodisha community health support desk', title: 'Community health support' },
  { src: '/2.jpeg', alt: 'Susthodisha community outreach camp', title: 'Community outreach' },
  { src: '/3.jpeg', alt: 'Healthcare support for children and families', title: 'Care for families' },
  { src: '/4.jpeg', alt: 'Susthodisha healthcare team', title: 'Our healthcare team' },
  { src: '/5.jpeg', alt: 'Susthodisha community health centre', title: 'Community health centre' },
  { src: '/6.jpeg', alt: 'Consultation at a community health programme', title: 'Community consultation' }
];

export default function GalleryPage() {
  return (
    <>
      <Helmet><title>Gallery | Susthodisha</title><meta name="description" content="View photographs from Susthodisha healthcare activities and community initiatives." /></Helmet>
      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-14 md:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Our moments</p><h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">Gallery</h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">A collection of moments from Susthodisha's healthcare activities, team and community outreach.</p></div></section>
        <section className="py-14 md:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{images.map((image) => <figure key={image.src} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200"><img src={image.src} alt={image.alt} loading="lazy" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-72" /><figcaption className="px-5 py-4 text-sm font-semibold text-slate-800">{image.title}</figcaption></figure>)}</div></div></section>
      </div>
    </>
  );
}
