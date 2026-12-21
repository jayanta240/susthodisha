import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, X, Send, MessageCircle, CalendarDays, ArrowUpRight, Sparkles } from 'lucide-react';
import { services } from '@/data/services.js';

const QUICK_QUESTIONS = [
  'Show me all services',
  'What specialities are available?',
  'How can I book an appointment?',
  'Where is the clinic located?'
];

const CONTACT = {
  phones: ['+91 82749 31260', '+91 98315 48260'],
  email: 'admin@sumangala.com',
  address: '143, Diamond Harbour Road, Sivaji Colony, Kolkata - 700063. Near Porawasothatola Signal, Phulmoti Nibas Ground Floor.',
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

const SERVICE_ALIASES = {
  'diagnostic-tests': ['diagnostic tests', 'diagnostic test', 'diagnostics', 'pathology', 'blood test', 'tests'],
  'complete-eye-care': ['complete eye care', 'eye care', 'eye checkup', 'eye check up', 'vision check', 'eye examination'],
  'cataract-surgery': ['cataract surgery', 'cataract operation', 'cataract'],
  'first-aid-and-vaccination': ['first aid and vaccination', 'first aid', 'vaccination', 'vaccine'],
  physiotherapy: ['physiotherapy', 'physical therapy', 'physio'],
  'home-nursing': ['home nursing', 'nursing at home', 'nurse at home', 'home nurse'],
  'home-ecg': ['home ecg', 'ecg at home', 'electrocardiogram'],
  'free-cataract-surgery': ['free cataract surgery', 'free cataract operation'],
  'affordable-ambulance-services': ['ambulance', 'ambulance service', 'ambulance services'],
  'doctor-consultation': ['doctor consultation', 'consult a doctor', 'doctor appointment', 'general consultation']
};

function normalize(value = '') {
  return value.toLowerCase().replace(/[^a-z0-9₹]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function includesPhrase(text, phrase) {
  return (' ' + text + ' ').includes(' ' + normalize(phrase) + ' ');
}

function getSpecificService(question) {
  const q = normalize(question);
  const matches = services
    .map((service) => {
      const aliases = SERVICE_ALIASES[service.slug] || [service.title];
      const matched = aliases.filter((alias) => includesPhrase(q, alias));
      return { service, matched, score: Math.max(0, ...matched.map((item) => item.length)) };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);
  return matches[0]?.service || null;
}

function serviceListAnswer() {
  return {
    text: 'Susthodisha lists the following 10 services:',
    links: services.map((service) => ({
      label: service.title,
      to: '/services/' + service.slug,
      description: service.summary
    })),
    footer: 'Select any service above to read its details. For current availability, timings and charges, please contact the clinic.'
  };
}

function getAnswer(question, previousService) {
  const q = normalize(question);
  if (!q) return { text: 'Please type a question and I’ll help you find information published on the Susthodisha website.' };

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)$/.test(q)) {
    return { text: 'Hello! Welcome to Susthodisha. I can help you explore our services, specialities, appointments, clinic location and website pages. What would you like to know?' };
  }

  // Broad service questions must be handled before matching individual service keywords.
  // Allow natural phrasing such as "What are the services?" and "What services do you offer?"
  if (/(all services|list.*services|services list|what services|what are (the|your|all)? ?services|which services|services do you provide|services are available|tell me .*services|about your services|show.*services|every service|what do you offer|what does susthodisha offer|facilities do you provide|what are (the|your)? ?facilities|what do you provide)/.test(q) ||
      /\b(what|which|show|list|tell me about)\b.*\b(services?|facilities|offerings)\b/.test(q) ||
      /^(services|service|facilities|offerings)$/.test(q)) {
    return serviceListAnswer();
  }

  if (/(emergency|urgent|chest pain|stroke|severe pain|accident)/.test(q)) {
    return { text: 'If this may be a medical emergency, contact local emergency services or go to the nearest emergency department immediately. This website chatbot is not an emergency service.' };
  }

  if (/(appointment|book|booking|consultation slot)/.test(q)) {
    return { text: 'To request an appointment, use the “Book appointment” button on the website or call ' + CONTACT.phones.join(' or ') + '. The clinic team can confirm doctor availability, appointment timings and the next steps.', action: 'booking' };
  }

  if (/(where|address|location|reach|directions|located)/.test(q)) {
    return { text: 'The address listed on the Susthodisha website is: ' + CONTACT.address + ' For help confirming the location, please call ' + CONTACT.phones[0] + '.' };
  }

  if (/(phone|call|contact number|mobile number|email|mail|whatsapp|contact details)/.test(q)) {
    return { text: 'You can contact Susthodisha by phone at ' + CONTACT.phones.join(' or ') + ', or email ' + CONTACT.email + '. You can also use the Join WhatsApp button on the website.' };
  }

  if (/(timing|opening|open|closing|hours|working hours)/.test(q)) {
    return { text: 'Confirmed clinic opening hours are not currently published on the website. Please call ' + CONTACT.phones[0] + ' to confirm the timings before visiting.' };
  }

  if (/(specialit|doctor|doctors|specialist|surgeon)/.test(q)) {
    return {
      text: 'The medical specialities listed on the Susthodisha website are:',
      bullets: SPECIALTIES,
      footer: 'For doctor names, availability, schedules and consultation fees, please contact ' + CONTACT.phones[0] + '.'
    };
  }

  if (/(price|cost|charge|fee|consultation amount)/.test(q)) {
    return { text: 'The homepage mentions eye consultation from ₹100, diagnostics at 40% discount and eyeglasses starting from ₹500. These are the published homepage offers; please contact ' + CONTACT.phones[0] + ' to confirm current prices and any service-specific charges.' };
  }

  if (/(medical advice|diagnos|symptom|medicine dose|dosage|treatment for)/.test(q)) {
    return { text: 'I can explain the healthcare services listed on the Susthodisha website, but I cannot diagnose symptoms, prescribe medicines or recommend an individual treatment. Please speak with a qualified clinician. You can request an appointment or call ' + CONTACT.phones[0] + '.', action: 'booking' };
  }

  const service = getSpecificService(question);
  if (service) {
    const followUp = previousService?.slug === service.slug;
    return {
      text: service.title + ': ' + (followUp ? service.overview : service.summary) + ' ' + service.note,
      bullets: followUp ? service.offerings : undefined,
      link: { label: 'View ' + service.title + ' details', to: '/services/' + service.slug },
      service
    };
  }

  if (previousService && /(more|details|eligib|available|availability|how|when|what about|tell me|explain)/.test(q)) {
    return {
      text: previousService.title + ': ' + previousService.overview,
      bullets: previousService.offerings,
      footer: previousService.note,
      link: { label: 'View ' + previousService.title + ' details', to: '/services/' + previousService.slug },
      service: previousService
    };
  }

  if (/(about|who are you|who is susthodisha|clinic|organisation|organization)/.test(q)) {
    return {
      text: 'Susthodisha is committed to providing accessible, high-quality eye care for the community and helping individuals and families connect with healthcare support. The website brings together information about eye care and a wider range of healthcare services.',
      link: { label: 'Read About Susthodisha', to: '/about' }
    };
  }

  if (/(community|outreach|health camp|camp activity)/.test(q)) {
    return { text: 'The Community Outreach page shares information and photographs from community-facing health activities, consultations and initiatives involving the Susthodisha team.', link: { label: 'View Community Outreach', to: '/community-outreach' } };
  }

  if (/(gallery|photos|photographs|pictures|images)/.test(q)) {
    return { text: 'The Susthodisha Gallery brings together photographs of healthcare activities, the team, the clinic and community initiatives.', link: { label: 'Open Gallery', to: '/gallery' } };
  }

  if (/(blog|blogs|article|articles|health tips|updates)/.test(q)) {
    return { text: 'The Blogs page is intended for health information, educational articles and updates. Articles are not published there yet; please check back soon.', link: { label: 'Visit Blogs', to: '/blogs' } };
  }

  return {
    text: 'I couldn’t find a confirmed answer to that in the information currently published on the Susthodisha website. I don’t want to guess. You can call ' + CONTACT.phones[0] + ' or email ' + CONTACT.email + ' for help.'
  };
}

function FloatingWebsiteChatbot({ onBookingClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', text: 'Hello! I’m the Susthodisha website assistant. Ask me about our services, specialities, appointments, clinic location or website pages.' }
  ]);
  const [lastService, setLastService] = useState(null);
  const scrollRef = useRef(null);

  const sendMessage = (value = input) => {
    const question = value.trim();
    if (!question) return;
    const answer = getAnswer(question, lastService);
    setMessages((current) => [
      ...current,
      { id: Date.now(), role: 'user', text: question },
      { id: Date.now() + 1, role: 'assistant', ...answer }
    ]);
    if (answer.service) setLastService(answer.service);
    setInput('');
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }));
  };

  return (
    <>
      {isOpen && (
        <section
          aria-label="Susthodisha website chatbot"
          className="fixed inset-x-3 bottom-3 top-3 z-[60] flex h-auto min-h-0 w-auto flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:inset-x-auto sm:top-auto sm:bottom-24 sm:right-6 sm:h-[min(620px,calc(100dvh-8rem))] sm:w-[min(390px,calc(100vw-2rem))]"
        >
          <header className="flex items-center justify-between bg-primary px-4 py-4 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15"><Bot className="h-6 w-6" /></span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold">Susthodisha Assistant</h2>
                <p className="text-xs text-white/85">Website information and support</p>
              </div>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat" className="rounded-full p-2 transition hover:bg-white/15"><X className="h-5 w-5" /></button>
          </header>

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-[11px] text-slate-500"><Sparkles className="h-3.5 w-3.5 text-primary" /> Answers are based on information published on this website.</div>
            {messages.map((message) => (
              <div key={message.id} className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div className={message.role === 'user' ? 'max-w-[88%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-sm leading-relaxed text-white' : 'max-w-[96%] rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 shadow-sm'}>
                  <p className="whitespace-pre-line">{message.text}</p>
                  {message.bullets && <ul className="mt-2 list-disc space-y-1 pl-5">{message.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
                  {message.links && <div className="mt-3 space-y-2">{message.links.map((item) => <div key={item.to}><Link to={item.to} onClick={() => setIsOpen(false)} className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">{item.label}<ArrowUpRight className="h-3.5 w-3.5" /></Link><p className="text-xs leading-relaxed text-slate-500">{item.description}</p></div>)}</div>}
                  {message.link && <Link to={message.link.to} onClick={() => setIsOpen(false)} className="mt-3 inline-flex items-center gap-1 font-semibold text-primary hover:underline">{message.link.label}<ArrowUpRight className="h-3.5 w-3.5" /></Link>}
                  {message.footer && <p className="mt-3 text-xs leading-relaxed text-slate-500">{message.footer}</p>}
                  {message.action === 'booking' && <button type="button" onClick={() => { setIsOpen(false); onBookingClick?.(); }} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary/90"><CalendarDays className="h-4 w-4" /> Book appointment</button>}
                </div>
              </div>
            ))}
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-white px-4 py-3">
              {QUICK_QUESTIONS.map((suggestion) => <button key={suggestion} type="button" onClick={() => sendMessage(suggestion)} className="rounded-full border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-medium text-primary transition hover:border-primary/40 hover:bg-rose-100">{suggestion}</button>)}
            </div>
          )}

          <form onSubmit={(event) => { event.preventDefault(); sendMessage(); }} className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about Susthodisha..." aria-label="Type your question" className="h-11 min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10" />
            <button type="submit" disabled={!input.trim()} aria-label="Send message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40"><Send className="h-4 w-4" /></button>
          </form>
          <p className="bg-white px-4 pb-2 text-center text-[10px] text-slate-400">For medical advice or emergencies, contact a qualified professional.</p>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close Susthodisha assistant' : 'Open Susthodisha assistant'}
        aria-expanded={isOpen}
        className="fixed bottom-6 right-24 z-[61] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl transition hover:scale-105 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 sm:bottom-6 sm:right-24"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </>
  );
}

export default FloatingWebsiteChatbot;
