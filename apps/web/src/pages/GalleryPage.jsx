import React, { useState } from 'react';
import { Helmet } from 'react-helmet';

const galleryImages = Array.from({ length: 45 }, (_, index) => {
  const number = String(index + 11).padStart(4, '0');
  return {
    src: `/IMG-20261221-WA${number}.jpg`,
    alt: `Susthodisha community healthcare and outreach photograph ${index + 1}`,
    number: index + 1
  };
});

export default function GalleryPage() {
  const [activeImage, setActiveImage] = useState(null);

  const showPrevious = () => {
    setActiveImage((current) => current === null
      ? null
      : (current - 1 + galleryImages.length) % galleryImages.length);
  };

  const showNext = () => {
    setActiveImage((current) => current === null
      ? null
      : (current + 1) % galleryImages.length);
  };

  return (
    <>
      <Helmet>
        <title>Gallery | Susthodisha</title>
        <meta
          name="description"
          content="Explore photographs from Susthodisha's healthcare activities, community programmes and outreach initiatives."
        />
      </Helmet>

      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-slate-50 py-14 md:py-20">
          <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-rose-100/60 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Moments that matter
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
              Our Gallery
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              A glimpse into Susthodisha's healthcare initiatives, community programmes and the people behind our work.
            </p>
            <p className="mt-6 text-sm font-medium text-slate-500">
              {galleryImages.length} photographs
            </p>
          </div>
        </section>

        <section className="bg-slate-50/70 py-10 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
              {galleryImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Open gallery photograph ${image.number}`}
                  className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-white p-2 text-left shadow-sm ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <div className="overflow-hidden rounded-xl bg-slate-100">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto max-h-[560px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="flex items-center justify-between px-2 pb-1 pt-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Susthodisha
                    </span>
                    <span className="text-xs tabular-nums text-slate-400">
                      {String(image.number).padStart(2, '0')}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      {activeImage !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          onClick={() => setActiveImage(null)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setActiveImage(null);
            if (event.key === 'ArrowLeft') showPrevious();
            if (event.key === 'ArrowRight') showNext();
          }}
          tabIndex={-1}
        >
          <button
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 px-4 py-2 text-2xl leading-none text-white transition hover:bg-white/20"
          >
            ×
          </button>
          <button
            type="button"
            onClick={(event) => { event.stopPropagation(); showPrevious(); }}
            aria-label="Previous image"
            className="absolute left-2 z-10 rounded-full bg-white/10 px-4 py-3 text-2xl text-white transition hover:bg-white/20 sm:left-6"
          >
            ‹
          </button>
          <img
            src={galleryImages[activeImage].src}
            alt={galleryImages[activeImage].alt}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[88vh] max-w-[88vw] object-contain"
          />
          <button
            type="button"
            onClick={(event) => { event.stopPropagation(); showNext(); }}
            aria-label="Next image"
            className="absolute right-2 z-10 rounded-full bg-white/10 px-4 py-3 text-2xl text-white transition hover:bg-white/20 sm:right-6"
          >
            ›
          </button>
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-sm text-white/80">
            {activeImage + 1} / {galleryImages.length}
          </p>
        </div>
      )}
    </>
  );
}
