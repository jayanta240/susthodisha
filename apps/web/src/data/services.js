import {
  Activity,
  Ambulance,
  Eye,
  HeartPulse,
  Home,
  Microscope,
  Stethoscope,
  Syringe
} from 'lucide-react';

const localAreas = [
  'Thakurpukur', 'Pora Aswathatola', 'Shivaji Colony', 'Purba Barisha',
  'Barisha', 'Sakherbazar', 'Behala', 'Joka', 'Haridevpur', 'Sarsuna', 'Parnasree'
];

const address = 'Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063.';
const phone = '82749 31260';
const whatsappGroup = 'https://chat.whatsapp.com/CzN6OqYfasGIypazZCBq6c?s=cl&p=a&iam=2';

export const services = [
  {
    slug: 'diagnostic-tests',
    title: 'Diagnostic Tests',
    icon: Microscope,
    seoTitle: 'Diagnostic Tests in Thakurpukur, Kolkata | Affordable Blood Tests – Susthodisha',
    metaDescription: 'Affordable blood tests, pathology investigations and preventive health check-ups in Thakurpukur, Behala and Joka. Selected tests start from ₹80. Call Susthodisha.',
    pageTitle: 'Diagnostic Tests in Thakurpukur, Kolkata – Affordable Blood Tests & Pathology Services',
    intro: [
      'Susthodisha provides accessible diagnostic and pathology testing services to individuals and families across Thakurpukur, Behala, Joka, Barisha and surrounding areas.',
      'We believe that quality healthcare should not be expensive. Our diagnostic services are designed to make essential blood tests, pathology investigations and preventive health check-ups more accessible to the local community.',
      'Visit Susthodisha for affordable diagnostic services in Thakurpukur and nearby areas.'
    ],
    sections: [
      {
        heading: 'About Our Diagnostic Centre in Thakurpukur',
        paragraphs: [
          'Susthodisha is a community healthcare initiative committed to making affordable healthcare accessible to everyone.',
          'Our diagnostic services support patients who need routine health investigations, preventive screenings and doctor-recommended pathology tests.',
          'Conveniently located on Diamond Harbour Road in Shivaji Colony, Thakurpukur, our centre is accessible to residents of Pora Aswathatola, Purba Barisha, Sakherbazar, Behala and Joka.',
          'We focus on providing patients with convenient access to diagnostic services, transparent information about test availability and assistance throughout the testing process.'
        ]
      },
      {
        heading: 'Diagnostic & Pathology Testing Services',
        items: [
          { title: 'Blood Tests', body: 'Get access to routine and doctor-recommended blood investigations for monitoring your health and identifying potential health concerns.' },
          { title: 'Diabetes Testing', body: 'Regular monitoring can help individuals understand and manage their blood sugar levels.', points: ['Fasting Blood Sugar (FBS)', 'Postprandial Blood Sugar (PPBS)', 'HbA1c', 'Other doctor-recommended diabetes investigations.'] },
          { title: 'Full Body Health Check-up', body: 'Take a proactive approach towards your health with preventive health screening packages designed to assess different aspects of your health.' },
          { title: 'Routine Pathology Investigations', body: "Access essential pathology investigations based on your healthcare requirements and doctor's recommendations." },
          { title: 'Thyroid & Other Investigations', body: 'Enquire about thyroid profiles and other commonly recommended diagnostic investigations.' }
        ]
      },
      {
        heading: 'Why Choose Susthodisha for Diagnostic Tests?',
        points: [
          'Affordable diagnostic testing options.',
          'NABL-approved laboratory reports through our diagnostic arrangements, where applicable.',
          'Blood and pathology tests starting from ₹80, depending on the investigation.',
          'Convenient location in Thakurpukur, Kolkata.',
          'Accessible to patients from Behala, Joka and Barisha.'
        ]
      }
    ],
    areasHeading: 'Serving Thakurpukur, Behala, Joka & Nearby Areas',
    areasIntro: 'If you are searching for a diagnostic centre near you, Susthodisha welcomes patients from:',
    areasOutro: 'Our location on Diamond Harbour Road makes us accessible to people looking for affordable blood tests and diagnostic services in South-West Kolkata.',
    faqs: [
      ['Where can I find an affordable diagnostic centre in Thakurpukur?', 'Susthodisha is located at Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063.'],
      ['Does Susthodisha offer blood tests?', 'Yes. Patients can enquire about routine blood tests, diabetes investigations and other pathology tests based on availability.'],
      ['What is the starting price of diagnostic tests at Susthodisha?', 'Selected diagnostic tests start from ₹80. Actual prices depend on the type of investigation.'],
      ['Is Susthodisha accessible from Behala and Joka?', 'Yes. Our centre is situated on Diamond Harbour Road in Thakurpukur and serves patients from nearby areas, including Behala, Barisha and Joka.'],
      ['How can I book a diagnostic test?', 'Call 82749 31260 or contact our team through WhatsApp to enquire about test availability, pricing and appointments.']
    ],
    ctaTitle: 'Book Your Diagnostic Test at Susthodisha',
    ctaText: 'Your health deserves attention. Get access to affordable diagnostic and pathology testing services without unnecessary delays.',
    ctaButton: 'Book your diagnostic test today.',
    note: 'Blood and pathology tests starting prices, laboratory arrangements and home collection/report delivery availability should be confirmed with the clinic before booking.',
    areas: localAreas,
    address, phone, whatsappGroup
  },
  {
    slug: 'complete-eye-care',
    title: 'Complete Eye Care',
    icon: Eye,
    seoTitle: 'Eye Clinic in Thakurpukur, Kolkata | Affordable Eye Care – Susthodisha',
    metaDescription: 'Affordable eye check-ups, vision assessments, power testing, prescription glasses and cataract-care guidance in Thakurpukur, Behala and Joka. Contact Susthodisha.',
    pageTitle: 'Eye Clinic in Thakurpukur, Kolkata – Affordable Eye Care & Eye Check-up',
    intro: [
      'Susthodisha provides accessible and affordable eye-care services for individuals and families across Thakurpukur, Behala, Joka, Barisha and surrounding areas.',
      'Whether you need an eye check-up, are experiencing vision difficulties or require guidance for cataract treatment, our team can help you take the next step towards better vision.'
    ],
    tagline: 'Affordable Eye Care. Better Vision. A Healthier Community.',
    sections: [
      {
        heading: 'About Our Eye Care Services in Thakurpukur',
        paragraphs: [
          'At Susthodisha, we understand that eye health is often overlooked until vision problems begin affecting everyday life.',
          'Our complete eye-care services are designed to support people of different age groups with routine eye examinations, vision assessments and appropriate treatment guidance.',
          'Conveniently located at Shivaji Colony on Diamond Harbour Road, Thakurpukur, Susthodisha serves patients from Behala, Joka, Barisha, Sakherbazar and nearby localities.',
          'Our objective is to make professional eye-care guidance and essential vision services available at affordable costs.'
        ]
      },
      {
        heading: 'Our Complete Eye Care Services',
        items: [
          { title: 'Comprehensive Eye Check-up', body: 'Our eye-care services include:', points: ['Routine eye examinations', 'Vision assessment', 'Eye health evaluation'], after: 'If you are searching for an eye check-up near Thakurpukur or Behala, contact Susthodisha to enquire about appointments.' },
          { title: 'Eye Power Testing & Prescription Glasses', body: 'Our services include:', points: ['Eye power testing', 'Vision assessment', 'Prescription guidance', 'Power glasses at the best affordable cost'], after: 'Get affordable eye testing and power glasses near Thakurpukur, Behala and Joka.' },
          { title: 'Cataract Screening & Treatment', body: 'Susthodisha helps patients access cataract screening, medical consultation and affordable cataract treatment arrangements.', points: ['Cataract screening', 'Initial eye assessment', 'Doctor consultation', 'Pheco Surgery through Partner Hospitals', 'Follow-up care guidance'], after: 'If you are looking for affordable cataract treatment in Thakurpukur or Behala, contact our team to understand the available treatment options.' }
        ]
      },
      {
        heading: 'Why Choose Susthodisha for Eye Care?',
        points: [
          'Affordable eye-care services.',
          'Eye consultations and vision assessment.',
          'Cataract screening and treatment assistance.',
          'Prescription power glasses.',
          'Convenient location in Thakurpukur, Kolkata.',
          'Accessible to residents of Behala, Joka and Barisha.',
          'Community healthcare initiative by Behala Sumangala.'
        ]
      }
    ],
    areasHeading: 'Serving Thakurpukur, Behala, Joka & Nearby Areas',
    areasIntro: 'Susthodisha welcomes patients looking for affordable eye-care services from:',
    areasOutro: 'Our location on Diamond Harbour Road makes us accessible to residents looking for an eye clinic, eye check-up and affordable eye treatment in South-West Kolkata.',
    faqs: [
      ['Where can I get an eye check-up in Thakurpukur?', 'You can contact Susthodisha at Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063.'],
      ['Does Susthodisha provide cataract treatment?', 'Yes. Susthodisha facilitates cataract screening, consultation and surgical treatment arrangements. Contact us for current availability and treatment details.'],
      ['Can I get power glasses at Susthodisha?', 'Yes. You can enquire about eye power testing and prescription glasses.'],
      ['Is affordable eye treatment available near Behala?', 'Susthodisha offers accessible eye-care services for patients from Behala and nearby areas. Contact us to enquire about current services and pricing.'],
      ['How can I book an eye consultation?', 'Call 82749 31260 or contact our team through WhatsApp to enquire about consultation availability and appointments.']
    ],
    ctaTitle: 'Take Care of Your Eyes Today',
    ctaText: "Don't ignore changes in your eyesight. Timely eye examinations and appropriate medical guidance can help you protect your vision.",
    ctaButton: 'Book Your Eye Check-up Today.',
    areas: localAreas, address, phone, whatsappGroup
  },
  {
    slug: 'first-aid-and-vaccination',
    title: 'First Aid & Vaccination',
    icon: Syringe,
    seoTitle: 'Vaccination Centre & First Aid in Thakurpukur, Kolkata – Susthodisha',
    metaDescription: 'First-aid guidance, vaccination information and preventive healthcare support for families in Thakurpukur, Behala and Joka. Contact Susthodisha for availability.',
    pageTitle: 'Vaccination Centre & First Aid Services in Thakurpukur, Kolkata',
    intro: [
      'Susthodisha provides community-focused healthcare support to individuals and families across Thakurpukur, Behala, Joka, Barisha and nearby areas.',
      'Our first-aid and vaccination-related services aim to help individuals and families access appropriate healthcare guidance, basic injury support and vaccination information.',
      'Whether you need guidance regarding vaccinations, preventive healthcare or initial assistance for minor injuries, Susthodisha is here to help.'
    ],
    tagline: 'Preventive Care Today. A Healthier Tomorrow.',
    sections: [
      {
        heading: 'About Our First Aid & Vaccination Services',
        paragraphs: [
          'At Susthodisha, we believe that healthcare should not begin only when someone becomes seriously ill. Preventive healthcare, timely vaccinations and appropriate first-aid assistance are equally important.',
          'As a community healthcare initiative by Behala Sumangala, we aim to make essential healthcare support more accessible and affordable for individuals and families.',
          'Conveniently located in Shivaji Colony, Thakurpukur, on Diamond Harbour Road, our centre is accessible to residents of Behala, Joka, Barisha and surrounding localities.',
          'Our focus is to provide appropriate guidance and support based on individual healthcare needs.'
        ]
      },
      {
        heading: 'Our First Aid & Vaccination Services',
        items: [
          { title: 'First Aid Assistance', body: 'Susthodisha aims to facilitate basic first-aid assistance and medical guidance for common minor health concerns.', points: ['Initial assessment of minor injuries.', 'Basic wound-care assistance.', 'Guidance for minor cuts and abrasions.', 'Initial support for minor burns.', 'Guidance on when further medical attention is necessary.'], after: 'For serious injuries, severe bleeding, breathing difficulties or other emergencies, immediate emergency medical care is essential.' },
          { title: 'Vaccination Services', body: 'Susthodisha aims to facilitate access to vaccination-related information, consultation and available vaccination services.', points: ['Routine vaccination requirements.', 'Adult vaccination guidance.', 'Child immunisation information.', 'Seasonal vaccination enquiries.', 'Doctor-recommended vaccinations.', 'Vaccination schedule guidance.'], after: 'Vaccine availability and eligibility depend on the specific vaccine, age and individual medical requirements.' },
          { title: 'Child Immunisation Guidance', body: "Parents can seek guidance regarding recommended vaccination schedules, age-appropriate immunisation and vaccination-related consultations. Our team can help families understand available services and the next steps for their children's preventive healthcare." },
          { title: 'Adult Vaccination Guidance', body: 'Adults may also require vaccinations based on age, occupation, medical history and individual health requirements. Contact Susthodisha to enquire about adult vaccination consultation and available services.' }
        ]
      },
      {
        heading: 'Why Choose Susthodisha?',
        points: [
          'Community-focused healthcare initiative.',
          'Accessible first-aid assistance and healthcare guidance.',
          'Vaccination-related consultation and support.',
          'Affordable healthcare approach.',
          'Convenient location in Thakurpukur, Kolkata.',
          'Accessible to residents of Behala, Joka and Barisha.',
          'Patient-focused assistance for individuals and families.'
        ]
      }
    ],
    areasHeading: 'Serving Thakurpukur, Behala, Joka & Nearby Areas',
    areasIntro: 'Susthodisha welcomes healthcare enquiries from residents of:',
    areasOutro: 'If you are searching for vaccination-related services or first-aid assistance near Thakurpukur, contact Susthodisha to understand current service availability.',
    faqs: [
      ['Where can I find a vaccination centre in Thakurpukur?', 'Susthodisha is located at Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063. Contact us to enquire about available vaccination services.'],
      ['Does Susthodisha provide first-aid assistance?', 'Susthodisha facilitates first-aid assistance and guidance for appropriate minor health concerns, subject to service availability.'],
      ['Can I enquire about child vaccination at Susthodisha?', 'Yes. Parents can contact our team for information about vaccination schedules, consultation and available immunisation services.'],
      ['Are adult vaccinations available?', 'You can contact Susthodisha to enquire about adult vaccination consultation, vaccine availability and eligibility.'],
      ['How can I book a vaccination appointment?', 'Call 82749 31260 or contact Susthodisha through WhatsApp to enquire about vaccination availability and appointments.']
    ],
    ctaTitle: 'Your Health and Safety Matter',
    ctaText: 'Connect with Susthodisha for first-aid guidance, vaccination enquiries and community healthcare support.',
    ctaButton: 'Contact Us Today.',
    areas: localAreas, address, phone, whatsappGroup
  },
  {
    slug: 'physiotherapy',
    title: 'Physiotherapy',
    icon: Activity,
    seoTitle: 'Physiotherapy Centre in Thakurpukur, Kolkata | Susthodisha',
    metaDescription: 'Affordable physiotherapy and rehabilitation support for back pain, knee pain, joint stiffness and mobility concerns in Thakurpukur, Behala and Joka.',
    pageTitle: 'Physiotherapy Centre in Thakurpukur, Kolkata – Affordable Physiotherapy & Rehabilitation Services',
    intro: [
      'Susthodisha provides accessible physiotherapy and rehabilitation support for individuals experiencing pain, movement difficulties, injuries and physical mobility challenges.',
      'Whether you are experiencing back pain, knee pain, joint stiffness, muscle discomfort or recovering from an injury, physiotherapy can play an important role in your recovery journey.',
      'Conveniently located on Diamond Harbour Road, Thakurpukur, Susthodisha welcomes patients from Behala, Joka, Barisha and surrounding areas.'
    ],
    tagline: 'Move Better. Recover Better. Live Better.',
    sections: [
      {
        heading: 'About Our Physiotherapy Services in Thakurpukur',
        paragraphs: [
          'Physiotherapy uses assessment, therapeutic exercises, movement techniques and rehabilitation approaches to help individuals manage physical difficulties and improve mobility.',
          'Our physiotherapy services are intended to support patients with different movement-related concerns through appropriate professional assessment and treatment planning.',
          'As a community healthcare initiative by Behala Sumangala, we aim to make essential rehabilitation and physiotherapy support more accessible and affordable.'
        ]
      },
      {
        heading: 'Our Physiotherapy & Rehabilitation Services',
        items: [
          { title: 'Back Pain Physiotherapy', body: 'Our services can support individuals experiencing:', points: ['Lower back pain', 'Upper back discomfort', 'Muscle stiffness', 'Movement-related back pain', 'Postural difficulties'] },
          { title: 'Knee Pain Physiotherapy', body: 'Treatment may involve:', points: ['Knee strengthening exercises', 'Mobility improvement', 'Movement training', 'Rehabilitation following injury', 'Functional exercise programmes'] },
          { title: 'Joint Pain & Mobility Rehabilitation', body: 'Patients can enquire about support for:', points: ['Shoulder stiffness', 'Knee joint discomfort', 'Neck stiffness', 'Restricted joint movement', 'General mobility difficulties'] },
          { title: 'Sports Injury Rehabilitation', body: 'Physical injuries can affect performance and everyday movement. A structured rehabilitation programme can help individuals work towards restoring strength, flexibility and functional movement following appropriate clinical assessment.' },
          { title: 'Post-Surgical Rehabilitation', body: "After certain surgeries, patients may require physiotherapy to regain movement, strength and functional ability. Rehabilitation programmes are planned according to the type of surgery, recovery stage and recommendations of the treating medical professional." },
          { title: 'Muscle Strengthening & Mobility Exercises', body: 'Therapeutic exercises can help improve muscle strength, flexibility, coordination and movement. A physiotherapist can recommend suitable exercises based on individual assessment, physical condition and recovery goals.' }
        ]
      },
      {
        heading: 'Why Choose Susthodisha for Physiotherapy?',
        points: [
          'Patient-focused physiotherapy support.',
          'Rehabilitation guidance based on individual needs.',
          'Support for back pain, knee pain and mobility difficulties.',
          'Movement and strengthening exercises.',
          'Convenient location in Thakurpukur, Kolkata.',
          'Accessible to patients from Behala, Joka and Barisha.',
          'Affordable community healthcare approach.'
        ]
      }
    ],
    areasHeading: 'Physiotherapy Services in Thakurpukur, Behala, Joka & Nearby Areas',
    areasIntro: 'Susthodisha welcomes patients looking for physiotherapy and rehabilitation support from:',
    areasOutro: 'If you are searching for a physiotherapy clinic near you, contact Susthodisha to enquire about appointments, available treatment options and consultation timings.',
    faqs: [
      ['Where can I find a physiotherapy centre in Thakurpukur?', 'Susthodisha is located at Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063.'],
      ['Can physiotherapy help with back pain?', 'Physiotherapy may help manage certain types of back pain through appropriate assessment, therapeutic exercises and rehabilitation techniques. Treatment depends on the underlying cause.'],
      ['Does Susthodisha provide knee pain physiotherapy?', 'You can contact our team to enquire about physiotherapy support for knee discomfort, mobility difficulties and rehabilitation requirements.'],
      ['Is physiotherapy useful for senior citizens?', 'Physiotherapy may help older adults work towards improving strength, balance, mobility and functional independence, depending on their health and physical condition.'],
      ['How can I book a physiotherapy appointment?', 'Call 82749 31260 or contact Susthodisha through WhatsApp to enquire about physiotherapy availability and appointment timings.']
    ],
    ctaTitle: 'Start Your Journey Towards Better Movement',
    ctaText: "Don't let physical discomfort unnecessarily restrict your everyday activities. Get in touch with Susthodisha to enquire about physiotherapy and rehabilitation support in Thakurpukur, Behala and nearby areas.",
    ctaButton: 'Book Your Physiotherapy Appointment Today.',
    areas: localAreas, address, phone, whatsappGroup
  },
  {
    slug: 'home-nursing',
    title: 'Home Nursing',
    icon: Home,
    seoTitle: 'Home Nursing Services in Thakurpukur, Kolkata | Susthodisha',
    metaDescription: 'Enquire about home nursing, elderly care, post-hospitalisation nursing and patient-care arrangements in Thakurpukur, Behala and Joka.',
    pageTitle: 'Home Nursing Services in Thakurpukur, Kolkata – Professional Nursing Care at Home',
    intro: [
      'Susthodisha aims to make nursing care and patient assistance accessible to individuals and families who need healthcare support in the comfort of their homes.',
      'We understand that some patients require continued nursing attention outside a hospital or clinic environment. Whether it is an elderly family member, a patient recovering after hospitalisation or someone requiring assistance with ongoing healthcare needs, appropriate home nursing support can make a meaningful difference.',
      'Susthodisha serves families in Thakurpukur, Behala, Joka, Barisha and surrounding areas, helping them enquire about suitable home nursing and patient-care arrangements.'
    ],
    tagline: 'Compassionate Care. Comfort at Home. Better Healthcare.',
    sections: [
      {
        heading: 'About Our Home Nursing Services in Thakurpukur',
        paragraphs: [
          'Home nursing provides patients with nursing attention and healthcare assistance in a familiar home environment.',
          'At Susthodisha, we believe that patients deserve appropriate care, dignity and attention, whether they receive healthcare support at a medical facility or at home.',
          'Our home nursing service aims to help families access suitable nursing-care arrangements based on individual patient requirements and an appropriate clinical care plan.',
          'As a community healthcare initiative by Behala Sumangala, we are committed to making essential healthcare support more accessible to local families.'
        ]
      },
      {
        heading: 'Our Home Nursing & Patient Care Services',
        items: [
          { title: 'Nursing Care at Home', body: 'Home nursing arrangements may support patients with:', points: ['General nursing assistance.', 'Monitoring and reporting of health observations.', 'Assistance with prescribed care routines.', 'Support with daily healthcare requirements.', 'Coordination with treating medical professionals.'] },
          { title: 'Elderly Care at Home', body: 'Home-based nursing support can help families arrange appropriate care for elderly individuals who need additional attention. Support may include:', points: ['General patient assistance.', 'Monitoring of health conditions.', 'Assistance with prescribed medication routines.', 'Mobility assistance where appropriate.', 'Support with personal care requirements.'] },
          { title: 'Post-Hospitalisation Nursing Care', body: "Depending on the treating doctor's recommendations, home nursing arrangements can help with:", points: ['Recovery-related nursing support.', 'Monitoring of health observations.', 'Assistance with prescribed care routines.', 'Follow-up care coordination.', 'General patient assistance.'] },
          { title: 'Bedridden Patient Care', body: 'Patients with limited mobility may require additional nursing attention and assistance at home. Appropriate care arrangements can help support patient comfort, hygiene, mobility and prescribed healthcare routines.' },
          { title: 'Nursing Assistance for Chronic Conditions', body: "Some individuals living with long-term health conditions may require ongoing nursing support. Home nursing arrangements should be based on the patient's medical condition, doctor's recommendations and individual care requirements." }
        ]
      },
      {
        heading: 'Why Choose Susthodisha for Home Nursing?',
        points: [
          'Community-focused healthcare initiative.',
          'Nursing-care arrangements based on individual patient needs.',
          'Assistance for elderly and recovering patients.',
          'Support for families seeking home-based patient care.',
          'Convenient coordination through our Thakurpukur healthcare centre.',
          'Accessible to families in Behala, Joka and Barisha.',
          'Patient-focused approach with dignity and compassion.'
        ]
      }
    ],
    areasHeading: 'Home Nursing Services in Thakurpukur, Behala, Joka & Nearby Areas',
    areasIntro: 'Susthodisha welcomes enquiries from families looking for home nursing and patient-care support in:',
    areasOutro: 'If you are searching for a home nurse near you, contact our team to enquire about service availability, nursing requirements and arrangements in your locality.',
    faqs: [
      ['Where can I find home nursing services in Thakurpukur?', 'You can contact Susthodisha at Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063, to enquire about home nursing arrangements.'],
      ['Does Susthodisha provide nursing care at home?', 'Susthodisha facilitates enquiries regarding home nursing and patient-care arrangements. Contact our team to confirm current availability and the services offered.'],
      ['Can I arrange home nursing for elderly family members?', 'Yes, you can enquire about suitable home nursing and patient-care arrangements for elderly family members based on their individual requirements.'],
      ['Is home nursing available for patients discharged from hospitals?', 'You can contact our team to discuss post-hospitalisation nursing requirements and available arrangements.'],
      ['How can I book a home nursing service?', "Call 82749 31260 or contact Susthodisha through WhatsApp to discuss the patient's requirements and service availability."]
    ],
    ctaTitle: 'Quality Patient Care Begins at Home',
    ctaText: 'Connect with Susthodisha to enquire about home nursing and patient-care arrangements in Thakurpukur, Behala, Joka and surrounding areas.',
    ctaButton: 'Enquire About Home Nursing Today.',
    areas: localAreas, address, phone, whatsappGroup
  },
  {
    slug: 'home-ecg',
    title: 'Home ECG',
    icon: HeartPulse,
    seoTitle: 'Home ECG Test in Thakurpukur, Kolkata | Susthodisha',
    metaDescription: 'Enquire about ECG testing at home in Thakurpukur, Behala and Joka. Home ECG recording support for senior citizens and patients with mobility difficulties, subject to availability.',
    pageTitle: 'Home ECG Test in Thakurpukur, Kolkata – ECG Testing at Home',
    intro: [
      'Susthodisha provides home ECG recording support, subject to service availability, helping patients access essential cardiac diagnostic services without necessarily travelling to a clinic.',
      'For elderly individuals, patients with mobility difficulties and people who require convenient diagnostic assistance, home ECG recording can be a useful option.',
      'Susthodisha aims to make ECG testing and diagnostic support more accessible to residents of Thakurpukur, Behala, Joka, Barisha and surrounding areas.'
    ],
    tagline: 'Convenient Cardiac Testing. Accessible Healthcare. Better Care.',
    sections: [
      {
        heading: 'About Our Home ECG Services in Thakurpukur',
        paragraphs: [
          'At Susthodisha, we understand that travelling to a diagnostic centre for medical investigations may be difficult for some patients.',
          "Our home ECG service aims to provide ECG recording support at the patient's residence, subject to availability and appropriate clinical requirements.",
          'An ECG records the electrical signals generated by the heart during each heartbeat. The recording can help a qualified medical professional assess heart rhythm and other electrical patterns.',
          'Our objective is to make this diagnostic service more convenient for individuals and families who need an ECG test at home in Thakurpukur and nearby localities.'
        ]
      },
      {
        heading: 'Our Home ECG Testing Services',
        items: [
          { title: 'ECG Test at Home', body: 'TThis service may be particularly convenient for:', points: ['Elderly individuals.', 'Patients with limited mobility.', 'Individuals recovering after hospitalisation.', 'Patients advised to undergo ECG testing by their doctors.', 'Individuals who find travelling to diagnostic centres difficult.'] },
          { title: 'ECG Testing for Senior Citizens', body: "Older adults may require periodic cardiac assessments based on their medical history and doctor's recommendations. Home ECG recording can offer additional convenience to senior citizens who have difficulty travelling." },
          { title: 'ECG for Doctor-Recommended Assessments', body: 'Doctors may recommend an ECG as part of an assessment for certain symptoms or medical conditions. Susthodisha helps patients enquire about ECG recording arrangements at home, subject to service availability and clinical requirements.' },
          { title: 'Convenient Diagnostic Support', body: 'Our objective is to simplify access to essential diagnostic investigations by helping patients understand service availability, scheduling and the next steps involved in arranging an ECG test at home.' },
          { title: 'ECG Report & Medical Guidance', body: 'An ECG recording should be reviewed by an appropriately qualified medical professional. Patients should discuss their ECG findings with their treating doctor, who can interpret the results in the context of their symptoms and medical history and advise whether further evaluation is needed.' }
        ]
      },
      {
        heading: 'Why Choose Susthodisha for Home ECG Testing?',
        points: [
          'Convenient home ECG recording enquiries.',
          'Support for elderly and mobility-restricted patients.',
          'Community-focused diagnostic services.',
          'Accessible healthcare arrangements.',
          'Convenient coordination from our Thakurpukur centre.',
          'Serving patients across Behala, Joka and Barisha.',
          'Patient-friendly appointment assistance.'
        ]
      }
    ],
    areasHeading: 'Home ECG Services in Thakurpukur, Behala, Joka & Nearby Areas',
    areasIntro: 'Susthodisha welcomes enquiries from patients and families in:',
    areasOutro: 'If you are searching for an ECG test at home near you, contact Susthodisha to enquire about home visit availability and appointment arrangements in your locality.',
    faqs: [
      ['Where can I book an ECG test at home in Thakurpukur?', 'You can contact Susthodisha at 82749 31260 to enquire about home ECG recording services and availability.'],
      ['What is an ECG test?', 'An Electrocardiogram (ECG) is a diagnostic investigation that records the electrical activity of the heart and helps doctors assess heart rhythm and electrical patterns.'],
      ['Can senior citizens get an ECG test at home?', 'Home ECG recording may be convenient for senior citizens who have difficulty travelling, subject to service availability and clinical suitability.'],
      ['Is an ECG test at home available in Behala and Joka?', 'You can contact Susthodisha to enquire about home ECG service availability in Behala, Joka and surrounding areas.'],
      ['How long does an ECG test take?', 'A standard resting ECG recording generally takes only a few minutes. Additional time may be required for patient preparation and positioning.'],
      ['Can an ECG detect all heart problems?', "No. An ECG provides information about the heart's electrical activity, but it cannot detect every heart condition. Your doctor may recommend additional investigations depending on your symptoms and medical assessment."],
      ['How can I book a home ECG test?', 'Call 82749 31260 or contact Susthodisha through WhatsApp to enquire about service availability, pricing and home visit appointments.']
    ],
    ctaTitle: 'Get an ECG Test at Home with Susthodisha',
    ctaText: 'Contact our team to enquire about home ECG recording, availability and appointment arrangements.',
    ctaButton: 'Enquire About Home ECG Today.',
    areas: localAreas, address, phone, whatsappGroup
  },
  {
    slug: 'free-cataract-surgery',
    title: 'Free Cataract Surgery',
    icon: Eye,
    seoTitle: 'Free Cataract Surgery in Thakurpukur, Kolkata | Susthodisha',
    metaDescription: 'Enquire about Susthodisha’s free cataract surgery support programme, eye examination, medical assessment and eligibility for patients in Thakurpukur, Behala and Joka.',
    pageTitle: 'Free Cataract Surgery in Thakurpukur, Kolkata – Affordable Eye Treatment for Everyone',
    intro: [
      'Susthodisha, a community healthcare initiative by Behala Sumangala, aims to make cataract treatment more accessible to individuals and families who face financial difficulties in accessing essential eye care.',
      'For many families, the cost of cataract surgery can become a barrier to timely treatment. Through our cataract surgery support programme, Susthodisha aims to help eligible patients explore opportunities for free cataract surgery and affordable eye treatment.',
      'We welcome enquiries from patients in Thakurpukur, Behala, Joka, Barisha and surrounding areas.'
    ],
    tagline: 'Better Vision Should Be Accessible to Everyone.',
    sections: [
      {
        heading: 'About Our Free Cataract Surgery Programme',
        paragraphs: [
          'At Susthodisha, we believe that financial limitations should not prevent people from accessing essential eye treatment.',
          'Our free cataract surgery support programme is intended to help eligible individuals explore access to cataract treatment based on their medical condition and programme eligibility requirements.',
          'Through this initiative, we aim to support people who may have delayed cataract treatment because of financial difficulties.',
          'Our team helps interested patients understand the initial assessment process, eligibility criteria, available treatment arrangements and the next steps involved.',
          'As a health initiative by Behala Sumangala, our commitment is to make affordable and accessible eye care available to more members of the community.'
        ]
      },
      {
        heading: 'Who Can Enquire About Free Cataract Surgery?',
        paragraphs: ['Individuals experiencing vision difficulties due to suspected cataracts can contact Susthodisha for an initial enquiry. The programme may be particularly relevant for:'],
        points: [
          'Senior citizens experiencing cataract-related vision problems.',
          'Economically disadvantaged individuals.',
          'Patients who have postponed cataract surgery due to financial difficulties.',
          'Individuals who need an eye examination to assess possible cataracts.',
          'Families looking for affordable cataract treatment for elderly members.'
        ],
        after: 'Important: Eligibility for free surgery is subject to medical assessment, programme conditions, available support and confirmation by the treating healthcare team.'
      },
      {
        heading: 'Our Cataract Treatment Support Process',
        items: [
          { title: 'Initial Registration', body: 'Contact Susthodisha and register your interest in the free cataract surgery support programme.' },
          { title: 'Eye Examination', body: 'Patients may be guided through an appropriate eye examination to assess vision and identify whether cataracts are present.' },
          { title: 'Medical Assessment', body: "A qualified eye specialist assesses the patient's condition and determines whether cataract surgery is clinically appropriate." },
          { title: 'Eligibility Verification', body: "The patient's eligibility for the support programme is reviewed according to the applicable programme requirements." },
          { title: 'Surgical Treatment Arrangements', body: 'Eligible patients are guided regarding available cataract surgery arrangements and the next steps.' },
          { title: 'Post-Surgery Guidance', body: "Patients receive appropriate guidance regarding follow-up appointments and post-operative care according to their treating doctor's recommendations." }
        ]
      },
      {
        heading: 'Why Choose Susthodisha for Cataract Treatment Support?',
        points: [
          'Community healthcare initiative by Behala Sumangala.',
          'Focus on affordable and accessible eye care.',
          'Support for individuals facing financial difficulties.',
          'Assistance with cataract screening and medical assessment.',
          'Guidance regarding free cataract surgery eligibility.',
          'Convenient location in Thakurpukur, Kolkata.',
          'Accessible to patients from Behala, Joka and Barisha.'
        ]
      }
    ],
    areasHeading: 'Free Cataract Surgery Enquiries in Thakurpukur, Behala & Nearby Areas',
    areasIntro: 'Susthodisha welcomes enquiries from individuals and families residing in:',
    areasOutro: 'If you or a family member is searching for free cataract surgery near you, contact Susthodisha to understand the programme, eligibility and available treatment arrangements.',
    faqs: [
      ['Where can I enquire about free cataract surgery in Thakurpukur?', 'You can contact Susthodisha at Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063.'],
      ['Does Susthodisha offer free cataract surgery?', 'Susthodisha lists a free cataract surgery support programme. Interested patients should contact our team to understand eligibility, current availability and the treatment arrangements.'],
      ['Who is eligible for free cataract surgery?', 'Eligibility depends on the applicable programme requirements, medical assessment and availability of support. Contact Susthodisha for details.'],
      ['Is cataract surgery available for senior citizens?', 'Senior citizens experiencing cataract-related vision difficulties can enquire about eye examinations and eligibility for the programme.'],
      ['Do I need an eye examination before cataract surgery?', "Yes. A qualified eye specialist needs to examine the patient's eyes and determine whether cataract surgery is appropriate."],
      ['How can I register for free cataract surgery?', 'Call 82749 31260 or contact Susthodisha through WhatsApp to enquire about registration, eligibility and available appointments.']
    ],
    ctaTitle: "Don't Let Financial Difficulties Stand Between You and Better Vision",
    ctaText: 'Contact Susthodisha to learn about the programme, eligibility requirements and available treatment arrangements.',
    ctaButton: 'Enquire About Free Cataract Surgery',
    areas: localAreas, address, phone, whatsappGroup
  },
  {
    slug: 'affordable-ambulance-services',
    title: 'Ambulance Services',
    icon: Ambulance,
    seoTitle: 'Affordable Ambulance Service in Thakurpukur, Kolkata | Susthodisha',
    metaDescription: 'Enquire about affordable ambulance arrangements, patient transportation and planned hospital transfers in Thakurpukur, Behala, Joka and nearby areas.',
    pageTitle: 'Affordable Ambulance Service in Thakurpukur, Kolkata – Patient Transportation Support',
    intro: [
      'Susthodisha helps individuals and families enquire about ambulance arrangements and patient transportation support for accessing healthcare facilities.',
      'We understand that arranging safe and convenient medical transportation can be challenging, especially when a patient requires assistance travelling to a hospital, diagnostic centre or healthcare facility.',
      'Our ambulance service aims to make patient transportation arrangements more accessible to residents of Thakurpukur, Behala, Joka, Barisha and surrounding areas.',
      'Whether you need transportation for a hospital visit, medical consultation, diagnostic investigation or planned hospital transfer, contact Susthodisha to enquire about available ambulance arrangements.'
    ],
    tagline: 'Accessible Healthcare Transportation. Care When It Matters.',
    sections: [
      {
        heading: 'About Our Ambulance Services in Thakurpukur',
        paragraphs: [
          'At Susthodisha, we believe that access to healthcare includes access to appropriate medical transportation.',
          'Patients may require ambulance transportation for different reasons, including hospital admissions, scheduled medical appointments, diagnostic investigations and transfers between healthcare facilities.',
          'Our ambulance service helps patients and families enquire about suitable transportation arrangements based on their requirements, patient condition and vehicle availability.',
          'As a community healthcare initiative by Behala Sumangala, we aim to make essential healthcare support more accessible and affordable for local communities.'
        ]
      },
      {
        heading: 'Our Ambulance & Patient Transportation Services',
        items: [
          { title: 'Patient Transportation Services', body: 'Patients who need assistance travelling to a healthcare facility can enquire about ambulance transportation arrangements. This service may be useful for:', points: ['Patients requiring hospital visits.', 'Individuals with mobility difficulties.', 'Patients requiring assistance during transportation.', 'Elderly individuals needing medical transportation.', 'Patients travelling for scheduled medical appointments.'] },
          { title: 'Hospital Transfer Ambulance Services', body: 'Some patients may require transportation between hospitals or healthcare facilities for further medical evaluation or treatment. Families can contact Susthodisha to enquire about suitable ambulance arrangements, depending on patient requirements and availability.' },
          { title: 'Ambulance for Elderly Patients', body: 'Travelling to hospitals and diagnostic centres can be difficult for senior citizens, particularly those with limited mobility. Our ambulance enquiry service helps families explore transportation arrangements for elderly patients who require assistance travelling to healthcare facilities.' },
          { title: 'Ambulance for Medical Appointments', body: 'Patients who need transportation for planned medical consultations, diagnostic tests or hospital follow-up appointments can enquire about available ambulance arrangements.' },
          { title: 'Affordable Ambulance Transportation', body: 'We understand that medical transportation expenses can add to the financial burden of families. Susthodisha aims to help patients enquire about affordable ambulance arrangements and understand the applicable transportation charges before booking.' }
        ]
      },
      {
        heading: 'Why Contact Susthodisha for Ambulance Services?',
        points: [
          'Community-focused healthcare initiative.',
          'Ambulance transportation enquiries.',
          'Support for elderly and mobility-restricted patients.',
          'Assistance with planned hospital transportation.',
          'Affordable transportation options, subject to availability.',
          'Convenient coordination through our Thakurpukur healthcare centre.',
          'Serving patients across Behala, Joka and Barisha.'
        ]
      }
    ],
    areasHeading: 'Ambulance Services in Thakurpukur, Behala, Joka & Nearby Areas',
    areasIntro: 'Susthodisha welcomes ambulance service enquiries from residents of:',
    areasOutro: 'If you are searching for an ambulance service near you, contact Susthodisha to enquire about vehicle availability, transportation charges and pickup arrangements in your locality.',
    faqs: [
      ['Where can I enquire about an affordable ambulance service in Thakurpukur?', 'You can contact Susthodisha at Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063.'],
      ['Does Susthodisha provide ambulance services in Behala?', 'Patients and families from Behala can contact Susthodisha to enquire about ambulance transportation arrangements and availability.'],
      ['Can I book an ambulance for hospital transfer?', 'Yes, you can enquire about ambulance arrangements for planned hospital transfers, subject to patient requirements and vehicle availability.'],
      ['Is ambulance transportation available for senior citizens?', 'Families can enquire about suitable patient transportation arrangements for elderly individuals who have difficulty travelling independently.'],
      ['How much does an ambulance service cost in Kolkata?', 'Ambulance charges depend on the distance, type of vehicle, patient requirements and transportation arrangements. Contact Susthodisha for current pricing.'],
      ['How can I book an ambulance?', 'Call 82749 31260 to enquire about ambulance availability, pickup location, destination and applicable charges.']
    ],
    ctaTitle: 'Need Ambulance Transportation Support?',
    ctaText: 'Contact Susthodisha to enquire about affordable ambulance transportation services in Thakurpukur, Behala, Joka and nearby areas.',
    ctaButton: 'Enquire About Ambulance Services Today.',
    note: 'For a medical emergency, call the local emergency number immediately. Ambulance availability and response arrangements must be confirmed directly with the team.',
    areas: localAreas, address, phone, whatsappGroup
  },
  {
    slug: 'doctor-consultation',
    title: 'Doctor Consultation',
    icon: Stethoscope,
    seoTitle: 'Doctor Consultation in Thakurpukur, Kolkata | Susthodisha',
    metaDescription: 'Affordable general physician and specialist consultation enquiries in Thakurpukur, Behala, Joka and nearby areas. Contact Susthodisha for doctor availability and appointments.',
    pageTitle: 'Doctor Consultation in Thakurpukur, Kolkata – Affordable Medical Consultation for Everyone',
    intro: [
      'Susthodisha provides accessible medical consultation services for individuals and families seeking professional healthcare guidance at affordable costs.',
      'Whether you need a general physician consultation, medical advice for an existing health concern or guidance from a specialist doctor, Susthodisha aims to make quality healthcare more accessible to the local community.',
      'Our healthcare centre welcomes patients from Thakurpukur, Behala, Joka, Barisha, Sakherbazar and surrounding areas.',
      'We believe that timely medical consultation should be accessible to everyone, irrespective of their financial circumstances.'
    ],
    tagline: 'Affordable Doctor Consultation. Accessible Healthcare. Better Living.',
    sections: [
      {
        heading: 'About Our Doctor Consultation Services in Thakurpukur',
        paragraphs: [
          'At Susthodisha, we understand that timely medical advice is an important part of maintaining good health.',
          'Our doctor consultation services help patients discuss their symptoms, medical concerns and healthcare requirements with qualified medical professionals.',
          'From routine health concerns and preventive healthcare to specialist consultations, patients can enquire about available doctors, consultation timings and appointment arrangements.',
          'As a community healthcare initiative by Behala Sumangala, Susthodisha is committed to making essential medical consultation services more affordable and accessible.'
        ]
      },
      {
        heading: 'Our Doctor Consultation Services',
        items: [
          { title: 'General Physician Consultation', body: 'Patients can consult a general physician for:', points: ['Fever and common infections.', 'Headaches and body pain.', 'Digestive health concerns.', 'General weakness and fatigue.', 'Routine health assessments.', 'Follow-up consultations.'] },
          { title: 'Diabetes Consultation', body: 'Patients can enquire about diabetes-related medical consultations for:', points: ['Blood sugar management.', 'Diabetes assessment.', 'Review of existing treatment.', 'Doctor-recommended investigations.', 'Follow-up medical guidance.'] },
          { title: 'Specialist Doctor Consultation', body: 'Some health conditions require assessment by doctors with specific clinical expertise. Susthodisha facilitates access to specialist consultations based on doctor availability and appointment schedules. Contact our team to enquire about available medical specialities and consultation timings.' },
          { title: 'Preventive Health Consultation', body: 'Preventive healthcare helps individuals understand their health requirements and identify potential concerns that may need further medical attention. Patients can seek medical guidance regarding routine health check-ups, recommended investigations and general wellness.' },
          { title: 'Follow-up Medical Consultation', body: 'Patients who have previously received medical treatment may require follow-up consultations to review their health condition and discuss further care. Our team can help patients enquire about available follow-up appointments.' }
        ]
      },
      {
        heading: 'Why Choose Susthodisha for Doctor Consultation?',
        points: [
          'Affordable medical consultation services.',
          'Access to general physician consultations.',
          'Specialist consultation enquiries.',
          'Community-focused healthcare initiative.',
          'Patient-friendly appointment assistance.',
          'Convenient location in Thakurpukur, Kolkata.',
          'Accessible to residents of Behala, Joka and Barisha.'
        ]
      }
    ],
    areasHeading: 'Affordable Doctor Consultation in Thakurpukur, Behala, Joka & Nearby Areas',
    areasIntro: 'Susthodisha welcomes patients from:',
    areasOutro: 'If you are searching for a doctor near you, contact Susthodisha to enquire about available doctors, consultation fees and appointment timings.',
    faqs: [
      ['Where can I find an affordable doctor in Thakurpukur?', 'You can visit Susthodisha at Phulmoti Nibash, Ground Floor, 143 Diamond Harbour Road, Shivaji Colony, Thakurpukur, Kolkata – 700063.'],
      ['Does Susthodisha provide general physician consultations?', 'Yes. Patients can enquire about general physician consultations and available appointment schedules.'],
      ['Are specialist doctors available at Susthodisha?', 'Patients can contact our team to enquire about specialist doctors, their consultation schedules and availability.'],
      ['How much does a doctor consultation cost at Susthodisha?', 'Consultation fees depend on the doctor and speciality. Contact our team for current consultation charges.'],
      ['Can I book a doctor appointment in advance?', 'Yes. Patients can contact Susthodisha by phone or WhatsApp to enquire about available appointment slots.'],
      ['Is Susthodisha accessible from Behala and Joka?', 'Yes. Our centre is situated on Diamond Harbour Road in Thakurpukur and is accessible to residents of Behala, Joka, Barisha and nearby localities.']
    ],
    ctaTitle: 'Your Health Deserves Timely Attention',
    ctaText: 'Visit Susthodisha for affordable doctor consultations in Thakurpukur, Behala, Joka and surrounding areas.',
    ctaButton: 'Book Your Doctor Consultation Today.',
    areas: localAreas, address, phone, whatsappGroup
  }
];

export const serviceAliases = {
  'cataract-surgery': 'free-cataract-surgery'
};
