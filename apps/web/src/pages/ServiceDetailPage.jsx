import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { services } from '@/data/services.js';

function ServiceDetailPage({ onBookingClick }) {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <section className="px-4 pb-20 pt-32 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Service not found</h1>
        <p className="mt-3 text-slate-600">The service page you are looking for may have moved.</p>
        <Button asChild className="mt-6 bg-primary text-white hover:bg-primary/90">
          <Link to="/services">View all services</Link>
        </Button>
      </section>
    );
  }

  const Icon = service.icon;

  return (
    <>
      <Helmet>
        <title>{service.title} | Susthodisha</title>
        <meta name="description" content={service.summary} />
      </Helmet>

      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary">
              <ArrowLeft className="h-4 w-4" /> All services
            </Link>
            <div className="mt-8 flex max-w-4xl flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
                <Icon className="h-8 w-8" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">Susthodisha service</p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">{service.title}</h1>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">{service.summary}</p>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={onBookingClick} className="bg-primary text-white hover:bg-primary/90">
                Book appointment
              </Button>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                <a href="tel:+918274931260"><Phone className="mr-2 h-4 w-4" /> Call Susthodisha</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">About this service</h2>
              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">{service.overview}</p>

              <h2 className="mt-10 text-2xl font-bold text-slate-900">How we can help</h2>
              <ul className="mt-5 space-y-4">
                {service.offerings.map((offering) => (
                  <li key={offering} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                    <span className="leading-relaxed">{offering}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <h3 className="font-semibold text-slate-900">Please note</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{service.note}</p>
              </div>
            </div>

            <aside className="h-fit rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">Need assistance?</p>
              <h2 className="mt-3 text-2xl font-bold text-slate-900">Talk to our team</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Contact Susthodisha to ask about availability, timings, eligibility and the next steps for this service.
              </p>
              <Button onClick={onBookingClick} className="mt-6 w-full bg-primary text-white hover:bg-primary/90">
                Book appointment <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <a href="tel:+918274931260" className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 hover:text-primary">
                <Phone className="h-4 w-4" /> +91 82749 31260
              </a>
              <Link to="/services" className="mt-6 block border-t border-slate-200 pt-5 text-sm font-semibold text-primary hover:underline">
                Explore all services
              </Link>
            </aside>
          </div>
        </section>
      </div>
    </>
  );
}

export default ServiceDetailPage;
