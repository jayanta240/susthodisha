import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, HeartHandshake, Stethoscope, Microscope, Activity, Home, HeartPulse, Syringe, Ambulance } from 'lucide-react';
import { Button } from '@/components/ui/button';

const serviceHighlights = [
  { title: 'Doctor Consultation', text: 'Affordable general physician and specialist consultations.', icon: Stethoscope },
  { title: 'Diagnostic Services', text: 'Access to essential blood tests, pathology investigations and health screening.', icon: Microscope },
  { title: 'Complete Eye Care', text: 'Eye examinations, vision assessments and prescription glasses.', icon: Eye },
  { title: 'Cataract Treatment Support', text: 'Screening, medical assessment and assistance with affordable or eligible free cataract surgery.', icon: Eye },
  { title: 'Physiotherapy', text: 'Rehabilitation and mobility support.', icon: Activity },
  { title: 'Home Nursing', text: 'Nursing-care arrangements and patient assistance at home.', icon: Home },
  { title: 'Home ECG', text: 'ECG recording support at home, subject to availability.', icon: HeartPulse },
  { title: 'First Aid & Vaccination', text: 'First-aid guidance and vaccination-related support.', icon: Syringe },
  { title: 'Ambulance Services', text: 'Affordable patient transportation arrangements.', icon: Ambulance }
];

const reasons = [
  { title: 'Affordable Healthcare', text: 'We work towards reducing the financial barriers that prevent people from accessing essential medical services.' },
  { title: 'Community-Centred Approach', text: 'Our healthcare initiative is rooted in the understanding of local community needs and the challenges faced by vulnerable families.' },
  { title: 'Accessible Medical Services', text: 'We aim to bring multiple healthcare services together so that individuals and families can access the support they need.' },
  { title: 'Commitment to Inclusion', text: 'Our mission is to ensure that people from different economic and social backgrounds have opportunities to access appropriate healthcare.' },
  { title: 'A Larger Social Mission', text: "Susthodisha is part of Behala Sumangala's broader commitment to creating healthier, more inclusive and empowered communities." }
];

