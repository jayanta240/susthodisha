import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { Button } from '@/components/ui/button';

const activities = [
  { src: '/1.jpeg', alt: 'Susthodisha community health team assisting visitors', title: 'Community health support', text: 'Connecting people with healthcare information and support.' },
  { src: '/2.jpeg', alt: 'Community outreach activity at a health camp', title: 'Outreach activities', text: 'Taking health support and information closer to local communities.' },
  { src: '/3.jpeg', alt: 'Healthcare team supporting children and families', title: 'Care for families', text: 'Supporting individuals and families through community-focused activities.' },
  { src: '/6.jpeg', alt: 'Healthcare consultation during a community programme', title: 'Health consultations', text: 'Helping visitors connect with healthcare guidance.' }
];

export default function CommunityOutreachPage() {
  return (
    <>
      <Helmet>
        <title>Community Outreach | Susthodisha</title>
        <meta name="description" content="Explore Susthodisha community outreach activities and health initiatives." />
      </Helmet>
      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-primary"><HeartHandshake className="h-6 w-6" /></div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Beyond the clinic</p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">Community Outreach</h1>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">Our community outreach page brings together moments from health camps, consultations and activities involving the Susthodisha team. We believe accessible healthcare starts with connecting with people where they are.</p>
              <Button asChild className="mt-8 bg-primary text-white hover:bg-primary/90"><Link to="/gallery">Explore the gallery <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl"><h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Reaching out to our community</h2><p className="mt-4 leading-relaxed text-slate-600">A look at community-facing activities and healthcare support initiatives.</p></div>
            <div className="grid gap-8 sm:grid-cols-2">
              {activities.map((item) => <article key={item.src} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200"><img src={item.src} alt={item.alt} loading="lazy" className="h-64 w-full object-cover sm:h-72" /><div className="p-6"><h3 className="text-xl font-semibold text-slate-900">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p></div></article>)}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
