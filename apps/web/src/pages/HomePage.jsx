
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { services } from '@/data/services.js';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import StatCard from '@/components/StatCard.jsx';
import ServiceCard from '@/components/ServiceCard.jsx';
import OfferCard from '@/components/OfferCard.jsx';
import TestimonialCard from '@/components/TestimonialCard.jsx';
import { 
  Users, 
  Award, 
  IndianRupee, 
  Activity,
  Stethoscope,
  Eye,
  ScanFace,
  Bone,
  Baby,
  HeartPulse,
  Microscope,
  Glasses,
  CheckCircle,
  Calendar,
  ClipboardList,
  Sparkles,
  MapPin
} from 'lucide-react';

const heroImages = [
  { desktop: '/HERO_BANNER_1_desktop_1920x600.jpg', mobile: '/HERO_BANNER_1_mobile_768x1000.jpg', alt: 'Susthodisha healthcare and community support' },
  { desktop: '/HERO_BANNER_2_desktop_1920x600.jpg', mobile: '/HERO_BANNER_2_mobile_768x1000.jpg', alt: 'Susthodisha community health outreach' },
  { desktop: '/HERO_BANNER_3_desktop_1920x600.jpg', mobile: '/HERO_BANNER_3_mobile_768x1000.jpg', alt: 'Susthodisha health camp and patient care' },
  { desktop: '/HERO_BANNER_4_desktop_1920x600.jpg', mobile: '/HERO_BANNER_4_mobile_768x1000.jpg', alt: 'Susthodisha healthcare team' },
  { desktop: '/HERO_BANNER_5_desktop_1920x600.jpg', mobile: '/HERO_BANNER_5_mobile_768x1000.jpg', alt: 'Susthodisha community health services' },
  { desktop: '/BANNER_1_desktop_1920x600.jpg', mobile: '/BANNER_1_mobile_768x1000.jpg', alt: 'Susthodisha health and wellness programme' },
  { desktop: '/BANNER_2_desktop_1920x600.jpg', mobile: '/BANNER_2_mobile_768x1000.jpg', alt: 'Susthodisha patient support programme' },
  { desktop: '/BANNER_3_desktop_1920x600.jpg', mobile: '/BANNER_3_mobile_768x1000.jpg', alt: 'Susthodisha medical outreach' },
  { desktop: '/BANNER_4_desktop_1920x600.jpg', mobile: '/BANNER_4_mobile_768x1000.jpg', alt: 'Susthodisha healthcare services' },
  { desktop: '/BANNER_5_desktop_1920x600.jpg', mobile: '/BANNER_5_mobile_768x1000.jpg', alt: 'Susthodisha community care' },
  { desktop: '/BANNER_6_desktop_1920x600.jpg', mobile: '/BANNER_6_mobile_768x1000.jpg', alt: 'Susthodisha healthcare initiative' },
  { desktop: '/HERO_BANNER_7_desktop_1920x600.jpg', mobile: '/HERO_BANNER_7_mobile_768x1000.jpg', alt: 'Susthodisha community care programme' }
];

function HeroSlideshow() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden bg-slate-900">
      {heroImages.map((image, index) => (
        <div
          key={image.desktop}
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
            index === activeImage ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <picture className="absolute inset-0 block h-full w-full">
            <source media="(max-width: 767px)" srcSet={image.mobile} />
            <img
              src={image.desktop}
              alt={image.alt}
              aria-hidden={index !== activeImage}
              className="h-full w-full scale-[1.28] object-cover object-center sm:scale-[1.18] lg:scale-[1.12]"
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </picture>
        </div>
      ))}
    </div>
  );
}

