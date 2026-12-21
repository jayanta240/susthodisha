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
        <meta name="description" content="Susthodisha provides patient-focused healthcare services, diagnostic support and comprehensive eye-care solutions at affordable costs for Thakurpukur, Behala, Joka and nearby communities." />
        <link rel="canonical" href="https://www.susthodisha.com/services" />
      </Helmet>

      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Susthodisha healthcare</p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">Our Healthcare Services</h1>
            <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-slate-600 md:text-lg">
              <p>At Susthodisha we believe that quality healthcare should be accessible and affordable for everyone.</p>
              <p>We provide patient-focused healthcare services, diagnostic support and comprehensive eye-care solutions at affordable costs. Our mission is to help individuals and families receive the right medical guidance, timely diagnosis and appropriate treatment.</p>
            </div>
            <Button onClick={onBookingClick} className="mt-7 bg-primary text-primary-foreground hover:bg-primary/90">
              Book appointment
            </Button>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Healthcare services for individuals and families</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">Explore the services below to learn about care options, service availability and how to contact our team. Some services are arranged subject to clinical suitability and availability; please contact us to confirm details before visiting.</p>
            </div>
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
                    <div className="mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="min-h-[3.5rem] text-xl font-semibold leading-snug text-slate-900">{service.title}</h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{service.intro[0]}</p>
                    <Link to={\`/services/\${service.slug}\`} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary transition-all hover:gap-3">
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
