import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Eye, HeartHandshake, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';

const commitments = [
  'Affordable pricing for everyone',
  'A community-focused approach to eye care',
  'Access to experienced doctors',
  'Modern diagnostic support'
];

function AboutPage({ onBookingClick }) {
  return (
    <>
      <Helmet>
        <title>About Us | Susthodisha</title>
        <meta
          name="description"
          content="Learn about Susthodisha and our commitment to accessible, high-quality eye care for the community."
        />
      </Helmet>

      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">About Susthodisha</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                Care that puts the community first
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
                Susthodisha is committed to providing accessible, high-quality eye care for everyone in our community.
                We aim to make it easier for individuals and families to learn about care options and connect with the
                healthcare support they need.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button onClick={onBookingClick} className="bg-primary text-white hover:bg-primary/90">
                  Book appointment
                </Button>
                <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  <Link to="/services">Explore our services <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200">
              <img
                src="/clinic-reception.jpg"
                alt="Susthodisha clinic reception"
                className="h-[280px] w-full object-cover sm:h-[380px] lg:h-[460px]"
              />
            </div>
          </div>
        </section>


        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Our commitment</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Why choose us
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                We're committed to providing accessible, high-quality eye care for everyone in our community.
              </p>
            </div>
            <ul className="space-y-5">
              {[
                'Affordable pricing for everyone',
                'Trusted by thousands of patients',
                'Team of experienced doctors',
                'Modern diagnostic equipment'
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Who we are</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Making healthcare information and support more accessible
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Our website brings together information about eye care and a wider range of healthcare services.
                Patients and families can explore the services listed by Susthodisha and contact the team to confirm
                availability, timings and the right next step for their needs.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-primary">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-900">Eye care focus</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Eye-care information, consultation guidance and details about cataract-related care.
                </p>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-primary">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-900">Community commitment</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  A commitment to accessible, high-quality care for people in the community.
                </p>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-primary">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-900">Healthcare services</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Information about diagnostic tests, doctor consultation, home-care support and other listed services.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Our commitment</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Why choose Susthodisha
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                We are committed to making quality eye care more accessible and helping people find information about
                healthcare support in the community.
              </p>
            </div>
            <ul className="space-y-5">
              {commitments.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">How can we help you?</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Explore the services listed by Susthodisha or contact our team to ask about appointments and availability.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Button onClick={onBookingClick} className="bg-primary text-white hover:bg-primary/90">
                Book appointment
              </Button>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                <Link to="/services">View all services</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default AboutPage;
