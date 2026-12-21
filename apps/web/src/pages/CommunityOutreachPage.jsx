import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Eye,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  MapPin,
  Ribbon,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const impactStats = [
  { value: '200+', label: 'people reached at a community health camp' },
  { value: '527', label: 'people attended the free eye check-up camp' },
  { value: '262', label: 'people identified for free prescription glasses' },
  { value: '72', label: 'people recommended for cataract surgery' },
];

const initiatives = [
  {
    number: '01',
    icon: HeartPulse,
    eyebrow: 'Community health',
    title: 'Community Health Camp',
    date: '22 June',
    location: 'Local community',
    description:
      'Susthodisha, an initiative by Behala Sumangala, organised a free community health camp to bring essential healthcare services closer to local residents. Approximately 200 people participated in the camp.',
    highlights: [
      'ECG examinations and blood tests',
      'Free general health check-ups',
      'Eye examinations and other basic healthcare services',
    ],
    closing:
      'The initiative encouraged health awareness and early screening, while helping make essential medical services more accessible to people who may otherwise face barriers to care.',
  },
  {
    number: '02',
    icon: Eye,
    eyebrow: 'Accessible eye care',
    title: 'Free Eye Check-up Camp',
    date: '10 December 2023',
    location: 'Susthodisha Community Health Centre',
    description:
      'Behala Sumangala organised a free eye check-up camp under the Susthodisha initiative, giving community members access to eye examinations and medical guidance.',
    highlights: [
      '527 patients attended the camp and received eye examinations.',
      '262 patients were identified to receive free prescription eyeglasses.',
      '72 patients were recommended for cataract surgery, with arrangements planned for completely free treatment.',
    ],
    closing:
      'The camp helped identify people who needed further vision support and treatment, taking an important step towards reducing barriers to eye care.',
  },
  {
    number: '03',
    icon: GraduationCap,
    eyebrow: 'Education & care',
    title: 'Spreading Smiles Through Education & Community Care',
    date: 'Community support programme',
    location: 'Rakhal Chandra Sevashram, near the Sundarbans',
    description:
      'As part of its commitment to the wellbeing of underprivileged children, Behala Sumangala organised a day of interaction and support at Rakhal Chandra Sevashram.',
    highlights: [
      'Food packets distributed among the children.',
      'Educational kits provided with pencils, erasers, notebooks and other essential learning materials.',
      'Time spent with children to encourage learning, connection and a sense of belonging.',
    ],
    closing:
      'The programme brought moments of joy while supporting children’s learning journeys. We are grateful to the donors whose generosity helped make this initiative possible.',
  },
  {
    number: '04',
    icon: Ribbon,
    eyebrow: 'Dignity & recovery',
    title: 'Supporting Breast Cancer Survivors',
    date: 'Community support initiative',
    location: 'Saroj Gupta Cancer Centre & Research Institute, Kolkata',
    description:
      'Behala Sumangala organised a free distribution initiative for breast cancer survivors, providing breast prostheses (knockers) to women who have undergone breast surgery.',
    highlights: [
      'Free breast prostheses provided to breast cancer survivors.',
      'Support focused on comfort, confidence and dignity during recovery.',
      'An expression of solidarity and encouragement beyond medical treatment.',
    ],
    closing:
      'We believe recovery extends beyond treatment. Appropriate post-treatment support and emotional wellbeing matter too. Every survivor deserves care, confidence and the opportunity to live with dignity.',
  },
];

const galleryMoments = [
  { src: '/1.jpeg', alt: 'Susthodisha community health team assisting visitors' },
  { src: '/2.jpeg', alt: 'Community outreach activity' },
  { src: '/3.jpeg', alt: 'Community support programme' },
  { src: '/6.jpeg', alt: 'Healthcare consultation during a community programme' },
];

export default function CommunityOutreachPage() {
  return (
    <>
      <Helmet>
        <title>Community Outreach | Susthodisha</title>
        <meta
          name="description"
          content="Discover Susthodisha and Behala Sumangala community initiatives in accessible healthcare, eye care, education and survivor support."
        />
      </Helmet>

      <main className="pt-16 sm:pt-[4.5rem] lg:pt-20">
        <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-sky-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-primary">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Beyond healthcare • Together for healthier communities
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
                Community Outreach
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 md:text-xl">
                At Susthodisha, a health initiative by Behala Sumangala, we believe that
                meaningful care reaches beyond the clinic. Through community health camps,
                accessible eye care, educational support and survivor assistance, we work
                to make care more inclusive, compassionate and accessible.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="bg-primary text-white hover:bg-primary/90">
                  <Link to="/gallery">
                    Explore our gallery <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/#contact">Get in touch</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-white py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Our impact
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
                Every initiative makes a difference
              </h2>
              <p className="mt-3 leading-relaxed text-slate-600">
                A snapshot of the reach and support delivered through our documented
                community health initiatives.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {impactStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Our initiatives
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Care that reaches the community
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                From preventive healthcare to education and compassionate support, these
                initiatives reflect our commitment to people and their wellbeing.
              </p>
            </div>

            <div className="space-y-6">
              {initiatives.map((initiative) => {
                const Icon = initiative.icon;
                return (
                  <article
                    key={initiative.number}
                    className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="grid gap-0 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)]">
                      <div className="bg-gradient-to-br from-rose-50 to-white p-7 md:p-9">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold tracking-[0.16em] text-primary">
                            {initiative.number}
                          </span>
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-primary">
                            <Icon className="h-6 w-6" />
                          </div>
                        </div>
                        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                          {initiative.eyebrow}
                        </p>
                        <h3 className="mt-2 text-2xl font-bold leading-tight text-slate-900">
                          {initiative.title}
                        </h3>
                        <div className="mt-6 space-y-3 text-sm text-slate-600">
                          <p className="flex items-start gap-2">
                            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span>{initiative.date}</span>
                          </p>
                          <p className="flex items-start gap-2">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span>{initiative.location}</span>
                          </p>
                        </div>
                      </div>

                      <div className="p-7 md:p-9">
                        <p className="leading-7 text-slate-600">{initiative.description}</p>
                        <ul className="mt-6 space-y-3">
                          {initiative.highlights.map((highlight) => (
                            <li key={highlight} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-6 border-t border-slate-100 pt-5 text-sm leading-7 text-slate-600">
                          {initiative.closing}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                  In pictures
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
                  Moments from our outreach
                </h2>
                <p className="mt-3 leading-relaxed text-slate-600">
                  A glimpse of the people, participation and community spirit behind our work.
                </p>
              </div>
              <Button asChild variant="outline" className="w-fit">
                <Link to="/gallery">
                  View all photos <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {galleryMoments.map((photo) => (
                <div key={photo.src} className="overflow-hidden rounded-2xl bg-slate-100">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-60 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-900 py-14 text-white md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-rose-300">
                <Users className="h-5 w-5" />
                <p className="text-sm font-semibold uppercase tracking-[0.16em]">
                  Be part of the change
                </p>
              </div>
              <h2 className="mt-3 text-2xl font-bold md:text-3xl">
                Together, we can build healthier, more supported communities.
              </h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                We are grateful to the donors, volunteers, medical professionals and
                partners whose time, care and contributions help make these initiatives possible.
              </p>
            </div>
            <Button asChild className="w-fit bg-primary text-white hover:bg-primary/90">
              <Link to="/#contact">Connect with us <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
