import {
  Activity,
  Ambulance,
  Baby,
  ClipboardCheck,
  Eye,
  HeartPulse,
  Home,
  Microscope,
  Stethoscope,
  Syringe
} from 'lucide-react';

export const services = [
  {
    slug: 'diagnostic-tests',
    title: 'Diagnostic Tests',
    icon: Microscope,
    summary: 'Diagnostic support to help patients and clinicians understand health concerns and plan appropriate care.',
    overview: 'Diagnostic tests provide useful information about a person’s health and help clinicians decide what care may be needed. The appropriate test depends on the patient’s symptoms and the clinician’s assessment.',
    offerings: [
      'Guidance on which diagnostic test may be appropriate',
      'Information about preparation before a test, when required',
      'Help understanding the next steps after the test'
    ],
    note: 'Please contact Susthodisha to confirm the specific tests available, preparation instructions, timings and charges.'
  },
  {
    slug: 'complete-eye-care',
    title: 'Complete Eye Care',
    icon: Eye,
    summary: 'Eye-care guidance for routine vision concerns, eye health assessments and further treatment planning.',
    overview: 'Complete eye care brings assessment, advice and treatment planning together to support better eye health. The care recommended will depend on each patient’s vision, symptoms and clinical findings.',
    offerings: [
      'Discussion of vision changes or eye-related concerns',
      'Eye health assessment and guidance',
      'Advice on suitable follow-up or specialist care'
    ],
    note: 'Contact the clinic to confirm appointment availability and the eye-care services offered for your needs.'
  },
  {
    slug: 'cataract-surgery',
    title: 'Cataract Surgery',
    icon: Eye,
    summary: 'Consultation and care guidance for people who have been diagnosed with cataracts.',
    overview: 'A cataract is clouding of the eye’s natural lens that can affect vision. A qualified eye-care professional can assess the condition, discuss whether surgery may be appropriate and explain the available care pathway.',
    offerings: [
      'Discussion of cataract symptoms and vision concerns',
      'Clinical assessment and guidance on suitability for surgery',
      'Information about the procedure, preparation and recovery'
    ],
    note: 'Surgery decisions are made after clinical assessment. Contact Susthodisha for consultation details and current availability.'
  },
  {
    slug: 'first-aid-and-vaccination',
    title: 'First Aid and Vaccination',
    icon: Syringe,
    summary: 'Access to first-aid guidance and vaccination-related support for patients and families.',
    overview: 'First aid provides initial care when someone is injured or suddenly becomes unwell. Vaccination helps protect against selected infectious diseases. The appropriate support depends on the situation and the individual’s needs.',
    offerings: [
      'Initial first-aid support and guidance',
      'Information about vaccination services and eligibility',
      'Advice on when further medical attention may be needed'
    ],
    note: 'For emergencies, contact local emergency services immediately. Please contact Susthodisha to confirm available first-aid and vaccination services.'
  },
  {
    slug: 'physiotherapy',
    title: 'Physiotherapy',
    icon: Activity,
    summary: 'Movement and rehabilitation support to help people work towards improved mobility and function.',
    overview: 'Physiotherapy uses assessment, movement and rehabilitation approaches to help manage physical difficulties. A suitable plan depends on the person’s condition, goals and assessment by a qualified professional.',
    offerings: [
      'Discussion of mobility, movement or physical-function concerns',
      'Guidance on an appropriate physiotherapy plan',
      'Information about follow-up and home exercises, when advised'
    ],
    note: 'Please contact Susthodisha to confirm physiotherapy availability, appointment timings and the conditions supported.'
  },
  {
    slug: 'home-nursing',
    title: 'Home Nursing',
    icon: Home,
    summary: 'Nursing-care support at home for patients who need assistance outside a clinic setting.',
    overview: 'Home nursing can support patients who need nursing attention in a familiar home environment. The type and frequency of care should be based on the patient’s needs and an appropriate clinical plan.',
    offerings: [
      'Discussion of the patient’s home-care requirements',
      'Coordination of suitable nursing support, subject to availability',
      'Guidance for family members on care arrangements'
    ],
    note: 'Please contact Susthodisha to confirm service areas, nurse availability, visit timings and charges.'
  },
  {
    slug: 'home-ecg',
    title: 'Home ECG',
    icon: HeartPulse,
    summary: 'Ask about electrocardiogram (ECG) recording support at home, subject to service availability.',
    overview: 'An electrocardiogram (ECG) records the electrical activity of the heart. A clinician may recommend an ECG as part of an assessment. Home recording may be convenient for some patients where the service is available.',
    offerings: [
      'Information about whether a home ECG visit can be arranged',
      'Guidance on preparing for an ECG recording',
      'Direction on how the report should be shared with the referring clinician'
    ],
    note: 'Home ECG availability, service area, reporting arrangements and charges must be confirmed with Susthodisha.'
  },
  {
    slug: 'free-cataract-surgery',
    title: 'Free Cataract Surgery',
    icon: Eye,
    summary: 'Enquire about the free cataract surgery support programme and its eligibility requirements.',
    overview: 'Susthodisha lists a free cataract surgery offering. Patients interested in the programme should contact the team to understand the assessment process, eligibility requirements and current availability.',
    offerings: [
      'Enquiry and initial guidance about the programme',
      'Information about assessment and eligibility requirements',
      'Guidance on the next steps for eligible patients'
    ],
    note: 'Eligibility, inclusions, documentation and availability are subject to confirmation by Susthodisha. Please contact the team before making plans.'
  },
  {
    slug: 'affordable-ambulance-services',
    title: 'Affordable Ambulance Services',
    icon: Ambulance,
    summary: 'Enquire about ambulance arrangements and available transport support.',
    overview: 'Ambulance transport may be needed when a patient requires medical transport or assistance reaching a healthcare facility. The appropriate arrangement depends on urgency, patient condition and local availability.',
    offerings: [
      'Information about ambulance availability and service coverage',
      'Guidance on arranging patient transport',
      'Details about applicable charges, where available'
    ],
    note: 'For a medical emergency, call the local emergency number immediately. Contact Susthodisha to confirm ambulance availability, response arrangements and charges.'
  },
  {
    slug: 'doctor-consultation',
    title: 'Doctor Consultation',
    icon: Stethoscope,
    summary: 'Speak with a doctor about symptoms, health concerns and appropriate next steps.',
    overview: 'A doctor consultation gives patients an opportunity to discuss symptoms, medical concerns and questions with a healthcare professional. The doctor can advise on assessment, treatment or referral based on the consultation.',
    offerings: [
      'Discussion of symptoms and health concerns',
      'Medical advice based on the consultation',
      'Guidance on follow-up or referral, when appropriate'
    ],
    note: 'Please contact Susthodisha for doctor availability, specialities, appointment timings and consultation charges.'
  }
];
