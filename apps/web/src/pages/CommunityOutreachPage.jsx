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
    title: 'Community Health Camp – Reaching 200+ People with Essential Healthcare',
    date: '22nd June',
    location: 'Local community',
    content: [
      {
        type: 'paragraph',
        text: 'On 22nd June, Susthodisha, an initiative by Behala Sumangala, organised a free community health camp, bringing essential healthcare services closer to local residents. The camp witnessed enthusiastic participation from approximately 200 people.',
      },
      {
        type: 'paragraph',
        text: 'The initiative offered a range of essential healthcare services, including:',
      },
      {
        type: 'list',
        items: [
          'ECG examinations',
          'Blood tests',
          'Free general health check-ups',
          'Eye examinations',
          'Other basic healthcare services',
        ],
      },
      {
        type: 'paragraph',
        text: "The encouraging participation reflected the community's need for accessible and affordable healthcare facilities.",
      },
      {
        type: 'paragraph',
        text: 'Through this initiative, our aim was to promote health awareness, encourage early health screening and make essential medical services available to people who may otherwise face difficulties accessing them.',
      },
      {
        type: 'paragraph',
        text: 'The successful completion of this camp strengthened our commitment to community healthcare and reinforced our belief that preventive healthcare should be accessible to everyone.',
      },
      {
        type: 'paragraph',
        text: 'Together, we can reach more people, create greater awareness and build healthier communities.',
      },
      {
        type: 'credit',
        text: 'Organised by Susthodisha – A Health Initiative by Behalasumangala',
      },
    ],
  },
  {
    number: '02',
    icon: Eye,
    eyebrow: 'Accessible eye care',
    title: 'Free Eye Check-up Camp – Bringing Better Vision to the Community',
    date: '10th December 2023',
    location: 'Susthodisha Community Health Centre',
    content: [
      {
        type: 'paragraph',
        text: 'In an effort to make essential eye care accessible to underserved communities, Behala Sumangala organised a free eye check-up camp at its Community Health Centre under the Susthodisha initiative on 10th December 2023.',
      },
      {
        type: 'paragraph',
        text: 'The camp received an overwhelming response, with approximately 527 patients participating and receiving eye examinations and medical guidance.',
      },
      {
        type: 'paragraph',
        text: 'The screening initiative identified individuals requiring further vision support and treatment:',
      },
      {
        type: 'list',
        items: [
          '527 patients attended the free eye check-up camp.',
          '262 patients were identified to receive free prescription eyeglasses.',
          '72 patients were recommended for cataract surgery, with arrangements planned for completely free treatment.',
        ],
      },
      {
        type: 'paragraph',
        text: 'This initiative was an important step towards reducing barriers to eye care and helping individuals access the treatment and vision support they need.',
      },
      {
        type: 'paragraph',
        text: 'We extend our heartfelt gratitude to all our donors, volunteers, medical professionals and partners whose valuable contributions made this initiative possible.',
      },
      {
        type: 'paragraph',
        text: 'At Susthodisha, we believe that access to better vision should not be limited by financial circumstances. We remain committed to bringing affordable and accessible eye care closer to the communities that need it most.',
      },
      {
        type: 'paragraph',
        text: 'Together, we can make better vision and healthier communities a reality.',
      },
      {
        type: 'credit',
        text: 'An initiative by Susthodisha – Behala Sumangala.',
      },
    ],
  },
  {
    number: '03',
    icon: GraduationCap,
    eyebrow: 'Education & care',
    title: 'Spreading Smiles Through Education & Community Care',
    date: 'Community support programme',
    location: 'Rakhal Chandra Sevashram, Near Sundarbans',
    content: [
      {
        type: 'paragraph',
        text: 'As part of its ongoing commitment to community development and the wellbeing of underprivileged children, Behala Sumangala organised a special day of interaction and support at Rakhal Chandra Sevashram, near the Sundarbans.',
      },
      {
        type: 'paragraph',
        text: 'The initiative brought our team together with the children for a day filled with smiles, excitement and meaningful interactions.',
      },
      {
        type: 'paragraph',
        text: 'During the programme, food packets and educational kits containing essential stationery items such as pencils, erasers, notebooks and other learning materials were distributed among the children.',
      },
      {
        type: 'paragraph',
        text: "The children's enthusiasm and happiness made the day truly memorable for our team. Beyond distributing essential supplies, the initiative was an opportunity to spend quality time with the children, encourage their learning journey and create moments of joy and belonging.",
      },
      {
        type: 'paragraph',
        text: 'We sincerely thank our donors for their generous contributions and continued support in making such initiatives possible.',
      },
      {
        type: 'paragraph',
        text: 'Their encouragement strengthens our commitment to reaching more children and communities through education, care and meaningful social development programmes.',
      },
      {
        type: 'paragraph',
        text: 'Together, we can create opportunities, nurture young minds and build a brighter future for every child.',
      },
      {
        type: 'credit',
        text: 'An initiative by Behala Sumangala.',
      },
    ],
  },
  {
    number: '04',
    icon: Ribbon,
    eyebrow: 'Dignity & recovery',
    title: 'Supporting Breast Cancer Survivors – A Gesture of Care, Dignity & Confidence',
    date: 'Community support initiative',
    location: 'Saroj Gupta Cancer Centre & Research Institute, Kolkata',
    content: [
      {
        type: 'paragraph',
        text: 'As part of our commitment to compassionate healthcare and community wellbeing, Behala Sumangala organised a free distribution initiative for breast cancer survivors at Saroj Gupta Cancer Centre & Research Institute.',
      },
      {
        type: 'paragraph',
        text: 'The initiative focused on providing free breast prostheses (knockers) to breast cancer survivors, helping women who have undergone breast surgery access additional physical and emotional support during their recovery journey.',
      },
      {
        type: 'paragraph',
        text: 'Beyond the distribution of these essential support products, the initiative was a meaningful expression of solidarity, dignity and encouragement for women who have faced the challenges of breast cancer.',
      },
      {
        type: 'paragraph',
        text: 'We believe that recovery extends beyond medical treatment. Access to appropriate post-treatment support, self-confidence and emotional wellbeing are equally important aspects of a survivor\'s journey.',
      },
      {
        type: 'paragraph',
        text: 'We sincerely thank everyone who contributed their time, resources and support to make this initiative possible.',
      },
      {
        type: 'paragraph',
        text: 'At Behala Sumangala and Susthodisha, we remain committed to supporting individuals with compassion, respect and dignity, and to creating a community where no one feels alone in their healthcare journey.',
      },
      {
        type: 'paragraph',
        text: 'Because every survivor deserves care, confidence and the opportunity to embrace life with dignity.',
      },
      {
        type: 'credit',
        text: 'An initiative by Behala Sumangala, reflecting our commitment to inclusive healthcare and community support.',
      },
    ],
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
                        <div className="space-y-5 text-base leading-7 text-slate-600">
                          {initiative.content.map((item, contentIndex) => {
                            if (item.type === 'list') {
                              return (
                                <ul key={contentIndex} className="space-y-3">
                                  {item.items.map((entry) => (
                                    <li key={entry} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                                      <span>{entry}</span>
                                    </li>
                                  ))}
                                </ul>
                              );
                            }

                            if (item.type === 'credit') {
                              return (
                                <p
                                  key={contentIndex}
                                  className="border-t border-slate-100 pt-5 text-sm font-semibold leading-6 text-slate-700"
                                >
                                  {item.text}
                                </p>
                              );
                            }

                            return <p key={contentIndex}>{item.text}</p>;
                          })}
                        </div>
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
