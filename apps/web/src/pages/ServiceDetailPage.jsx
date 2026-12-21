import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Phone, MapPin, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { services, serviceAliases } from '@/data/services.js';

function ServiceDetailPage({ onBookingClick }) {
  const { slug } = useParams();
  const canonicalSlug = serviceAliases[slug] || slug;
  const service = services.find((item) => item.slug === canonicalSlug);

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
        <title>{service.seoTitle}</title>
        <meta name="description" content={service.metaDescription} />
        <link rel="canonical" href={\`https://www.susthodisha.com/services/\${service.slug}\`} />
        <meta property="og:title" content={service.seoTitle} />
        <meta property="og:description" content={service.metaDescription} />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary">
              <ArrowLeft className="h-4 w-4" /> All services
            </Link>
            <div className="mt-8 flex max-w-5xl flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
                <Icon className="h-8 w-8" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">Susthodisha service</p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">{service.pageTitle}</h1>
                <div className="mt-5 max-w-4xl space-y-4 text-base leading-relaxed text-slate-600 md:text-lg">
                  {service.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                {service.tagline && <p className="mt-5 text-lg font-semibold text-primary">{service.tagline}</p>}
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={onBookingClick} className="bg-primary text-white hover:bg-primary/90">Book an appointment</Button>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                <a href="tel:+918274931260"><Phone className="mr-2 h-4 w-4" /> Call {service.phone}</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
            <article className="min-w-0">
              {service.sections.map((section, sectionIndex) => (
                <section key={section.heading} className={sectionIndex ? 'mt-12' : ''}>
                  <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">{section.heading}</h2>
                  {section.paragraphs?.length > 0 && (
                    <div className="mt-5 max-w-4xl space-y-4 text-base leading-8 text-slate-600">
                      {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  )}
                  {section.items?.length > 0 && (
                    <div className="mt-6 space-y-7">
                      {section.items.map((item, itemIndex) => (
                        <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                          <h3 className="text-lg font-semibold text-slate-900">{itemIndex + 1}. {item.title}</h3>
                          {item.body && <p className="mt-3 text-base leading-7 text-slate-600">{item.body}</p>}
                          {item.points?.length > 0 && (
                            <ul className="mt-4 space-y-2">
                              {item.points.map((point) => (
                                <li key={point} className="flex items-start gap-3 text-slate-700">
                                  <CheckCircle2 className="mt-1 h-4 w-4 flex-shrink-0 text-emerald-500" />
                                  <span className="leading-relaxed">{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {item.after && <p className="mt-4 text-sm leading-7 text-slate-600">{item.after}</p>}
                        </div>
                      ))}
                    </div>
                  )}
                  {section.points?.length > 0 && (
                    <ul className="mt-5 space-y-3">
                      {section.points.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-slate-700">
                          <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-emerald-500" />
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.after && <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-slate-700">{section.after}</p>}
                </section>
              ))}

              <section className="mt-12">
                <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">{service.areasHeading}</h2>
                <p className="mt-5 text-base leading-8 text-slate-600">{service.areasIntro}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {service.areas.map((area) => <li key={area} className="flex items-center gap-2 text-slate-700"><MapPin className="h-4 w-4 text-primary" />{area}</li>)}
                </ul>
                {service.areasOutro && <p className="mt-5 text-base leading-8 text-slate-600">{service.areasOutro}</p>}
              </section>

              <section className="mt-12">
                <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Frequently Asked Questions</h2>
                <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
                  {service.faqs.map(([question, answer]) => (
                    <details key={question} className="group p-5">
                      <summary className="cursor-pointer list-none pr-6 font-semibold text-slate-900 marker:hidden">{question}<span className="float-right text-primary transition-transform group-open:rotate-45">+</span></summary>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section className="mt-12 rounded-2xl bg-slate-50 p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-slate-900">{service.ctaTitle}</h2>
                <p className="mt-3 text-base leading-7 text-slate-600">{service.ctaText}</p>
                {service.note && <p className="mt-3 text-sm leading-6 text-slate-500">{service.note}</p>}
                <Button onClick={onBookingClick} className="mt-6 bg-primary text-white hover:bg-primary/90">{service.ctaButton}</Button>
              </section>
            </article>

            <aside className="h-fit rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200 lg:sticky lg:top-28">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">Need assistance?</p>
              <h2 className="mt-3 text-2xl font-bold text-slate-900">Talk to our team</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">Contact Susthodisha to ask about availability, timings, eligibility and the next steps for this service.</p>
              <Button onClick={onBookingClick} className="mt-6 w-full bg-primary text-white hover:bg-primary/90">Book appointment <ArrowRight className="ml-2 h-4 w-4" /></Button>
              <a href="tel:+918274931260" className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 hover:text-primary"><Phone className="h-4 w-4" /> +91 82749 31260</a>
              <a href={service.whatsappGroup} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 hover:text-primary"><MessageCircle className="h-4 w-4" /> WhatsApp updates</a>
              <div className="mt-6 border-t border-slate-200 pt-5">
                <h3 className="font-semibold text-slate-900">Visit Susthodisha</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{service.address}</p>
                <Link to="/services" className="mt-5 block text-sm font-semibold text-primary hover:underline">Explore all services</Link>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </>
  );
}

export default ServiceDetailPage;
