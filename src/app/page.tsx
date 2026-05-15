"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSmallSizeMediumTitles"
        background="blurBottom"
        cardStyle="glass-depth"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Gallery",
          id: "gallery",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Dr. Issam Chihrar"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      logoText="Dr. Issam Chihrar"
      description="Your Smile Deserves Excellence. Premium cosmetic dentistry, implants, and orthodontics in Agadir."
      buttons={[
        {
          text: "Book an Appointment",
          href: "#contact",
        },
        {
          text: "WhatsApp Consultation",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/empty-stomatology-orthodontic-hospital-cabinet-with-nobody-it-equipped-with-modern-furniture-teet_482257-2882.jpg"
      imageAlt="Luxury Dental Clinic Clinic"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "1000+ Smiles Treated",
        "5-Star Patient Satisfaction",
        "Advanced Dental Technology",
        "Emergency Care Available",
        "Trusted by Agadir Families",
        "Certified Specialists",
        "Pain-Free Procedures",
      ]}
      title="Trusted by 1000+ Patients in Agadir"
      description="Experience excellence with our highly recommended dental solutions."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Hollywood Smile",
          description: "Ultra-white natural veneers and custom smile makeovers.",
          tag: "Cosmetic",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-stylish-young-woman_158538-3964.jpg",
        },
        {
          id: "f2",
          title: "Dental Implants",
          description: "Permanent and aesthetic tooth replacement solutions.",
          tag: "Implants",
          imageSrc: "http://img.b2bpic.net/free-photo/concept-interior-new-modern-dental-clinic-office-dental-equipment_613910-6062.jpg",
        },
        {
          id: "f3",
          title: "Orthodontics",
          description: "Modern teeth alignment for adults and teens.",
          tag: "Braces",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-person-with-tooth-gems_52683-157338.jpg",
        },
      ]}
      title="Our Services"
      description="Precision, aesthetics, and confidence delivered through state-of-the-art technology."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardOne
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "g1",
          name: "Veneer Result 1",
          price: "Before/After",
          imageSrc: "http://img.b2bpic.net/free-photo/front-close-view-young-girl-smiling-pink_179666-1710.jpg",
        },
        {
          id: "g2",
          name: "Implant Result 1",
          price: "Before/After",
          imageSrc: "http://img.b2bpic.net/free-photo/young-patient-black-goggles-getting-her-teeth-treated-by-female-hygienist-using-dental-curing-light_343059-402.jpg",
        },
        {
          id: "g3",
          name: "Whitening Result",
          price: "Before/After",
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-girl-with-hand-face_23-2148136165.jpg",
        },
        {
          id: "g4",
          name: "Orthodontics Result",
          price: "Before/After",
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-couple-casual-clothes-man-woman-happy-positive-smiling-cheerfully-standing-white-wall_141793-101769.jpg",
        },
        {
          id: "g5",
          name: "Veneer Result 2",
          price: "Before/After",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-stylish-brunette-woman-posing-smiling_23-2149021868.jpg",
        },
        {
          id: "g6",
          name: "Restorative Result",
          price: "Before/After",
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-examining-mouth-patient_273609-13097.jpg",
        },
      ]}
      title="Smile Gallery"
      description="See the transformation of our patient's smiles."
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      tag="About Dr. Issam"
      title="Precision. Aesthetics. Confidence."
      buttons={[
        {
          text: "Learn More",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          handle: "@patient",
          testimonial: "The best dental experience I've had in Agadir. Professional and incredible results.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-african-american-doctor-home-visit_637285-11276.jpg",
        },
        {
          id: "t2",
          name: "Ahmed M.",
          handle: "@patient",
          testimonial: "My Hollywood Smile changed my confidence completely.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/doctor-posing-with-her-patient_23-2148813496.jpg",
        },
        {
          id: "t3",
          name: "Laila B.",
          handle: "@patient",
          testimonial: "Very professional, clean, and reassuring. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-man-his-financial-advisor-shaking-hands-after-meeting-office_637285-1192.jpg",
        },
        {
          id: "t4",
          name: "Karim Z.",
          handle: "@patient",
          testimonial: "Fast, reliable, and painless treatments. Fantastic clinic.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe_273609-12663.jpg",
        },
        {
          id: "t5",
          name: "Fatima S.",
          handle: "@patient",
          testimonial: "Modern clinic, high standards. Truly life-changing care.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/diversion-gente-alegria-felicidad-mujer_1301-1617.jpg",
        },
      ]}
      showRating={true}
      title="Patient Stories"
      description="What our patients say about their experience with us."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "1000+",
          title: "Smiles Created",
          description: "Happy patients served.",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-doctor-speaking-with-patient_23-2147896697.jpg",
        },
        {
          id: "m2",
          value: "5.0",
          title: "Google Rating",
          description: "Consistently rated by patients.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-male-working-nurse_23-2150829865.jpg",
        },
        {
          id: "m3",
          value: "10+",
          title: "Years Experience",
          description: "Dedicated dental expertise.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-image-dentist-examining-female-s-teeth-dentistry_613910-11817.jpg",
        },
      ]}
      title="Our Excellence"
      description="Metrics that define our standard of care."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Get in touch"
      title="Start Your Smile Transformation Today"
      description="Limited consultation slots available this week. Book your appointment now."
      buttons={[
        {
          text: "Book via WhatsApp",
          href: "#",
        },
        {
          text: "Call the Clinic",
          href: "tel:+",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Dr. Issam Chihrar"
      columns={[
        {
          title: "Clinic",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
