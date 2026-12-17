import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { services } from '@/data/services.js';

function ServicesPage({ onBookingClick }) {
  return (
    <>
      <Helmet>
        <title>Our Healthcare Services | Susthodisha</title>
        <meta name="description" content="Explore healthcare services offered by Susthodisha, including eye care, diagnostic tests, physiotherapy, home nursing and doctor consultation." />
      </Helmet>

      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Susthodisha healthcare</p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">Our Services</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
              Explore our healthcare services and find the information you need to take the next step for yourself or your family.
            </p>
            <Button onClick={onBookingClick} className="mt-7 bg-primary text-primary-foreground hover:bg-primary/90">
              Book appointment
            </Button>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.article
                    key={service.slug}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
                    className="group flex h-full min-h-[280px] flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7"
                  >
                    <div className="mb-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="min-h-[3.5rem] text-xl font-semibold leading-snug text-slate-900">{service.title}</h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{service.summary}</p>
                    <Link
                      to={`/services/${service.slug}`}
                      className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary transition-all hover:gap-3"
                    >
                      Learn more <ArrowRight className="h-4 w-4" />
                    </Link>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default ServicesPage;
