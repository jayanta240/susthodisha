import React from 'react';
import { Helmet } from 'react-helmet';
import { ArrowLeft, CalendarDays, MapPin, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { blogs } from '@/data/blogs';

function renderInline(text) {
  return text.split(/(\*\*.*?\*\*)/g).map((part, index) => (
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={index} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>
      : part
  ));
}

function parseArticle(content) {
  const lines = content.split(/\r?\n/);
  const blocks = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', text: line.slice(3) });
      index += 1;
      continue;
    }

    if (line.startsWith('### ')) {
      blocks.push({ type: 'h3', text: line.slice(4) });
      index += 1;
      continue;
    }

    if (line.startsWith('|')) {
      const rows = [];
      while (index < lines.length && lines[index].trim().startsWith('|')) {
        const cells = lines[index].trim().split('|').slice(1, -1).map((cell) => cell.trim());
        if (!cells.every((cell) => /^:?-{3,}:?$/.test(cell))) rows.push(cells);
        index += 1;
      }
      if (rows.length) blocks.push({ type: 'table', rows });
      continue;
    }

    if (line.startsWith('- ')) {
      const items = [];
      while (index < lines.length && lines[index].trim().startsWith('- ')) {
        items.push(lines[index].trim().slice(2));
        index += 1;
      }
      blocks.push({ type: 'list', items });
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !lines[index].trim().startsWith('# ') && !lines[index].trim().startsWith('## ') && !lines[index].trim().startsWith('### ') && !lines[index].trim().startsWith('- ') && !lines[index].trim().startsWith('|')) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: 'p', text: paragraph.join(' ') });
  }

  return blocks;
}

export default function BlogDetailPage() {
  const { slug } = useParams();
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return (
      <div className="min-h-[60vh] px-4 pt-32 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Article not found</h1>
        <Link to="/blogs" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary"><ArrowLeft className="h-4 w-4" /> Back to all articles</Link>
      </div>
    );
  }

  const blocks = parseArticle(blog.content);

  return (
    <>
      <Helmet>
        <title>{blog.title} | Susthodisha</title>
        <meta name="description" content={blog.excerpt} />
        <meta property="og:title" content={blog.title} />
        <meta property="og:description" content={blog.excerpt} />
        <link rel="canonical" href={`https://susthodisha.com/blogs/${blog.slug}`} />
      </Helmet>
      <div className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <header className="bg-gradient-to-br from-rose-50 via-white to-sky-50 py-14 md:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link to="/blogs" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4" /> All articles</Link>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-primary">{blog.category}</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">{blog.title}</h1>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />{blog.location}</span>
            </div>
          </div>
        </header>
        <main className="py-12 md:py-16">
          <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <p className="mb-9 border-l-4 border-primary pl-5 text-xl leading-relaxed text-slate-700">{blog.excerpt}</p>
            <div className="space-y-6 text-[1.05rem] leading-8 text-slate-700">
              {blocks.map((block, index) => {
                if (block.type === 'h2') {
                  return <h2 key={index} className="!mb-1 !mt-12 text-2xl font-bold leading-tight tracking-tight text-slate-900 md:text-3xl">{block.text}</h2>;
                }
                if (block.type === 'h3') {
                  return <h3 key={index} className="!mb-0 !mt-8 text-xl font-bold leading-snug text-slate-900">{block.text}</h3>;
                }
                if (block.type === 'list') {
                  return <ul key={index} className="list-disc space-y-2 pl-7 marker:text-primary">{block.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}</ul>;
                }
                if (block.type === 'table') {
                  return (
                    <div key={index} className="my-8 overflow-x-auto rounded-2xl border border-slate-200">
                      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                        <thead className="bg-rose-50 text-slate-900">
                          <tr>{block.rows[0].map((cell, cellIndex) => <th key={cellIndex} className="border-b border-slate-200 px-5 py-4 font-semibold">{cell}</th>)}</tr>
                        </thead>
                        <tbody>
                          {block.rows.slice(1).map((row, rowIndex) => (
                            <tr key={rowIndex} className="odd:bg-white even:bg-slate-50">
                              {row.map((cell, cellIndex) => <td key={cellIndex} className="border-b border-slate-100 px-5 py-4 align-top">{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                return <p key={index}>{renderInline(block.text)}</p>;
              })}
            </div>
            <div className="mt-14 rounded-3xl bg-slate-50 p-7 md:p-9">
              <h2 className="text-2xl font-bold text-slate-900">Connect with Susthodisha</h2>
              <p className="mt-3 leading-relaxed text-slate-600">For information about our healthcare services and community initiatives, contact our team.</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063.</p>
              <a href="tel:+918274931260" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:opacity-90"><Phone className="h-4 w-4" /> Call 82749 31260</a>
            </div>
            <Link to="/blogs" className="mt-10 inline-flex items-center gap-2 font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4" /> Back to all articles</Link>
          </article>
        </main>
      </div>
    </>
  );
}
