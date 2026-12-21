import React from 'react';
import { Helmet } from 'react-helmet';
import { ArrowRight, BookOpen, CalendarDays, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogs } from '@/data/blogs';

export default function BlogsPage() {
  return (
    <>
      <Helmet>
        <title>Blogs & Community Stories | Susthodisha</title>
        <meta name="description" content="Read community healthcare stories, eye-care initiatives and social impact updates from Susthodisha and Behala Sumangala." />
      </Helmet>
      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Health information & guidance</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">Health articles for our community</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">Explore practical health information prepared for our community, covering eye care, physiotherapy, preventive health screening and home nursing. Read each complete article to understand the topic and learn how to contact Susthodisha.</p>
            <div className="mt-8 flex items-center gap-3 text-sm font-medium text-slate-600"><BookOpen className="h-5 w-5 text-primary" /> {blogs.length} articles</div>
          </div>
        </section>
        <section className="py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-2 lg:px-8">
            {blogs.map((blog, index) => (
              <article key={blog.slug} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative flex min-h-40 items-end overflow-hidden bg-gradient-to-br from-rose-100 via-rose-50 to-sky-100 p-7">
                  <span className="absolute right-6 top-4 text-7xl font-black text-rose-200/70">0{index + 1}</span>
                  <span className="relative inline-flex rounded-full border border-white/80 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">{blog.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                    {blog.date && <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" />{blog.date}</span>}
                    <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />{blog.location}</span>
                  </div>
                  <h2 className="mt-5 text-2xl font-bold leading-snug text-slate-900">{blog.title}</h2>
                  <p className="mt-4 flex-1 leading-relaxed text-slate-600">{blog.excerpt}</p>
                  <Link to={`/blogs/${blog.slug}`} className="mt-7 inline-flex w-fit items-center gap-2 font-semibold text-primary transition hover:gap-3">Read full article <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
