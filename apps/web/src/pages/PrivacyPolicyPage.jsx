import React from 'react';
import { Helmet } from 'react-helmet';
import { Mail, Phone, MapPin, ShieldCheck, ArrowUp } from 'lucide-react';

const sections = [
  {
    title: '1. Introduction',
    paragraphs: [
      'Susthodisha is a community healthcare initiative established by Behala Sumangala, a Public Charitable Trust registered in India and based in West Bengal.',
      'At Susthodisha, we are committed to protecting the privacy, confidentiality and personal information of our patients, visitors, beneficiaries, caregivers, donors, volunteers and other individuals who interact with our organisation.',
      'We understand that healthcare information is particularly personal and confidential. We take appropriate measures to ensure that personal information shared with us through our website, healthcare centre, appointment forms, telephone calls, WhatsApp communications and other service channels is handled responsibly.',
      'This Privacy Policy explains what personal information we collect; why and how we collect it; how we use and process healthcare-related information; when and with whom we may share information; how we store, protect and retain personal information; your rights concerning your personal information; and how you can contact us regarding privacy-related concerns.',
      'By accessing our website or voluntarily submitting information through our communication channels, you acknowledge that you have read this Privacy Policy. Where consent is required by applicable law, we will seek appropriate consent before processing personal information.'
    ]
  },
  {
    title: '2. Organisation Responsible for Your Information',
    paragraphs: [
      'The organisation responsible for the collection and processing of personal information through Susthodisha is Behala Sumangala, a Public Charitable Trust registered in India. Susthodisha is its healthcare initiative.',
      'Healthcare Centre: Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063, West Bengal, India.',
      'For the purposes of applicable data protection laws, Behala Sumangala will be responsible for determining the purposes and means of processing personal information collected through its Susthodisha initiative, subject to the actual operational arrangements and applicable law.'
    ]
  },
  {
    title: '3. Information We Collect',
    paragraphs: ['We may collect different categories of personal information depending on the services you use and the nature of your interaction with Susthodisha.'],
    subsections: [
      { title: '3.1 Personal Identification Information', bullets: ['Full name.', 'Age or date of birth.', 'Gender, where relevant to healthcare services.', 'Residential address.', 'City, locality and PIN code.', 'Mobile number.', 'Email address.', 'Emergency contact information.', 'Parent or guardian information, where applicable.'] },
      { title: '3.2 Healthcare and Medical Information', paragraphs: ['When you use our healthcare services, we may collect information necessary to provide appropriate medical and administrative support. This may include:'], bullets: ['Medical history.', 'Existing health conditions.', 'Symptoms and health complaints.', 'Previous treatment information.', 'Doctor consultation records.', 'Diagnostic test requests and reports.', 'Blood test and pathology reports.', 'Eye examination and vision assessment details.', 'Cataract-related medical information.', 'Prescription and medication information.', 'Physiotherapy and rehabilitation records.', 'Nursing and patient-care information.', 'ECG and other diagnostic information.', 'Medical referrals and follow-up details.'], ending: 'Such information will be collected and used only to the extent reasonably necessary for the relevant healthcare, administrative or other lawful purposes.' },
      { title: '3.3 Appointment and Service Information', paragraphs: ['When you enquire about or book a service, we may collect:'], bullets: ['Preferred appointment date and time.', 'Doctor or medical speciality requested.', 'Healthcare service selected.', 'Consultation or service history.', 'Appointment confirmation details.', 'Payment and billing information, where applicable.', 'Service-related communication records.'] },
      { title: '3.4 Website and Technical Information', paragraphs: ['When you visit our website, certain technical information may be collected automatically, including:'], bullets: ['IP address.', 'Browser type and version.', 'Device information.', 'Operating system.', 'Website pages visited.', 'Date and time of website visits.', 'Referring website information.', 'Cookie identifiers and usage information.'], ending: 'This information may be used for website functionality, security, analytics and performance improvement.' },
      { title: '3.5 Communication Information', paragraphs: ['If you contact Susthodisha through telephone, WhatsApp, email, website forms or social media, we may collect:'], bullets: ['Your name and contact details.', 'The contents of your enquiry.', 'Appointment-related communications.', 'Healthcare service requests.', 'Feedback and complaints.', 'Documents or photographs voluntarily shared with us.'], ending: 'Please avoid sharing medical reports or sensitive personal information through public social media channels.' }
    ]
  },
  {
    title: '4. How We Collect Your Information',
    paragraphs: ['We may collect personal information through the following channels:'],
    numbered: ['Website contact and enquiry forms.', 'Online appointment booking forms.', 'Patient registration at our healthcare centre.', 'Doctor consultation and healthcare records.', 'Diagnostic service registration.', 'Telephone calls and WhatsApp communications.', 'Emails and other written communications.', 'Community health camps and medical outreach programmes.', 'Feedback, surveys and service evaluation forms.', 'Information provided by authorised representatives, caregivers or guardians.'],
    ending: 'We may also receive relevant information from doctors, diagnostic laboratories, hospitals or other healthcare service providers involved in your care, where appropriate and legally permitted.'
  },
  {
    title: '5. Why We Collect and Use Your Information',
    paragraphs: ['We collect and process personal information for specific and legitimate purposes, including:'],
    subsections: [
      { title: '5.1 Healthcare Services', bullets: ['Registering patients.', 'Arranging doctor consultations.', 'Coordinating diagnostic investigations.', 'Managing eye examinations and cataract treatment enquiries.', 'Facilitating physiotherapy and rehabilitation services.', 'Coordinating home nursing and patient transportation enquiries.', 'Maintaining appropriate healthcare records.', 'Supporting medical referrals and follow-up care.'] },
      { title: '5.2 Appointment Management', bullets: ['Scheduling and confirming appointments.', 'Communicating appointment changes.', 'Sending reminders.', 'Responding to service enquiries.', 'Coordinating with relevant medical professionals.'] },
      { title: '5.3 Patient Support and Communication', bullets: ['Responding to questions and requests.', 'Providing information about available healthcare services.', 'Sharing relevant service-related updates.', 'Addressing feedback and complaints.', 'Improving the patient experience.'] },
      { title: '5.4 Community Healthcare Programmes', paragraphs: ['As a healthcare initiative of Behala Sumangala, Susthodisha may process relevant information to:'], bullets: ['Facilitate community health camps.', 'Coordinate healthcare outreach programmes.', 'Support eligible beneficiaries under applicable healthcare assistance programmes.', 'Maintain programme participation records.', 'Evaluate the effectiveness of community healthcare initiatives.', 'Improve access to healthcare for vulnerable populations.'] },
      { title: '5.5 Website Administration and Improvement', bullets: ['Maintaining website functionality.', 'Monitoring website performance.', 'Identifying technical problems.', 'Improving website navigation and user experience.', 'Protecting the website against unauthorised access and misuse.'] },
      { title: '5.6 Legal and Regulatory Compliance', paragraphs: ['We may process and retain information when necessary to:'], bullets: ['Comply with applicable Indian laws.', 'Meet healthcare documentation requirements.', 'Respond to lawful government or regulatory requests.', 'Establish, exercise or defend legal claims.', 'Prevent fraud, misuse or security incidents.'] }
    ]
  },
  {
    title: '6. Processing of Healthcare and Medical Information',
    paragraphs: [
      'Susthodisha recognises that healthcare information requires particular care and confidentiality. Medical information may be accessed only by authorised individuals who require it for legitimate healthcare, administrative or operational purposes.',
      'Depending on the nature of the service, information may be made available to consulting doctors, medical practitioners, diagnostic laboratories, healthcare professionals, hospitals and treatment facilities, nursing and patient-care personnel, and other authorised healthcare providers involved in your care.',
      'We aim to limit access to medical information to what is reasonably necessary for the relevant purpose. We do not intend to use identifiable patient medical information for unrelated advertising or promotional activities.',
      'Patient photographs, testimonials, medical stories or treatment experiences will not be published for promotional purposes without appropriate permission or another lawful basis.'
    ]
  },
  {
    title: '7. Sharing of Personal Information',
    paragraphs: ['We do not sell, rent or trade patients’ personal information to third parties for their independent commercial marketing. However, we may share information with the following categories of recipients where necessary and legally permitted.'],
    subsections: [
      { title: '7.1 Doctors and Medical Professionals', paragraphs: ['Relevant patient information may be shared with doctors and authorised medical professionals to facilitate consultations, medical assessment, diagnosis, treatment and follow-up care.'] },
      { title: '7.2 Diagnostic Laboratories', paragraphs: ['Relevant information may be shared with diagnostic laboratories to process test requests, conduct investigations and provide diagnostic reports.'] },
      { title: '7.3 Hospitals and Healthcare Facilities', paragraphs: ['Information may be shared with hospitals, eye-care facilities and other healthcare institutions when required for medical referrals, treatment arrangements, cataract surgery support or patient transfers.'] },
      { title: '7.4 Ambulance and Home Healthcare Providers', paragraphs: ['Relevant information may be shared with authorised ambulance, nursing and home healthcare service providers to coordinate requested services.'] },
      { title: '7.5 Technology and Website Service Providers', paragraphs: ['We may engage third-party service providers to support:'], bullets: ['Website hosting and maintenance.', 'Website security.', 'Data storage and backup.', 'Appointment management.', 'Communication services.', 'Email and messaging facilities.', 'Website analytics.'], ending: 'Such providers may process information on our behalf, subject to appropriate contractual and security arrangements.' },
      { title: '7.6 Payment Service Providers', paragraphs: ['Where online payments are enabled, relevant transaction information may be processed by authorised payment service providers. We do not intend to store complete payment card details or sensitive payment authentication credentials on our website.'] },
      { title: '7.7 Government and Regulatory Authorities', paragraphs: ['We may disclose information when required by applicable law, a valid legal process, a competent court or an authorised government or regulatory authority.'] },
      { title: '7.8 Protection of Rights and Safety', paragraphs: ['Information may be disclosed where reasonably necessary to protect the safety, rights or legitimate interests of patients, healthcare professionals, the organisation or other individuals, subject to applicable law.'] }
    ]
  },
  {
    title: '8. WhatsApp, Telephone and Other Communication Channels',
    paragraphs: [
      'Susthodisha may use WhatsApp, telephone, email and other communication platforms to respond to enquiries and coordinate healthcare services.',
      'If you communicate with us through WhatsApp or another third-party platform, your communication may also be subject to that platform’s own privacy policy and terms of service.',
      'We recommend that you share medical reports, prescriptions and other sensitive healthcare information only through communication channels approved by our team. We will take reasonable precautions when handling information received through these channels.'
    ]
  },
  {
    title: '9. Cookies and Website Tracking Technologies',
    paragraphs: [
      'Our website may use cookies and similar technologies to improve functionality and understand website usage. Cookies may be used for website functionality, user preferences, website performance, website analytics, security and fraud prevention, and advertising measurement, where applicable.',
      'Some cookies may be placed by third-party services integrated into our website. You can manage or disable cookies through your browser settings. However, disabling certain cookies may affect website functionality.',
      'Where consent is required for non-essential cookies or tracking technologies, we will seek appropriate consent.'
    ]
  },
  {
    title: '10. Website Analytics and Digital Advertising',
    paragraphs: [
      'We may use website analytics and digital advertising tools, where implemented, to understand how visitors interact with our website. These tools may include Google Analytics, Google Search Console, Meta Pixel and related Meta advertising technologies, and other website performance and analytics tools.',
      'These services may collect technical information such as website visits, device information, browser details and interaction data. Such information may be processed by the respective service providers in accordance with their privacy policies.',
      'We will not intentionally send identifiable patient medical records, diagnoses, prescriptions or other confidential clinical information to advertising platforms for advertising targeting.',
      'Visitors may manage relevant advertising preferences through the respective third-party platforms and available browser controls.'
    ]
  },
  {
    title: '11. Data Storage and Retention',
    paragraphs: [
      'We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, or as required by applicable laws and regulations. Retention periods may vary depending on the nature of the information.',
      'For example, patient registration records may be retained according to applicable healthcare recordkeeping requirements; medical consultation records for continuity of care and legal compliance; diagnostic reports for appropriate medical and administrative purposes; appointment enquiries for follow-up and service coordination; website enquiry records for a reasonable period; billing and transaction records in accordance with applicable financial and tax requirements; and website technical logs for security and operational purposes.',
      'When personal information is no longer required, we will take reasonable steps to securely delete or anonymise it, subject to applicable legal retention requirements and other lawful grounds for continued retention.'
    ]
  },
  {
    title: '12. Security of Personal Information',
    paragraphs: [
      'Protecting personal information is important to us. We aim to implement reasonable technical, organisational and administrative safeguards to protect information against unauthorised access, accidental disclosure, unauthorised modification, loss or destruction, misuse and other security threats.',
      'Depending on the nature of the information and systems involved, safeguards may include restricted access to patient information, password-protected systems, access controls for authorised personnel, secure website connections, data backup procedures, internal confidentiality practices and appropriate service-provider arrangements.',
      'However, no method of electronic transmission or storage can be guaranteed to be completely secure. We therefore encourage users to exercise caution when sharing confidential information through the internet or third-party communication platforms.'
    ]
  },
  {
    title: '13. Data Breach and Security Incidents',
    paragraphs: ['In the event of a personal data breach affecting information under our responsibility, we will take appropriate steps to:'],
    bullets: ['Investigate the incident.', 'Assess the nature and extent of the breach.', 'Take reasonable steps to contain and minimise potential harm.', 'Implement corrective security measures.', 'Notify affected individuals and relevant authorities where required by applicable law.'],
    ending: 'We will handle security incidents in accordance with the applicable legal and regulatory requirements.'
  },
  {
    title: '14. Your Privacy Rights',
    paragraphs: ['Subject to applicable law, individuals whose personal information is processed by Susthodisha may have certain rights concerning their information. These may include:'],
    subsections: [
      { title: '14.1 Right to Access Information', paragraphs: ['You may request information about the personal data we process concerning you, subject to applicable legal requirements and restrictions.'] },
      { title: '14.2 Right to Correction', paragraphs: ['You may request correction of inaccurate or incomplete personal information.'] },
      { title: '14.3 Right to Update Information', paragraphs: ['You may request that outdated or incorrect personal information be updated.'] },
      { title: '14.4 Right to Erasure', paragraphs: ['You may request deletion of personal information where it is no longer necessary or where deletion is permitted under applicable law. Certain information may need to be retained to comply with legal, medical, financial or regulatory obligations.'] },
      { title: '14.5 Right to Withdraw Consent', paragraphs: ['Where processing is based on your consent, you may withdraw that consent by contacting us through the communication details provided in this policy. Withdrawal of consent will not affect the lawfulness of processing undertaken before withdrawal. It may also affect our ability to provide certain services where the information is necessary for those services.'] },
      { title: '14.6 Right to Grievance Redressal', paragraphs: ['You may raise a complaint concerning the collection, use, storage or disclosure of your personal information. We will review and respond to privacy-related grievances in accordance with applicable law.'] },
      { title: '14.7 Right to Nominate Another Individual', paragraphs: ['Where provided under applicable law, you may nominate another individual to exercise your privacy rights in the event of your death or incapacity.'] }
    ]
  },
  {
    title: '15. How to Exercise Your Privacy Rights',
    paragraphs: [
      'To request access, correction, updating, erasure or withdrawal of consent, you may contact us using the details below. Please include your full name, registered mobile number or email address, a description of your request, and relevant details to help us identify the information concerned.',
      'We may request reasonable verification of your identity before processing a request to protect your privacy. We will respond within the time limits prescribed under applicable law.'
    ]
  },
  {
    title: '16. Children’s Privacy and Personal Information',
    paragraphs: [
      'Susthodisha may provide healthcare-related services to children and minors. Where personal information concerning a child is collected, we will seek and handle parental or lawful guardian consent and verification in accordance with applicable laws.',
      'We aim to collect only the information reasonably necessary for the child’s healthcare, registration, treatment coordination or other relevant purposes. Parents and legal guardians may contact us regarding the personal information of children under their care.',
      'We do not knowingly use children’s personal information for unrelated commercial advertising or behavioural tracking.'
    ]
  },
  {
    title: '17. Third-Party Websites and External Links',
    paragraphs: [
      'Our website may contain links to external websites, service providers, healthcare institutions, payment platforms or other third-party resources. These websites operate independently and may have their own privacy policies and data collection practices.',
      'Susthodisha is not responsible for the privacy practices, security or content of external websites. We encourage visitors to review the privacy policies of third-party websites before providing personal information.'
    ]
  },
  {
    title: '18. International Data Processing and Transfers',
    paragraphs: [
      'Some website hosting, analytics, communication or technology service providers may process information using infrastructure located outside India.',
      'Where personal information is transferred outside India, such processing will be subject to applicable Indian data protection laws and any restrictions imposed by the Government of India. We will take reasonable steps to ensure that relevant service providers handle information appropriately and maintain suitable security safeguards.'
    ]
  },
  {
    title: '19. Confidentiality and Patient Responsibilities',
    paragraphs: ['We respect the confidentiality of patient information and expect individuals using our services to provide accurate information wherever reasonably necessary for healthcare purposes. Patients and their authorised representatives should:'],
    bullets: ['Provide accurate registration information.', 'Avoid sharing another individual’s medical information without appropriate authority.', 'Keep appointment and communication credentials secure.', 'Inform us if any information previously supplied needs correction.', 'Avoid transmitting confidential medical information through public or unsecured channels.']
  },
  {
    title: '20. Use of Patient Photographs, Testimonials and Stories',
    paragraphs: [
      'Susthodisha may organise medical camps, community outreach programmes, health awareness activities and other public-interest initiatives. Photographs, videos, testimonials or personal stories may sometimes be used to communicate our community healthcare activities.',
      'We will seek appropriate consent or another lawful basis before using identifiable patient photographs, medical experiences, testimonials or personal stories for publicity, promotional or communication purposes.',
      'Refusing promotional photography or publicity consent will not, by itself, affect a person’s access to healthcare services.'
    ]
  },
  {
    title: '21. Marketing and Promotional Communications',
    paragraphs: [
      'We may occasionally communicate information about healthcare services, medical camps, eye screening programmes, health awareness activities, community outreach initiatives, appointment availability and relevant healthcare updates.',
      'Where required, we will obtain appropriate consent before sending promotional communications. You may request that we stop sending promotional messages by contacting us or using an available unsubscribe facility.',
      'Service-related messages, appointment confirmations and essential healthcare communications may continue where necessary and legally permitted.'
    ]
  },
  {
    title: '22. Changes to This Privacy Policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time to reflect changes in our healthcare services, website functionality, data collection practices, technology or service providers, applicable laws and regulations, and improvements in our privacy and security procedures.',
      'Updated versions will be published on this page with a revised effective or last-updated date. We encourage visitors and patients to review this page periodically.'
    ]
  },
  {
    title: '23. Grievance Redressal and Privacy Complaints',
    paragraphs: [
      'If you have concerns regarding the collection, use, disclosure or protection of your personal information, you may submit a privacy-related grievance to Behala Sumangala through Susthodisha.',
      'We will review your complaint and take appropriate action in accordance with applicable law. Where applicable, individuals may also approach the relevant statutory data protection authority or other competent regulatory forum after following the prescribed grievance process.'
    ]
  },
  {
    title: '24. Applicable Law and Jurisdiction',
    paragraphs: [
      'This Privacy Policy shall be governed by and interpreted in accordance with the laws of India.',
      'Applicable privacy and data protection requirements include the Digital Personal Data Protection Act, 2023, the Digital Personal Data Protection Rules, 2025, and other relevant laws and regulations, as applicable and in force from time to time.',
      'Any legal matters arising in connection with this Privacy Policy shall be subject to the jurisdiction of competent courts in West Bengal, India, subject to applicable law.'
    ]
  },
  {
    title: '25. Contact Us',
    paragraphs: ['For questions, concerns, requests or complaints regarding this Privacy Policy or the handling of personal information, please contact:']
  }
];

