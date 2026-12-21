import React from 'react';
import { Helmet } from 'react-helmet';
import { ArrowLeft, CalendarDays, MapPin, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { blogs } from '@/data/blogs';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return (
      <div className="min-h-[60vh] px-4 pt-32 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Story not found</h1>
        <Link to="/blogs" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary"><ArrowLeft className="h-4 w-4" /> Back to all stories</Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{blog.title} | Susthodisha</title>
        <meta name="description" content={blog.excerpt} />
        <link rel="canonical" href={`https://susthodisha.com/blogs/${blog.slug}`} />
      </Helmet>
      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <header className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-14 md:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link to="/blogs" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4" /> All stories</Link>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-primary">{blog.category}</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">{blog.title}</h1>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
              {blog.date && <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" />{blog.date}</span>}
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />{blog.location}</span>
            </div>
          </div>
        </header>
        <main className="py-12 md:py-16">
          <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <p className="mb-9 border-l-4 border-primary pl-5 text-xl leading-relaxed text-slate-700">{blog.excerpt}</p>
            <div className="space-y-6 text-[1.05rem] leading-8 text-slate-700">
              {blog.paragraphs.map((block, index) => {
                if (block.type === 'list') {
                  return <ul key={index} className="list-disc space-y-2 pl-7 marker:text-primary">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
                }
                if (block.type === 'note') {
                  return <p key={index} className="rounded-2xl bg-rose-50 p-5 text-base font-semibold text-slate-800">{block.text}</p>;
                }
                return <p key={index}>{block.text}</p>;
              })}
            </div>
            <div className="mt-12 rounded-3xl bg-slate-50 p-7 md:p-9">
              <h2 className="text-2xl font-bold text-slate-900">Connect with Susthodisha</h2>
              <p className="mt-3 leading-relaxed text-slate-600">For information about our healthcare services and community initiatives, contact our team.</p>
              <a href="tel:+918274931260" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:opacity-90"><Phone className="h-4 w-4" /> Call 82749 31260</a>
            </div>
            <Link to="/blogs" className="mt-10 inline-flex items-center gap-2 font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4" /> Back to all stories</Link>
          </article>
        </main>
      </div>
    </>
  );
}
