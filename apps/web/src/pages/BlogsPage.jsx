import React from 'react';
import { Helmet } from 'react-helmet';
import { BookOpen, HeartPulse } from 'lucide-react';

export default function BlogsPage() {
  return (
    <>
      <Helmet><title>Blogs | Susthodisha</title><meta name="description" content="Read health information and updates from Susthodisha." /></Helmet>
      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-14 md:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Health knowledge and updates</p><h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">Blogs</h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">Helpful health information, educational articles and updates from Susthodisha will be shared here.</p></div></section>
        <section className="py-20 md:py-28"><div className="mx-auto max-w-3xl px-4 text-center sm:px-6"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-primary"><BookOpen className="h-8 w-8" /></div><h2 className="mt-6 text-2xl font-bold text-slate-900 md:text-3xl">Articles are coming soon</h2><p className="mt-4 leading-relaxed text-slate-600">We are preparing useful articles and updates for our visitors. Please check back soon.</p><div className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2 text-sm text-slate-600"><HeartPulse className="h-4 w-4 text-primary" /> Health information from Susthodisha</div></div></section>
      </div>
    </>
  );
}
