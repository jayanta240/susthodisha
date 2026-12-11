
import React, { useEffect, useState } from 'react';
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
  Microscope,
  Glasses,
  CheckCircle,
  Calendar,
  ClipboardList,
  Sparkles,
  MapPin
} from 'lucide-react';

const heroImages = [
  { src: '/1.jpeg', alt: 'Susthodisha community health service reception' },
  { src: '/2.jpeg', alt: 'Susthodisha community health outreach' },
  { src: '/3.jpeg', alt: 'Susthodisha health camp serving children and families' },
  { src: '/4.jpeg', alt: 'Susthodisha healthcare team' },
  { src: '/5.jpeg', alt: 'Susthodisha community health centre' },
  { src: '/6.jpeg', alt: 'Susthodisha community health consultation' }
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
    <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[600px]">
      {heroImages.map((image, index) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          aria-hidden={index !== activeImage}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
            index === activeImage ? 'opacity-100' : 'opacity-0'
          }`}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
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

  const services = [
    {
      icon: Stethoscope,
      title: 'General consultation',
      description: 'Comprehensive eye health checkups with experienced ophthalmologists at affordable rates'
    },
    {
      icon: Eye,
      title: 'Complete eye care',
      description: 'Advanced treatments for cataracts, glaucoma, and other eye conditions with modern equipment'
    },
    {
      icon: Microscope,
      title: 'Eye diagnostics',
      description: 'State-of-the-art diagnostic services including retinal scans and visual field tests'
    },
    {
      icon: Glasses,
      title: 'Eyeglasses & lenses',
      description: 'Wide range of prescription glasses and contact lenses at competitive prices'
    }
  ];

  const whyChooseUs = [
    'Affordable pricing for everyone',
    'Trusted by thousands of patients',
    'Team of experienced doctors',
    'Modern diagnostic equipment'
  ];

  const doctors = [
    {
      image: '/EYE ICON.png',
      name: 'Eye Specialist / Retina / Surgeon'
    },
    {
      image: '/MEDICINE ICON.png',
      name: 'Medicine'
    },
    {
      image: '/DERMATOGY ICON.png',
      name: 'Dermatologist'
    },
    {
      image: '/ORTHOPAEDIC ICON.jpg.jpeg',
      name: 'Orthopaedic'
    },
    {
      image: '/GYNAECOLOGIST ICON.jfif.jpeg',
      name: 'Gynaecologist'
    },
    {
      image: '/CHILD ICON.png',
      name: 'Child Specialist'
    }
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
      title: 'Diagnostics discount',
      price: '40% OFF',
      description: 'Save 40% on all eye diagnostic tests including retinal scans and field tests'
    },
    {
      title: 'Eyeglasses deal',
      price: 'From ₹500',
      description: 'Quality prescription eyeglasses starting at just ₹500 with warranty'
    }
  ];

  const testimonials = [
    {
      rating: 5,
      review: 'Very caring and affordable service. The doctors took their time to explain everything and the staff was extremely helpful.',
      patientName: 'Meera Desai'
    },
    {
      rating: 5,
      review: 'Excellent experience. Got my cataract surgery done here and the results are amazing. Highly recommend their services.',
      patientName: 'Amit Verma'
    },
    {
      rating: 5,
      review: 'Best eye clinic in the city. Modern equipment and professional staff. My whole family comes here for eye care.',
      patientName: 'Lakshmi Iyer'
    }
  ];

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
          content="Expert eye care services starting from ₹100. Free cataract surgery, 40% OFF diagnostics, and eyeglasses from ₹500. Book your appointment today."
        />
      </Helmet>

      <div className="min-h-screen">
        <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-slate-950">
          <div className="absolute inset-0 z-0">
            <HeroSlideshow />
          </div>

          <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-950/15" />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/35 via-transparent to-slate-950/10" />

          <div className="relative z-20 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
              className="max-w-3xl space-y-7 md:space-y-8"
            >
              <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Your trusted partner for quality eye care
              </h1>

              <div className="space-y-4 md:space-y-5">
                {[
                  'Expert consultation from ₹100',
                  'Free cataract surgery program',
                  'Diagnostics at 40% discount',
                  'Eyeglasses starting from ₹500'
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="h-6 w-6 flex-shrink-0 text-emerald-400 md:h-7 md:w-7" />
                    <span className="text-base font-medium text-white sm:text-lg md:text-xl">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:gap-4">
                <Button
                  onClick={onBookingClick}
                  size="lg"
                  className="bg-primary px-8 text-base text-primary-foreground shadow-lg transition-all duration-200 hover:bg-primary/90 active:scale-[0.98] sm:text-lg"
                >
                  Book appointment
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white bg-white/10 px-8 text-base text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-primary active:scale-[0.98] sm:text-lg"
                  onClick={() => window.open('tel:+918274931260')}
                >
                  Call now
                </Button>
              </div>
            </motion.div>
          </div>

          <div className="pointer-events-none absolute bottom-5 right-6 z-20 flex items-center gap-2 sm:bottom-7 sm:right-9">
            {heroImages.map((image, index) => (
              <span
                key={image.src}
                className={`h-1.5 rounded-full transition-all duration-500 ${index === 0 ? 'w-7 bg-white' : 'w-1.5 bg-white/60'}`}
              />
            ))}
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
                Comprehensive eye care solutions tailored to your needs
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <ServiceCard
                  key={index}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <img
                  src="/clinic-reception.jpg"
                  alt="Susthodisha eye clinic reception area"
                  className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <h2 className="text-4xl md:text-5xl font-bold" style={{ letterSpacing: '-0.02em' }}>
                  Why choose us
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We're committed to providing accessible, high-quality eye care for everyone in our community
                </p>
                <div className="space-y-4 pt-4">
                  {whyChooseUs.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-5 h-5 text-secondary" />
                      </div>
                      <span className="text-lg text-foreground">{item}</span>
                    </motion.div>
                  ))}
                </div>
                <Button
                  onClick={onBookingClick}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground mt-8 transition-all duration-200 active:scale-[0.98]"
                >
                  Learn more
                </Button>
              </motion.div>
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
                  <div className="flex items-center justify-center w-full h-36 sm:h-40 mb-4">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      loading="lazy"
                      className="max-h-full max-w-[220px] w-full object-contain"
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
              {testimonials.map((testimonial, index) => (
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
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 active:scale-[0.98]"
              >
                View more reviews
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
