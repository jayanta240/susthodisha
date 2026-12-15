import React from 'react';
import { Helmet } from 'react-helmet';

const images = [
  { src: '/HERO%20BANNER%201.jpg.jpeg', alt: 'Susthodisha healthcare and community support', title: 'Healthcare and community support' },
  { src: '/HERO%20BANNER%202.jpg.jpeg', alt: 'Susthodisha community health outreach', title: 'Community health outreach' },
  { src: '/HERO%20BANNER%203.jpg.jpeg', alt: 'Susthodisha health camp and patient care', title: 'Health camp and patient care' },
  { src: '/HERO%20BANNER%204.jpg.jpeg', alt: 'Susthodisha healthcare team', title: 'Our healthcare team' },
  { src: '/HERO%20BANNER%205.jpg.jpeg', alt: 'Susthodisha community health services', title: 'Community health services' },
  { src: '/HERO%20BANNER%206.webp', alt: 'Susthodisha healthcare initiative', title: 'Healthcare initiative' },
  { src: '/HERO%20BANNER%207.webp', alt: 'Susthodisha community care programme', title: 'Community care programme' }
];

export default function GalleryPage() {
  return (
    <>
      <Helmet>
        <title>Gallery | Susthodisha</title>
        <meta name="description" content="View photographs from Susthodisha healthcare activities and community initiatives." />
      </Helmet>
      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Our moments</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">Gallery</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              A collection of moments from Susthodisha's healthcare activities, team and community outreach.
            </p>
          </div>
        </section>
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((image) => (
                <figure key={image.src} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                  <div className="flex aspect-[4/3] w-full items-center justify-center bg-slate-50 p-2">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <figcaption className="px-5 py-4 text-sm font-semibold text-slate-800">{image.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