function AboutPage({ onBookingClick }) {
  return (
    <>
      <Helmet>
        <title>About Susthodisha & Behala Sumangala | Community Healthcare Kolkata</title>
        <meta name="description" content="Learn how Susthodisha, a community healthcare initiative by Behala Sumangala Public Charitable Trust, works to make essential healthcare accessible, affordable and inclusive." />
        <link rel="canonical" href="https://www.susthodisha.com/about" />
      </Helmet>

      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">About Susthodisha</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">About Susthodisha – A Health Initiative by Behala Sumangala</h1>
            <h2 className="mt-5 text-xl font-semibold text-primary md:text-2xl">Care That Puts the Community First</h2>
            <div className="mt-6 max-w-4xl space-y-4 text-base leading-8 text-slate-600 md:text-lg">
              <p>Susthodisha is a community healthcare initiative by Behala Sumangala, a Public Charitable Trust registered in India and based in Behala, West Bengal.</p>
              <p>Built on the belief that access to healthcare is a fundamental part of an empowered community, Susthodisha works towards making essential healthcare services more accessible, affordable and inclusive.</p>
              <p>Our initiative focuses on reducing barriers to healthcare for individuals and families, particularly those from economically disadvantaged and socially vulnerable communities.</p>
              <p>From affordable doctor consultations and diagnostic services to eye care, cataract treatment support, physiotherapy and home healthcare assistance, Susthodisha aims to bring essential healthcare services closer to the people who need them.</p>
              <p className="font-semibold text-slate-800">Our belief is simple: Healthcare should be accessible to everyone, not determined by their economic circumstances.</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={onBookingClick} className="bg-primary text-white hover:bg-primary/90">Book appointment</Button>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white"><Link to="/services">Explore our services <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Our roots</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">The Story Behind Behala Sumangala</h2>
              <h3 className="mt-3 text-xl font-semibold text-primary">Building Stronger and Self-Sustaining Communities</h3>
              <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
                <p>The journey of Susthodisha begins with the vision and community development work of Behala Sumangala.</p>
                <p>Registered as a Public Charitable Trust in India, Sumangala has been working closely with vulnerable communities and socially marginalised populations in West Bengal since 2013.</p>
                <p>The organisation was established with a vision to transform underprivileged neighbourhoods and vulnerable settlements into more equitable, empowered and self-sustaining communities.</p>
                <p>Sumangala pioneered an Integrated Community Development Programme aimed at improving the living conditions of urban slums and underserved neighbourhoods.</p>
                <p>Rather than addressing individual challenges in isolation, the organisation adopted an integrated approach to community development, recognising that sustainable social progress requires access to education, healthcare, livelihoods, infrastructure and equal opportunities.</p>
                <p>Over the years, Sumangala has worked towards empowering individuals and families through initiatives that address their social and economic challenges.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Our healthcare journey</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">From Community Development to Community Healthcare: The Birth of Susthodisha</h2>
              <h3 className="mt-3 text-xl font-semibold text-primary">Turning Our Social Commitment into Accessible Healthcare</h3>
              <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
                <p>Through its extensive engagement with vulnerable communities, Behala Sumangala recognised that access to affordable and timely healthcare remains one of the important challenges faced by economically disadvantaged families.</p>
                <p>For many people, the cost of medical consultations, diagnostic investigations, eye treatment and other essential healthcare services can become a significant financial burden.</p>
                <p>In many cases, individuals postpone medical attention because healthcare facilities are inaccessible or unaffordable.</p>
                <p>Sumangala recognised that building empowered communities also requires building healthier communities.</p>
                <p>This understanding led to the establishment of Susthodisha – a dedicated community healthcare initiative by Behala Sumangala.</p>
                <p>Susthodisha was envisioned as a platform to bridge the gap between healthcare needs and accessible medical services, particularly for people who face financial and social barriers to receiving appropriate care.</p>
                <p>The initiative brings together affordable medical consultations, diagnostic support, eye care, cataract treatment assistance, rehabilitation services and other healthcare facilities under a community-focused approach.</p>
                <p>What began as a broader commitment to social development has evolved into a focused healthcare initiative working towards making quality healthcare more accessible to the people of West Bengal.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Our work</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">What Susthodisha Works Towards</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">Our healthcare initiative aims to make essential medical services more affordable, accessible and convenient for individuals and families.</p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {serviceHighlights.map(({ title, text, icon: Icon }) => (
                <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-primary"><Icon className="h-6 w-6" /></div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Healthcare with a community purpose</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Why Choose Susthodisha?</h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reasons.map((reason) => (
                <article key={reason.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{reason.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-primary"><Eye className="h-6 w-6" /></div>
              <h2 className="mt-5 text-2xl font-bold text-slate-900">Our Vision</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">To build healthier, inclusive and empowered communities where every individual has access to affordable healthcare, education, livelihood opportunities and the resources necessary to live with dignity.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-primary"><HeartHandshake className="h-6 w-6" /></div>
              <h2 className="mt-5 text-2xl font-bold text-slate-900">Our Mission</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">To make essential healthcare services accessible and affordable, particularly for economically disadvantaged and socially vulnerable populations, through community participation, healthcare partnerships and sustainable service delivery.</p>
            </article>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Our promise</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Our Commitment to the Community</h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
              <p>We believe that healthcare is not just about treating illnesses. It is about improving quality of life, protecting dignity and creating opportunities for individuals and families to lead healthier lives.</p>
              <p>Through Susthodisha, Behala Sumangala continues its journey of community development by extending its social mission into accessible healthcare.</p>
              <p>Our goal is to ensure that no individual is left behind because of financial limitations or lack of access to essential medical services.</p>
              <p className="font-semibold text-slate-800">Together, we are working towards healthier people and stronger communities.</p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Visit Susthodisha</h2>
            <p className="mt-4 text-lg font-semibold text-primary">Susthodisha – A Health Initiative by Behala Sumangala</p>
            <p className="mt-4 text-base leading-8 text-slate-600">Address: Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063.</p>
            <p className="mt-2 text-base text-slate-600">Phone: 82749 31260</p>
            <p className="mt-4 text-base leading-8 text-slate-600">Explore our healthcare services and connect with our team to understand how we can assist you.</p>
            <p className="mt-3 text-lg font-semibold text-slate-800">Care for the Community. Healthcare for Everyone.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Button onClick={onBookingClick} className="bg-primary text-white hover:bg-primary/90">Book appointment</Button>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white"><Link to="/services">Explore our services <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default AboutPage;
