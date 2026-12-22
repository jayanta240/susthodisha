import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, X, Send, MessageCircle, CalendarDays, ArrowUpRight, Sparkles, ChevronDown } from 'lucide-react';
import { services } from '@/data/services.js';
import { blogs } from '@/data/blogs.js';

const QUICK_QUESTIONS = [
  'What services do you provide?',
  'Tell me about cataract surgery',
  'What are your community initiatives?',
  'How can I book an appointment?'
];

const CONTACT = {
  phones: ['+91 82749 31260', '+91 98315 48260'],
  email: 'admin@susthodisha.com',
  address: 'Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063, West Bengal, India.',
  areas: ['Thakurpukur', 'Pora Aswathatola', 'Shivaji Colony', 'Purba Barisha', 'Barisha', 'Sakherbazar', 'Behala', 'Joka', 'Haridevpur', 'Sarsuna', 'Parnasree'],
  whatsapp: 'https://chat.whatsapp.com/CzN6OqYfasGIypazZCBq6c?s=cl&p=a&iam=2'
};

const SPECIALTIES = [
  'Eye Specialist / Retina / Surgeon',
  'Medicine',
  'Dermatologist',
  'Orthopaedic',
  'Gynaecologist',
  'Child Specialist'
];

const PAGE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About Susthodisha', to: '/about' },
  { label: 'Community Outreach', to: '/community-outreach' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Privacy Policy', to: '/privacy-policy' }
];

const COMMUNITY_FACTS = [
  'Susthodisha is a health initiative by Behala Sumangala, a Public Charitable Trust.',
  'A community health camp held on 22 June reached approximately 200 people and included ECG examinations, blood tests, free general health check-ups and eye examinations.',
  'A free eye check-up camp held on 10 December 2023 was attended by approximately 527 people. 262 people were identified for free prescription glasses and 72 people were recommended for cataract surgery with arrangements planned for free treatment.',
  'A community programme at Rakhal Chandra Sevashram near the Sundarbans distributed food packets and educational kits containing stationery to children.',
  'A support initiative at Saroj Gupta Cancer Centre & Research Institute provided free breast prostheses to breast cancer survivors.'
];

