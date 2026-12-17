import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, X, Send, MessageCircle, CalendarDays, ArrowUpRight, Sparkles } from 'lucide-react';
import { services } from '@/data/services.js';

const QUICK_QUESTIONS = [
  'What services do you provide?',
  'How can I book an appointment?',
  'Where is the clinic located?',
  'Tell me about free cataract surgery'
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

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9₹]+/g, ' ').trim();
}

function findService(question) {
  const q = normalize(question);
  return services
    .map((service) => {
      const terms = [service.title, service.slug.replaceAll('-', ' '), service.summary, ...service.offerings]
        .join(' ')
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 3);
      const unique = [...new Set(terms)];
      const score = unique.reduce((total, word) => total + (q.includes(word) ? (word.length > 6 ? 2 : 1) : 0), 0);
      return { service, score };
    })
    .sort((a, b) => b.score - a.score)[0];
}

function getAnswer(question, previousService) {
  const q = normalize(question);
  if (!q) return { text: 'Please type a question and I’ll help you find the relevant information on Susthodisha.' };

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)$/.test(q)) {
    return { text: 'Hello! Welcome to Susthodisha. I can help with our services, specialities, appointments and contact information. What would you like to know?' };
  }

  if (/(appointment|book|booking|consultation slot)/.test(q)) {
    return { text: 'You can request an appointment using the “Book appointment” button on the website, or call our team at ' + CONTACT.phones.join(' or ') + '. The team can confirm doctor availability and timings.', action: 'booking' };
  }

  if (/(where|address|location|reach|directions|located)/.test(q)) {
    return { text: 'Susthodisha is listed at ' + CONTACT.address + ' You can call ' + CONTACT.phones[0] + ' if you need help finding the clinic.' };
  }

  if (/(phone|call|contact number|mobile number|email|mail|whatsapp)/.test(q)) {
    return { text: 'You can contact Susthodisha by phone at ' + CONTACT.phones.join(' or ') + ', or email ' + CONTACT.email + '. You can also use the Join WhatsApp link on the website.' };
  }

  if (/(timing|opening|open|closing|hours|working hours)/.test(q)) {
    return { text: 'The website does not currently publish confirmed clinic opening hours. Please call ' + CONTACT.phones[0] + ' to confirm today’s timings before visiting.' };
  }

  if (/(specialit|doctor|doctors|specialist|surgeon)/.test(q)) {
    return { text: 'The website lists these medical specialities: ' + SPECIALTIES.join(', ') + '. For the available doctor, schedule and consultation fee, please contact our team at ' + CONTACT.phones[0] + '.' };
  }

  if (/(price|cost|charge|fee|consultation amount)/.test(q)) {
    return { text: 'The homepage currently mentions eye consultation from ₹100, diagnostics at 40% discount and eyeglasses starting from ₹500. Charges can vary by service, so please confirm the current price with the clinic at ' + CONTACT.phones[0] + '.' };
  }

  if (/(emergency|urgent|chest pain|stroke|severe pain|accident)/.test(q)) {
    return { text: 'If this may be a medical emergency, please contact local emergency services or go to the nearest emergency department now. This website chatbot is not an emergency service.' };
  }

  if (/(medical advice|diagnos|symptom|medicine dose|dosage|treatment for)/.test(q)) {
    return { text: 'I can share general information about services listed on the Susthodisha website, but I can’t diagnose symptoms or recommend medicines or treatment. Please speak with a qualified clinician. You can request an appointment or call ' + CONTACT.phones[0] + '.', action: 'booking' };
  }

  let match = findService(question);
  if (match?.score > 0) {
    const service = match.service;
    return {
      text: service.title + ': ' + service.summary + ' ' + service.note,
      link: { label: 'View ' + service.title, to: '/services/' + service.slug },
      service
    };
  }

  if (previousService && /(more|details|eligib|available|availability|how|when|what about|tell me)/.test(q)) {
    return {
      text: previousService.title + ': ' + previousService.overview + ' ' + previousService.note,
      link: { label: 'View ' + previousService.title, to: '/services/' + previousService.slug },
      service: previousService
    };
  }

  if (/(service|services|offer|provide|facilit)/.test(q)) {
    return {
      text: 'Susthodisha lists Diagnostic Tests, Complete Eye Care, Cataract Surgery, First Aid and Vaccination, Physiotherapy, Home Nursing, Home ECG, Free Cataract Surgery, Affordable Ambulance Services and Doctor Consultation.',
      link: { label: 'Explore all services', to: '/services' }
    };
  }

  if (/(about|susthodisha|who are you|clinic)/.test(q)) {
    return { text: 'Susthodisha is committed to accessible, community-focused eye care and healthcare support. You can read more about the organisation on the About page.', link: { label: 'About Susthodisha', to: '/about' } };
  }

  return {
    text: 'I couldn’t find a confirmed answer to that in the information currently published on the website. I don’t want to guess. Please call ' + CONTACT.phones[0] + ' or email ' + CONTACT.email + ' and our team can help.'
  };
}

function FloatingWebsiteChatbot({ onBookingClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', text: 'Hello! I’m the Susthodisha website assistant. Ask me about our services, specialities, appointments or contact details.' }
  ]);
  const [lastService, setLastService] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const suggestions = useMemo(() => QUICK_QUESTIONS, []);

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
    setIsTyping(false);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }));
  };

  return (
    <>
      {isOpen && (
        <section
          aria-label="Susthodisha website chatbot"
          className="fixed bottom-24 right-4 z-[60] flex h-[min(620px,calc(100dvh-8rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:bottom-24 sm:right-6"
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

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-[11px] text-slate-500"><Sparkles className="h-3.5 w-3.5 text-primary" /> Answers are based on information published on this website.</div>
            {messages.map((message) => (
              <div key={message.id} className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div className={message.role === 'user' ? 'max-w-[88%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-sm leading-relaxed text-white' : 'max-w-[92%] rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 shadow-sm'}>
                  <p className="whitespace-pre-line">{message.text}</p>
                  {message.link && <Link to={message.link.to} onClick={() => setIsOpen(false)} className="mt-3 inline-flex items-center gap-1 font-semibold text-primary hover:underline">{message.link.label}<ArrowUpRight className="h-3.5 w-3.5" /></Link>}
                  {message.action === 'booking' && <button type="button" onClick={() => { setIsOpen(false); onBookingClick?.(); }} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary/90"><CalendarDays className="h-4 w-4" /> Book appointment</button>}
                </div>
              </div>
            ))}
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-white px-4 py-3">
              {suggestions.map((suggestion) => <button key={suggestion} type="button" onClick={() => sendMessage(suggestion)} className="rounded-full border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-medium text-primary transition hover:border-primary/40 hover:bg-rose-100">{suggestion}</button>)}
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
        className="fixed bottom-24 right-5 z-[61] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl transition hover:scale-105 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 sm:bottom-24 sm:right-6"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </>
  );
}

export default FloatingWebsiteChatbot;