function HomePage({ onBookingClick }) {
  const stats = [
    { icon: Users, number: '10,000+', label: 'Happy patients' },
    { icon: Award, number: '15+', label: 'Expert doctors' },
    { icon: IndianRupee, number: '₹100', label: 'Starting from' },
    { icon: Activity, number: '98%', label: 'Success rate' }
  ];

  const whyChooseUs = [
    'Affordable pricing for everyone',
    'Trusted by thousands of patients',
    'Team of experienced doctors',
    'Modern diagnostic equipment'
  ];

  const doctors = [
    { icon: Eye, name: 'Eye Specialist / Retina / Surgeon' },
    { icon: Stethoscope, name: 'Medicine' },
    { icon: ScanFace, name: 'Dermatologist' },
    { icon: Bone, name: 'Orthopaedic' },
    { icon: HeartPulse, name: 'Gynaecologist' },
    { icon: Baby, name: 'Child Specialist' }
  ];

  const offers = [
    {
      title: 'Consultation offer',
      price: '₹100',
      description: 'Get expert eye consultation at just ₹100 with our qualified ophthalmologists'
    },
    {
      title: 'Free cataract surgery',
      price: 'FREE',
      description: 'Completely free cataract surgery for eligible patients under our community program'
    },
    {
      title: 'Pathology & imaging tests',
      price: '40% OFF',
      description: 'Save 40% on all pathology and imaging tests, with free home sample collection and report delivery.'
    },
    {
      title: 'Eyeglasses deal',
      price: 'From ₹500',
      description: 'Quality prescription eyeglasses starting at just ₹500 with warranty'
    }
  ];

  const [showAllTestimonials, setShowAllTestimonials] = useState(false);

  // Authentic Google reviews supplied by the clinic.
  const testimonials = [
    {
      rating: 5,
      review: 'I had a wonderful experience at Susthodisha Health Center. The staff were polite, helpful, and supportive. The service was excellent, and the overall environment was welcoming and comfortable. I truly appreciate their care and professionalism. Highly recommended!',
      patientName: 'Rimi Das'
    },
    {
      rating: 5,
      review: 'Doctors and other facilities are really very good and of low cost.',
      patientName: 'Abhishek Das'
    },
    {
      rating: 5,
      review: "As a visitor to Susthodisha in Thakurpukur Bazar, Behala, I'm truly impressed by their commitment to providing affordable healthcare. The Community Health Centre's mission to offer accessible medical services, regardless of financial ...",
      patientName: 'Raj Mondal'
    },
    {
      rating: 5,
      review: "Such a nice clinic. Well Behaviour and good treatment. Don't hesitate to visit. I am totally pleased.",
      patientName: 'Priti Chakraborty'
    },
    {
      rating: 5,
      review: 'The initiative here is very good and every arrangement is professional, all services are satisfied.',
      patientName: 'Puja Chatterjee'
    },
    {
      rating: 5,
      review: 'Very affordable prices providing great services 👍🏻',
      patientName: 'Shilpa Biswas (digitalportraitworld)'
    }
  ];

  const visibleTestimonials = showAllTestimonials
    ? testimonials
    : testimonials.slice(0, 3);

  const processSteps = [
    {
      icon: Calendar,
      title: 'Book appointment',
      description: 'Schedule your visit online or call us'
    },
    {
      icon: ClipboardList,
      title: 'Visit clinic',
      description: 'Come to our clinic at your scheduled time'
    },
    {
      icon: Microscope,
      title: 'Get diagnosis',
      description: 'Receive comprehensive eye examination'
    },
    {
      icon: Sparkles,
      title: 'Start treatment',
      description: 'Begin your personalized care plan'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Eye Care Clinic - Affordable Eye Care Services</title>
        <meta
          name="description"
          content="Healthcare services from Susthodisha, including 40% savings on pathology and imaging tests with free home sample collection and report delivery. Book your appointment today."
        />
      </Helmet>

      <div className="min-h-screen">
        <section className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-slate-950 pt-16 sm:min-h-[620px] sm:pt-12 lg:aspect-[16/5] lg:min-h-[620px] lg:max-h-[720px] lg:pt-0">
          <div className="absolute inset-0 z-0">
            <HeroSlideshow />
          </div>

          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-slate-950/50 via-slate-950/18 to-transparent" />
          <div className="pointer-events-none absolute inset-0 z-10 bg-black/5" />

          <div className="relative z-20 ml-0 mr-auto flex w-full max-w-none justify-start px-5 py-14 text-left sm:px-8 sm:py-16 md:py-20 lg:px-[9vw]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
              className="ml-0 mr-auto w-full max-w-2xl space-y-6 text-left sm:space-y-7 md:space-y-8"
            >
              <h1 className="mx-0 max-w-2xl text-left !text-left text-3xl font-bold leading-[1.12] tracking-tight text-white min-[390px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                Your trusted partner for quality eye care
              </h1>

              <div className="space-y-3 sm:space-y-4 md:space-y-5">
                {[
                  'Expert consultation from ₹100',
                  'Free cataract surgery program',
                  '40% off pathology & imaging tests',
                  'Eyeglasses starting from ₹500'
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.2 + index * 0.1 }}
                    className="flex items-start gap-2.5 sm:items-center sm:gap-3"
                  >
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-400 sm:mt-0 sm:h-6 sm:w-6 md:h-7 md:w-7" />
                    <span className="text-sm font-medium leading-snug text-white min-[390px]:text-base sm:text-lg md:text-xl">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:gap-4 sm:pt-2">
                <Button
                  onClick={onBookingClick}
                  size="lg"
                  className="w-full bg-primary px-6 text-base text-primary-foreground shadow-lg transition-all duration-200 hover:bg-primary/90 active:scale-[0.98] sm:w-auto sm:px-8 sm:text-lg"
                >
                  Book appointment
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-2 border-white bg-white/10 px-6 text-base text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-primary active:scale-[0.98] sm:w-auto sm:px-8 sm:text-lg"
                  onClick={() => window.open('tel:+918274931260')}
                >
                  Call now
                </Button>
              </div>
            </motion.div>
          </div>

        </section>

        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <StatCard
                  key={index}
                  icon={stat.icon}
                  number={stat.number}
                  label={stat.label}
                  delay={index * 0.1}
                />
              ))}
            </div>
            <div className="flex justify-center mt-12">
              <Button
                onClick={() => document.querySelector('#services').scrollIntoView({ behavior: 'smooth' })}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 active:scale-[0.98]"
              >
                View all services
              </Button>
            </div>
          </div>
        </section>

        <section id="services" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
                Our services
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Healthcare support and services for individuals and families
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <ServiceCard
                  key={index}
                  icon={service.icon}
                  title={service.title}
                  description={service.intro?.[0] || service.summary || 'Explore this healthcare service and contact Susthodisha for details about availability.'}
                  href={`/services/${service.slug}`}
                  delay={index * 0.06}
                />
              ))}
            </div>
            <div className="flex justify-center mt-10">
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                <Link to="/services">View all services</Link>
              </Button>
            </div>

          </div>
        </section>



        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10 md:mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-[0.12em] text-primary mb-2">
                Our Specialists
              </h2>
              <p className="text-sm md:text-base text-muted-foreground">
                Experienced specialists providing care across multiple medical fields
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 md:gap-y-12">
              {doctors.map((doctor, index) => (
                <motion.div
                  key={doctor.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="flex flex-col items-center text-center px-3"
                >
                  <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-primary/[0.07] ring-1 ring-primary/10 sm:h-32 sm:w-32">
                    <doctor.icon
                      aria-hidden="true"
                      strokeWidth={1.7}
                      className="h-14 w-14 text-primary sm:h-16 sm:w-16"
                    />
                  </div>
                  <h3 className="text-sm md:text-base font-semibold uppercase tracking-wide text-foreground">
                    {doctor.name}
                  </h3>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center mt-10 md:mt-12">
              <Button
                onClick={onBookingClick}
                variant="outline"
                className="rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-5 text-sm font-semibold"
              >
                Book appointment
              </Button>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
                Special offers
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Take advantage of our limited-time healthcare offers
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {offers.map((offer, index) => (
                <OfferCard
                  key={index}
                  title={offer.title}
                  price={offer.price}
                  description={offer.description}
                  delay={index * 0.1}
                  onBookClick={onBookingClick}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
                Patient testimonials
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Hear from our satisfied patients
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {visibleTestimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  rating={testimonial.rating}
                  review={testimonial.review}
                  patientName={testimonial.patientName}
                  delay={index * 0.1}
                />
              ))}
            </div>

            <div className="flex justify-center mt-12">
              <Button
                size="lg"
                variant="outline"
                onClick={() => setShowAllTestimonials((current) => !current)}
                aria-expanded={showAllTestimonials}
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 active:scale-[0.98]"
              >
                {showAllTestimonials ? 'Show fewer reviews' : 'View more reviews'}
              </Button>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
                How it works
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Simple steps to better vision
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-card rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                        {index + 1}
                      </div>
                      <step.icon className="w-10 h-10 text-primary" />
                      <h3 className="text-xl font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/30" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-12 md:p-16 text-center shadow-2xl"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6" style={{ letterSpacing: '-0.02em' }}>
                Visit us today
              </h2>
              <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto mb-8">
                143, Diamond Harbour Road, Sivaji Colony Kolkata - 700063. Near Porawasothatola Signal, Phulmoti Nibas Ground Floor.
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 text-lg px-8 transition-all duration-200 active:scale-[0.98]"
                onClick={() => window.open('https://www.google.com/maps/place/Susthodisha/@22.4683804,88.3058902,17z/data=!3m1!4b1!4m6!3m5!1s0x3a027b6ff0b222af:0xd09d2dcbe44fba55!8m2!3d22.4683804!4d88.3084651!16s%2Fg%2F11s58mjmwp?entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D', '_blank', 'noopener,noreferrer')}
              >
                <MapPin className="w-5 h-5 mr-2" />
                Get directions
              </Button>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}

export default HomePage;