function BulletList({ items, ordered = false }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className={ordered ? 'mt-4 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary' : 'mt-4 list-disc space-y-2 pl-6 marker:text-primary'}>
      {items.map((item) => <li key={item} className="pl-1 leading-7 text-slate-600">{item}</li>)}
    </List>
  );
}

function PrivacyPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Susthodisha</title>
        <meta name="description" content="Read the Susthodisha Privacy Policy to understand how Behala Sumangala collects, uses, protects and manages personal and healthcare information." />
        <link rel="canonical" href="https://susthodisha.com/privacy-policy" />
      </Helmet>

      <main className="min-h-screen bg-slate-50">
        <section className="relative overflow-hidden bg-gradient-to-br from-rose-950 via-primary to-rose-700 px-4 py-16 text-white sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[36px] border-white/10" />
          <div className="relative mx-auto max-w-5xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
              <ShieldCheck className="h-4 w-4" /> Your privacy matters
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Privacy Policy</h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
              How Susthodisha, a healthcare initiative by Behala Sumangala, handles and protects your personal and healthcare information.
            </p>
            <p className="mt-4 text-sm text-white/75">Please read this policy carefully to understand our privacy practices.</p>
          </div>
        </section>

        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-8 lg:py-14">
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">On this page</h2>
            <nav className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1" aria-label="Privacy policy sections">
              {sections.map((section, index) => (
                <a key={section.title} href={`#privacy-section-${index + 1}`} className="rounded-lg px-3 py-2 text-sm leading-5 text-slate-600 transition-colors hover:bg-rose-50 hover:text-primary">
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="min-w-0 rounded-2xl border border-slate-200 bg-white px-5 py-8 shadow-sm sm:px-8 sm:py-10 lg:px-12">
            <div className="mb-10 rounded-xl border-l-4 border-primary bg-rose-50 px-5 py-4">
              <p className="text-sm leading-7 text-slate-700">
                Susthodisha respects the privacy and dignity of every individual. This policy applies to information shared through our website, healthcare centre, appointment forms, telephone, WhatsApp and other service channels.
              </p>
            </div>

            {sections.map((section, index) => (
              <section id={`privacy-section-${index + 1}`} key={section.title} className="scroll-mt-28 border-b border-slate-100 py-8 first:pt-0 last:border-0">
                <h2 className="text-xl font-bold leading-snug tracking-tight text-slate-900 sm:text-2xl">{section.title}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-4 text-[15px] leading-8 text-slate-600">{paragraph}</p>)}
                {section.numbered && <BulletList items={section.numbered} ordered />}
                {section.bullets && <BulletList items={section.bullets} />}
                {section.subsections?.map((subsection) => (
                  <div key={subsection.title} className="mt-7">
                    <h3 className="text-base font-semibold text-slate-900 sm:text-lg">{subsection.title}</h3>
                    {subsection.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-3 text-[15px] leading-8 text-slate-600">{paragraph}</p>)}
                    {subsection.bullets && <BulletList items={subsection.bullets} />}
                    {subsection.ending && <p className="mt-4 text-[15px] leading-8 text-slate-600">{subsection.ending}</p>}
                  </div>
                ))}
                {section.ending && <p className="mt-5 text-[15px] leading-8 text-slate-600">{section.ending}</p>}
                {index === 14 && (
                  <div className="mt-6 rounded-xl bg-slate-50 p-5">
                    <h3 className="font-semibold text-slate-900">Privacy and Data Protection Contact</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">Organisation: Behala Sumangala<br />Healthcare Initiative: Susthodisha<br />Address: Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063.<br />Phone: 82749 31260</p>
                    <a className="mt-3 inline-flex items-center gap-2 font-medium text-primary hover:underline" href="mailto:admin@susthodisha.com"><Mail className="h-4 w-4" /> admin@susthodisha.com</a>
                  </div>
                )}
                {index === 22 && (
                  <div className="mt-6 rounded-xl bg-slate-50 p-5">
                    <h3 className="font-semibold text-slate-900">Grievance Redressal Contact</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">Organisation: Behala Sumangala<br />Initiative: Susthodisha<br />Address: Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063.<br />Phone: 82749 31260<br />Grievance contact: Designated Grievance Officer, Behala Sumangala</p>
                    <a className="mt-3 inline-flex items-center gap-2 font-medium text-primary hover:underline" href="mailto:admin@susthodisha.com"><Mail className="h-4 w-4" /> admin@susthodisha.com</a>
                  </div>
                )}
                {index === 24 && (
                  <div className="mt-6 rounded-xl border border-rose-100 bg-rose-50/60 p-5">
                    <h3 className="font-semibold text-slate-900">SUSTHODISHA</h3>
                    <p className="mt-1 text-sm font-medium text-slate-600">A Health Initiative by Behala Sumangala</p>
                    <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
                      <p className="flex items-start gap-3"><MapPin className="mt-1 h-4 w-4 flex-shrink-0 text-primary" /> Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063, West Bengal, India.</p>
                      <p className="flex items-center gap-3"><Phone className="h-4 w-4 flex-shrink-0 text-primary" /> <a href="tel:+918274931260" className="hover:text-primary">82749 31260</a></p>
                      <p className="flex items-center gap-3"><Mail className="h-4 w-4 flex-shrink-0 text-primary" /> <a href="mailto:admin@susthodisha.com" className="hover:text-primary">admin@susthodisha.com</a></p>
                      <p><a href="https://susthodisha.com/" className="font-medium text-primary hover:underline">susthodisha.com</a></p>
                    </div>
                  </div>
                )}
              </section>
            ))}

            <div className="mt-8 rounded-xl bg-slate-900 px-6 py-7 text-white">
              <h2 className="text-lg font-bold">Our Commitment</h2>
              <p className="mt-3 text-sm leading-7 text-white/80">At Susthodisha, we believe that healthcare begins with trust. We are committed to respecting the privacy and dignity of every individual and handling personal information responsibly while working towards our mission of making healthcare more accessible, affordable and inclusive.</p>
              <p className="mt-4 font-semibold text-white">Susthodisha – Care for the Community. Healthcare for Everyone.</p>
            </div>

            <div className="mt-8 flex justify-end">
              <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                <ArrowUp className="h-4 w-4" /> Back to top
              </a>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}

export default PrivacyPolicyPage;