function normalize(value = '') {
  return value.toLowerCase().replace(/[^a-z0-9₹]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function tokens(value = '') {
  return normalize(value).split(' ').filter((word) => word.length > 2);
}

function scoreText(question, candidate) {
  const qTokens = [...new Set(tokens(question))];
  const text = normalize(candidate);
  if (!qTokens.length || !text) return 0;
  let score = 0;
  qTokens.forEach((token) => {
    if (text.includes(token)) score += token.length > 6 ? 3 : 2;
  });
  const q = normalize(question);
  if (q && text.includes(q)) score += 8;
  return score;
}

function serviceSearchText(service) {
  const sections = (service.sections || []).map((section) => [
    section.heading,
    ...(section.paragraphs || []),
    ...(section.points || []),
    ...(section.items || []).flatMap((item) => [item.title, item.body, item.after, ...(item.points || [])])
  ].filter(Boolean).join(' ')).join(' ');
  const faqs = (service.faqs || []).flat().join(' ');
  return [service.title, service.pageTitle, ...(service.intro || []), service.tagline, sections, faqs, service.areasHeading, service.areasIntro, service.areasOutro].filter(Boolean).join(' ');
}

function buildKnowledgeMatches(question) {
  const matches = [];

  services.forEach((service) => {
    const faqMatches = (service.faqs || []).map(([q, a]) => ({
      score: scoreText(question, q + ' ' + a) + 5,
      title: q,
      text: a,
      link: { label: 'Read ' + service.title + ' details', to: '/services/' + service.slug }
    }));
    const sections = (service.sections || []).flatMap((section) => {
      const chunks = [
        ...(section.paragraphs || []).map((text) => ({ title: section.heading, text })),
        ...(section.points || []).map((text) => ({ title: section.heading, text })),
        ...(section.items || []).flatMap((item) => [
          { title: item.title, text: item.body },
          ...(item.points || []).map((text) => ({ title: item.title, text })),
          ...(item.after ? [{ title: item.title, text: item.after }] : [])
        ])
      ];
      return chunks.map((chunk) => ({
        ...chunk,
        score: scoreText(question, service.title + ' ' + section.heading + ' ' + chunk.title + ' ' + chunk.text)
      }));
    });

    const bestFaq = faqMatches.sort((a, b) => b.score - a.score)[0];
    const bestSection = sections.sort((a, b) => b.score - a.score)[0];
    const intro = (service.intro || []).map((text) => ({
      title: service.title,
      text,
      score: scoreText(question, service.title + ' ' + text)
    })).sort((a, b) => b.score - a.score)[0];

    const candidates = [bestFaq, bestSection, intro].filter(Boolean).sort((a, b) => b.score - a.score);
    if (candidates[0]?.score > 0) {
      matches.push({
        type: 'service',
        score: candidates[0].score + scoreText(question, service.title),
        title: service.title,
        text: candidates[0].text,
        link: { label: 'Explore ' + service.title, to: '/services/' + service.slug }
      });
    }
  });

  blogs.forEach((blog) => {
    const contentBlocks = (blog.content || '').split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
    const bestBlock = contentBlocks
      .map((block) => ({ text: block.replace(/^#+\s*/, '').replace(/\n/g, ' '), score: scoreText(question, blog.title + ' ' + blog.category + ' ' + block) }))
      .sort((a, b) => b.score - a.score)[0];
    const score = scoreText(question, blog.title + ' ' + blog.category + ' ' + blog.excerpt + ' ' + (bestBlock?.text || ''));
    if (score > 0) matches.push({
      type: 'blog',
      score,
      title: blog.title,
      text: bestBlock?.text || blog.excerpt,
      link: { label: 'Read the full article', to: '/blogs/' + blog.slug }
    });
  });

  COMMUNITY_FACTS.forEach((fact) => {
    const score = scoreText(question, fact);
    if (score > 0) matches.push({ type: 'community', score, title: 'Community outreach', text: fact, link: { label: 'Explore Community Outreach', to: '/community-outreach' } });
  });

  return matches.sort((a, b) => b.score - a.score);
}

function getAnswer(question) {
  const q = normalize(question);
  if (!q) return { title: 'How can I help?', text: 'Type a question about Susthodisha, its healthcare services, community initiatives, articles, appointments or contact information.' };

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)$/.test(q)) {
    return { title: 'Welcome to Susthodisha', text: 'Hello! I can help you explore the information published on our website. Ask me about healthcare services, specialities, community programmes, blog articles, appointments or clinic details.', links: PAGE_LINKS.slice(1, 5) };
  }

  if (/(emergency|urgent|chest pain|stroke|severe pain|accident|breathing difficulty)/.test(q)) {
    return { title: 'Medical emergency', text: 'If this may be a medical emergency, contact local emergency services or go to the nearest emergency department immediately. The Susthodisha website assistant is not an emergency service.' };
  }

  if (/(appointment|book|booking|consultation slot)/.test(q)) {
    return {
      title: 'Book an appointment',
      text: 'You can request an appointment using the “Book appointment” button on the website or contact the clinic directly. The team can confirm the doctor, service availability and appointment timing.',
      bullets: ['Call: ' + CONTACT.phones[0], 'Alternative number: ' + CONTACT.phones[1], 'Email: ' + CONTACT.email],
      action: 'booking',
      link: { label: 'Explore healthcare services', to: '/services' }
    };
  }

  if (/(where|address|location|reach|directions|located|clinic address)/.test(q)) {
    return {
      title: 'Clinic location',
      text: CONTACT.address,
      bullets: ['Nearby areas served: ' + CONTACT.areas.join(', '), 'Phone: ' + CONTACT.phones[0]],
      link: { label: 'View website and contact information', to: '/#contact' }
    };
  }

  if (/(phone|call|contact number|mobile number|email|mail|whatsapp|contact details)/.test(q)) {
    return {
      title: 'Contact Susthodisha',
      text: 'You can contact the Susthodisha team through the following channels:',
      bullets: ['Phone: ' + CONTACT.phones.join(' / '), 'Email: ' + CONTACT.email, 'WhatsApp: use the Join WhatsApp link on the website.'],
      link: { label: 'Go to Contact section', to: '/#contact' }
    };
  }

  if (/(timing|opening|open|closing|hours|working hours)/.test(q)) {
    return { title: 'Clinic timings', text: 'Confirmed clinic opening hours are not currently published on the website. Please call ' + CONTACT.phones[0] + ' before visiting to confirm the latest timings.' };
  }

  if (/(specialit|doctor|doctors|specialist|surgeon)/.test(q)) {
    return {
      title: 'Medical specialities',
      text: 'The website lists the following medical specialities:',
      bullets: SPECIALTIES,
      footer: 'Doctor names, schedules and availability can change. Please contact ' + CONTACT.phones[0] + ' to confirm current details.'
    };
  }

  if (/(all services|list.*services|services list|what services|what are (the|your|all)? ?services|which services|services do you provide|services are available|tell me .*services|about your services|show.*services|every service|what do you offer|what does susthodisha offer|facilities do you provide|what are (the|your)? ?facilities|what do you provide)/.test(q) ||
      /\b(what|which|show|list|tell me about)\b.*\b(services?|facilities|offerings)\b/.test(q) ||
      /^(services|service|facilities|offerings)$/.test(q)) {
    return {
      title: 'Healthcare services at Susthodisha',
      text: 'Susthodisha provides a range of healthcare services. Select a service to explore its scope, details and frequently asked questions.',
      links: services.map((service) => ({
        label: service.title,
        to: '/services/' + service.slug,
        description: service.intro?.[0] || service.pageTitle
      }))
    };
  }

  if (/(about|who are you|who is susthodisha|organisation|organization|behala sumangala|trust)/.test(q)) {
    return {
      title: 'About Susthodisha',
      text: 'Susthodisha is a community healthcare initiative by Behala Sumangala, a Public Charitable Trust registered in India and based in West Bengal. Its mission is to make essential healthcare more accessible, affordable and inclusive, particularly for individuals and families who face barriers to care.',
      bullets: ['Community-centred healthcare', 'Affordable medical and diagnostic services', 'Eye care and cataract treatment support', 'Healthcare assistance for individuals and families'],
      link: { label: 'Read About Susthodisha', to: '/about' }
    };
  }

  if (/(community|outreach|health camp|camp activity|education|breast cancer|prosthes|survivor)/.test(q)) {
    const relevant = buildKnowledgeMatches(question).filter((item) => item.type === 'community').slice(0, 3);
    return {
      title: 'Community outreach initiatives',
      text: 'Susthodisha and Behala Sumangala support community wellbeing through healthcare camps, eye-care access, educational support and compassionate assistance.',
      bullets: relevant.length ? relevant.map((item) => item.text) : COMMUNITY_FACTS,
      link: { label: 'View all community initiatives', to: '/community-outreach' }
    };
  }

  if (/(gallery|photos|photographs|pictures|images)/.test(q)) {
    return { title: 'Susthodisha gallery', text: 'The Gallery brings together photographs of the clinic, healthcare activities, the team and community initiatives.', link: { label: 'Open Gallery', to: '/gallery' } };
  }

  if (/(privacy|personal information|data protection|confidential|policy)/.test(q)) {
    return { title: 'Privacy and personal information', text: 'The Privacy Policy explains the information Susthodisha may collect, why it is used, how healthcare and contact information is handled, and how individuals can raise privacy-related questions. For specific concerns, email ' + CONTACT.email + '.', link: { label: 'Read the Privacy Policy', to: '/privacy-policy' } };
  }

  if (/(blog|blogs|article|articles|health tips|updates)/.test(q)) {
    return {
      title: 'Health articles and blogs',
      text: 'The Blogs section contains educational articles on healthcare topics. You can browse the published articles below:',
      links: blogs.map((blog) => ({ label: blog.title, to: '/blogs/' + blog.slug, description: blog.excerpt }))
    };
  }

  if (/(price|cost|charge|fee|discount|offer|₹|rupee)/.test(q)) {
    return {
      title: 'Published offers and pricing information',
      text: 'The homepage currently highlights these offers:',
      bullets: ['Eye consultation from ₹100', '40% off pathology and imaging tests', 'Eyeglasses starting from ₹500', 'Free cataract surgery programme for eligible patients'],
      footer: 'Prices, eligibility and service availability may vary. Contact ' + CONTACT.phones[0] + ' to confirm the current details.'
    };
  }

  if (/(medical advice|diagnos|symptom|medicine dose|dosage|treatment for)/.test(q)) {
    return { title: 'Medical guidance', text: 'I can explain the healthcare services and educational information published on the Susthodisha website, but I cannot diagnose symptoms, prescribe medicines or recommend an individual treatment. Please consult a qualified clinician.' };
  }

  const matches = buildKnowledgeMatches(question);
  if (matches.length && matches[0].score >= 4) {
    const best = matches[0];
    const related = matches.slice(1).filter((item) => item.type === best.type && item.score >= Math.max(3, best.score * 0.55)).slice(0, 3);
    return {
      title: best.title,
      text: best.text,
      bullets: related.map((item) => item.text),
      link: best.link,
      footer: 'This answer is based on information published on the Susthodisha website. Contact the clinic to confirm current availability or details.'
    };
  }

  return {
    title: 'I couldn’t find a confirmed answer',
    text: 'I searched the website information available to me but could not find a reliable answer to that question. I don’t want to guess. You can browse the website sections or contact the clinic directly.',
    links: PAGE_LINKS,
    footer: 'Phone: ' + CONTACT.phones[0] + ' • Email: ' + CONTACT.email
  };
}

function AssistantMessage({ message, onBookingClick, closeChat }) {
  return (
    <div className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
      <div className={message.role === 'user'
        ? 'max-w-[88%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-sm leading-relaxed text-white'
        : 'max-w-[97%] rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-4 text-sm leading-relaxed text-slate-700 shadow-sm'}>
        {message.role === 'assistant' && message.title && <h3 className="mb-2 text-sm font-bold text-slate-900">{message.title}</h3>}
        <p className="whitespace-pre-line">{message.text}</p>
        {message.bullets?.length > 0 && (
          <ul className="mt-3 space-y-2">
            {message.bullets.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
        {message.links?.length > 0 && (
          <div className="mt-3 space-y-2.5">
            {message.links.map((item) => (
              <div key={item.to}>
                <Link to={item.to} onClick={closeChat} className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
                  {item.label}<ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                {item.description && <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{item.description}</p>}
              </div>
            ))}
          </div>
        )}
        {message.link && (
          <Link to={message.link.to} onClick={closeChat} className="mt-3 inline-flex items-center gap-1 font-semibold text-primary hover:underline">
            {message.link.label}<ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
        {message.footer && <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs leading-relaxed text-slate-500">{message.footer}</p>}
        {message.action === 'booking' && (
          <button type="button" onClick={() => { closeChat(); onBookingClick?.(); }} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary/90">
            <CalendarDays className="h-4 w-4" /> Book appointment
          </button>
        )}
      </div>
    </div>
  );
}

function FloatingWebsiteChatbot({ onBookingClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', title: 'Welcome to Susthodisha', text: 'I can help you find information across our website, including healthcare services, doctors and specialities, community outreach, gallery, blogs, appointments and contact details.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const sendMessage = (value = input) => {
    const question = value.trim();
    if (!question || isTyping) return;
    const answer = getAnswer(question);
    setMessages((current) => [
      ...current,
      { id: Date.now(), role: 'user', text: question },
      { id: Date.now() + 1, role: 'assistant', ...answer }
    ]);
    setInput('');
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }));
  };

  return (
    <>
      {isOpen && (
        <section
          aria-label="Susthodisha website chatbot"
          className="fixed inset-x-3 bottom-3 top-3 z-[60] flex h-auto min-h-0 w-auto flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:inset-x-auto sm:top-auto sm:bottom-24 sm:right-6 sm:h-[min(680px,calc(100dvh-8rem))] sm:w-[min(430px,calc(100vw-2rem))]"
        >
          <header className="flex items-center justify-between bg-primary px-4 py-4 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15"><Bot className="h-6 w-6" /></span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold">Susthodisha Assistant</h2>
                <p className="text-xs text-white/85">Website knowledge • Helpful answers</p>
              </div>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat" className="rounded-full p-2 transition hover:bg-white/15"><X className="h-5 w-5" /></button>
          </header>

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-slate-50 p-4">
            <div className="flex items-center gap-2 rounded-lg bg-white/80 px-2 py-1.5 text-[11px] text-slate-500"><Sparkles className="h-3.5 w-3.5 text-primary" /> Answers use published Susthodisha website information.</div>
            {messages.map((message) => (
              <AssistantMessage
                key={message.id}
                message={message}
                onBookingClick={onBookingClick}
                closeChat={() => setIsOpen(false)}
              />
            ))}
          </div>

          {messages.length === 1 && (
            <div className="border-t border-slate-100 bg-white px-4 py-3">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Suggested questions</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_QUESTIONS.map((suggestion) => (
                  <button key={suggestion} type="button" onClick={() => sendMessage(suggestion)} className="rounded-full border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-medium text-primary transition hover:border-primary/40 hover:bg-rose-100">{suggestion}</button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={(event) => { event.preventDefault(); sendMessage(); }} className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask anything about Susthodisha..." aria-label="Type your question" className="h-11 min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10" />
            <button type="submit" disabled={!input.trim() || isTyping} aria-label="Send message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40"><Send className="h-4 w-4" /></button>
          </form>
          <p className="bg-white px-4 pb-2 text-center text-[10px] text-slate-400">For medical advice or emergencies, contact a qualified professional.</p>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close Susthodisha assistant' : 'Open Susthodisha assistant'}
        aria-expanded={isOpen}
        className="fixed bottom-6 right-6 z-[61] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl transition hover:scale-105 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 sm:bottom-6 sm:right-6"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </>
  );
}

export default FloatingWebsiteChatbot;
