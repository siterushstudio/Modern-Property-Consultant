/**
 * VERTEX PROPERTY CONSULTANTS — Central Configuration
 * ────────────────────────────────────────────────────
 * Website settings edit karne ke liye ye file use karo.
 * Properties (categories, properties, prices, photos) → properties.js mein edit karo.
 *
 * HOW TO USE:
 * 1. Find the section you want to edit (use the headings below).
 * 2. Change the text, images, or links.
 * 3. Property changes → edit properties.js (not this file).
 * 4. Save and refresh your browser.
 *
 * When updating seo.canonicalUrl, also update robots.txt and sitemap.xml.
 */
const SITE_CONFIG = {

  // ====================================
  // SITE SETTINGS
  // ====================================
  site: {
    name: "Vertex Property Consultants",
    location: "Vijay Nagar, Indore",
    tagline: "Professional property advisory for buyers, sellers, and investors.",
    logo: {
      type: "text",
      text: "Vertex Property",
      image: "",
      imageAlt: "Vertex Property Consultants Logo",
    },
  },

  // ====================================
  // NAVIGATION SETTINGS
  // ====================================
  navbar: {
    cta: {
      label: "Book Consultation",
      href: "#contact",
    },
    links: [
      { label: "Services", href: "#services" },
      { label: "Categories", href: "#categories" },
      { label: "Listings", href: "#properties" },
      { label: "Why Us", href: "#why-us" },
      { label: "Reviews", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },

  // ====================================
  // SEO SETTINGS
  // ====================================
  seo: {
    title: "Vertex Property Consultants | Professional Property Advisory in Indore",
    description:
      "Expert property consultancy in Indore — buy, sell, rent, and invest in apartments, villas, commercial spaces, and residential plots with trusted advisory services.",
    keywords:
      "property consultant indore, real estate advisory, buy property indore, sell property, rental assistance, property investment, commercial property, residential plots",
    canonicalUrl: "https://example.com/",
    ogImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=630&fit=crop",
    twitterHandle: "@vertexproperty",
    locale: "en_IN",
    sitemapUrl: "https://example.com/sitemap.xml",
    robots: {
      allowAll: true,
      disallow: [],
    },
  },

  // ====================================
  // THEME SETTINGS
  // ====================================
  theme: {
    mode: "light",
    colors: {
      background: "#FFFFFF",
      backgroundSecondary: "#F5F7FA",
      backgroundElevated: "#FFFFFF",
      surface: "#FFFFFF",
      surfaceHover: "#EEF2F7",
      border: "rgba(15, 43, 74, 0.10)",
      borderStrong: "rgba(15, 43, 74, 0.22)",
      textPrimary: "#0F2B4A",
      textSecondary: "#4A6278",
      textMuted: "#8A9BB0",
      accent: "#1B4F8A",
      accentLight: "#2A6CB5",
      accentDark: "#0F2B4A",
      accentGlow: "rgba(27, 79, 138, 0.15)",
      success: "#2E7D5A",
      overlay: "rgba(15, 43, 74, 0.75)",
      heroOverlay: "linear-gradient(135deg, rgba(15,43,74,0.88) 0%, rgba(15,43,74,0.55) 45%, rgba(15,43,74,0.72) 100%)",
    },
    fonts: {
      display: "'Plus Jakarta Sans', system-ui, sans-serif",
      body: "'DM Sans', system-ui, sans-serif",
      googleFontsUrl:
        "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
    },
    borderRadius: {
      sm: "6px",
      md: "10px",
      lg: "14px",
      xl: "20px",
      full: "999px",
    },
    animation: {
      duration: "0.6s",
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    },
  },

  // ====================================
  // HERO SECTION
  // ====================================
  hero: {
    eyebrow: "Property Consultancy · Indore",
    title: "Smart Property",
    titleAccent: "Decisions",
    subtitle:
      "From residential apartments to commercial investments — we provide clear, data-driven property advisory so you buy, sell, and invest with confidence.",
    buttons: [
      { label: "Browse Listings", href: "#properties", style: "primary" },
      { label: "Our Services", href: "#services", style: "secondary" },
    ],
    images: {
      desktop: {
        url: "https://res.cloudinary.com/do7l7ktlw/image/upload/q_auto/f_auto/v1781298475/7447d815-aaf1-4775-b083-b59f420830ab_pamvpe.png",
        alt: "Modern commercial building with glass facade",
      },
      mobile: {
        url: "https://res.cloudinary.com/do7l7ktlw/image/upload/q_auto/f_auto/v1781298478/bb44c001-e61c-427e-a0a1-b702b7b64816_bhd9fh.png",
        alt: "Professional office interior with city views",
      },
    },
    scrollIndicator: true,
  },

  // ====================================
  // PROPERTY SERVICES SECTION
  // ====================================
  services: {
    eyebrow: "Our Services",
    title: "Complete Property Solutions",
    subtitle: "End-to-end advisory for every stage of your property journey — backed by local market expertise and transparent guidance.",
    items: [
      {
        title: "Buy Property",
        description: "Find the right home or investment with verified listings, site visits, and negotiation support tailored to your budget.",
        icon: "buy",
      },
      {
        title: "Sell Property",
        description: "Maximize your property value with professional valuation, marketing, and buyer screening for a smooth sale.",
        icon: "sell",
      },
      {
        title: "Rental Assistance",
        description: "Tenant and landlord support — from property search and lease drafting to rent collection and maintenance coordination.",
        icon: "rent",
      },
      {
        title: "Property Investment",
        description: "Strategic investment guidance for residential and commercial assets with ROI analysis and market trend insights.",
        icon: "invest",
      },
      {
        title: "Property Consultation",
        description: "One-on-one advisory sessions for legal checks, documentation, pricing strategy, and portfolio planning.",
        icon: "consult",
      },
    ],
  },

  // ====================================
  // PROPERTY CATEGORIES SECTION
  // ====================================
  propertyCategories: {
    eyebrow: "Property Types",
    title: "Explore by Category",
    subtitle: "Whether you need a family apartment, a villa, commercial space, or a residential plot — we help you find the right fit.",
    items: [
      {
        title: "Apartments",
        description: "Modern flats and gated community residences across prime Indore locations.",
        image: {
          url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
          alt: "Modern apartment building exterior",
        },
        href: "properties.html#apartments",
      },
      {
        title: "Villas",
        description: "Independent villas and premium bungalows with spacious layouts and private amenities.",
        image: {
          url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
          alt: "Contemporary villa with landscaped garden",
        },
        href: "properties.html#villas",
      },
      {
        title: "Commercial Spaces",
        description: "Office units, retail shops, and commercial plots for business growth and rental income.",
        image: {
          url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop",
          alt: "Modern commercial office space interior",
        },
        href: "properties.html#commercial-spaces",
      },
      {
        title: "Residential Plots",
        description: "Approved residential plots and land parcels in developing and established neighbourhoods.",
        image: {
          url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
          alt: "Residential land plot with open sky",
        },
        href: "properties.html#residential-plots",
      },
    ],
  },

  // ====================================
  // WHY CHOOSE US SECTION
  // ====================================
  whyChooseUs: {
    eyebrow: "Why Choose Us",
    title: "Trusted Property Advisory",
    subtitle: "We combine local market knowledge with a client-first approach — delivering clarity, transparency, and results at every step.",
    image: {
      url: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&h=700&fit=crop",
      alt: "Professional property consultants in a meeting",
    },
    items: [
      {
        title: "Local Market Expertise",
        description: "Deep knowledge of Indore neighbourhoods, pricing trends, and upcoming development corridors.",
      },
      {
        title: "Verified Listings",
        description: "Every property is screened for documentation, location value, and genuine seller credentials.",
      },
      {
        title: "Transparent Process",
        description: "Clear fee structures, honest advice, and no hidden charges — you always know where you stand.",
      },
      {
        title: "End-to-End Support",
        description: "From site visits and due diligence to registration and handover — we manage the full journey.",
      },
    ],
    stats: [
      { value: "500+", label: "Properties Advised" },
      { value: "12+", label: "Years Experience" },
      { value: "98%", label: "Client Satisfaction" },
    ],
  },

  // ====================================
  // TESTIMONIALS SECTION
  // ====================================
  testimonials: {
    eyebrow: "Client Testimonials",
    title: "What Our Clients Say",
    items: [
      {
        quote:
          "Vertex helped us find a 3BHK in Vijay Nagar within our budget. Their team handled every site visit professionally and guided us through the entire registration process without any stress.",
        author: "Rahul Sharma",
        role: "Home Buyer",
        avatar: {
          url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
          alt: "Rahul Sharma",
        },
        rating: 5,
      },
      {
        quote:
          "We sold our commercial shop in just 45 days through Vertex. Their market pricing analysis and buyer network made the difference. Highly recommend for business property transactions.",
        author: "Meera Patel",
        role: "Commercial Property Owner",
        avatar: {
          url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
          alt: "Meera Patel",
        },
        rating: 5,
      },
      {
        quote:
          "As a first-time investor, I needed someone I could trust. Vertex provided detailed ROI projections and helped me secure a rental apartment with excellent returns. Professional and responsive throughout.",
        author: "Amit Verma",
        role: "Property Investor",
        avatar: {
          url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
          alt: "Amit Verma",
        },
        rating: 5,
      },
    ],
  },

  // ====================================
  // FAQ SECTION
  // ====================================
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    subtitle: "Common questions about our property consultancy services — answered clearly.",
    items: [
      {
        question: "What services does Vertex Property Consultants offer?",
        answer:
          "We offer comprehensive property services including buying assistance, selling support, rental management, investment advisory, and one-on-one property consultation for residential and commercial assets in Indore and surrounding areas.",
      },
      {
        question: "How do I schedule a property consultation?",
        answer:
          "You can book a consultation through our contact form, WhatsApp, or phone. We typically respond within 24 hours and offer both in-office and on-site meetings based on your preference.",
      },
      {
        question: "Do you help with home loans and legal documentation?",
        answer:
          "Yes. We connect you with trusted banking partners for home loan assistance and guide you through title verification, agreement drafting, stamp duty, and registration procedures.",
      },
      {
        question: "Are your property listings verified?",
        answer:
          "Every listing in our portfolio is verified for ownership documents, location accuracy, and fair market pricing before being presented to clients.",
      },
      {
        question: "Do you assist NRI clients remotely?",
        answer:
          "Absolutely. We provide virtual property tours, video walkthroughs, and remote transaction support for NRI buyers and investors, including Power of Attorney coordination where required.",
      },
    ],
  },

  // ====================================
  // CONTACT SECTION
  // ====================================
  contact: {
    eyebrow: "Contact Us",
    title: "Start Your Property Journey",
    subtitle:
      "Book a free consultation, enquire about a listing, or ask about investment opportunities — our team responds within 24 hours.",
    info: {
      address: "Office 204, Business Square, AB Road, Vijay Nagar, Indore 452010",
      phone: "+91 98765 43210",
      email: "consult@vertexproperty.in",
      hours: "Mon – Sat: 9:30 AM – 6:30 PM",
    },
    whatsapp: {
      enabled: true,
      phone: "919876543210",
      defaultMessage: "Hello! I'd like to enquire about property consultancy services with Vertex Property Consultants.",
      label: "Chat on WhatsApp",
      subtitle: "Quick responses · Free initial consultation",
      buttonText: "Message on WhatsApp",
    },
    map: {
      type: "embed",
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.0!2d75.8983!3d22.7196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd4ba0c6c0f1%3A0x3b4d3b4d3b4d3b4d!2sVijay%20Nagar%2C%20Indore!5e0!3m2!1sen!2sin!4v1717948800000!5m2!1sen!2sin",
      title: "Vertex Property Consultants, Vijay Nagar, Indore",
      openInMapsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Vijay+Nagar+Indore",
      directionsLabel: "Get Directions",
    },
  },

  // ====================================
  // CONTACT FORM SECTION
  // ====================================
  contactFormSection: {
    title: "Send Us a Message",
    description:
      "Tell us about your property requirements — buying, selling, renting, or investing — and we'll get back to you promptly.",
    buttonText: "Send Message",
    sendingText: "Sending...",
    successMessage: "Thank you! Your enquiry has been received. Our team will contact you within 24 hours.",
    errorMessage: "Something went wrong. Please try again or contact us by phone.",
    missingKeyMessage:
      "Form is not configured yet. Please add your Web3Forms Access Key in FORM SETTINGS below.",
    fields: {
      name: {
        label: "Full Name",
        placeholder: "Enter your full name",
        required: true,
      },
      email: {
        label: "Email Address",
        placeholder: "Enter your email address",
        required: true,
      },
      phone: {
        label: "Phone Number",
        placeholder: "Enter your phone number",
        required: false,
      },
      message: {
        label: "Your Message",
        placeholder: "Property enquiry, consultation request, or investment question...",
        required: true,
      },
    },
  },

  // ====================================
  // FORM SETTINGS
  // ====================================
  contactForm: {
    enabled: false,
    provider: "web3forms",
    accessKey: "",
    emailSubject: "New Property Enquiry — Vertex Property Consultants",
    replyToField: "email",
  },

  // ====================================
  // SOCIAL LINKS
  // ====================================
  social: [
    { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
    { platform: "facebook", url: "https://facebook.com", label: "Facebook" },
    { platform: "twitter", url: "https://twitter.com", label: "Twitter" },
    { platform: "linkedin", url: "https://linkedin.com", label: "LinkedIn" },
  ],

  // ====================================
  // FOOTER SECTION
  // ====================================
  footer: {
    description:
      "Professional property consultancy in Indore — helping buyers, sellers, and investors make confident real estate decisions with expert advisory and verified listings.",
    copyright: "© 2026 Vertex Property Consultants. All rights reserved.",
    links: [
      { label: "Privacy Policy", popup: "privacy" },
      { label: "Terms of Service", popup: "terms" },
    ],
  },

  // ====================================
  // PRIVACY POLICY POPUP
  // ====================================
  privacyPolicy: {
    enabled: true,
    title: "Privacy Policy",
    lastUpdated: "Last updated: June 2026",
    closeLabel: "Close",
    intro:
      "Vertex Property Consultants respects your privacy. This policy explains how we collect, use, and safeguard your personal information when you visit our website.",
    sections: [
      {
        heading: "Information We Collect",
        text: "We may collect information you provide through our contact form, such as your name, email address, phone number, and message content.",
      },
      {
        heading: "How We Use Your Information",
        text: "Your information is used to respond to property enquiries, schedule consultations, and communicate regarding your requests.",
      },
      {
        heading: "Cookies & Analytics",
        text: "This website may use cookies to improve user experience and analyze traffic. You can disable cookies through your browser settings.",
      },
      {
        heading: "Third-Party Services",
        text: "We use trusted third-party services such as contact form providers, map embeds, and social media links with their own privacy policies.",
      },
      {
        heading: "Data Security",
        text: "We take reasonable steps to protect your information. However, no internet transmission method is 100% secure.",
      },
      {
        heading: "Contact Us",
        text: "For privacy-related questions, please reach out through the contact section on this website.",
      },
    ],
  },

  // ====================================
  // TERMS OF SERVICE POPUP
  // ====================================
  termsOfService: {
    enabled: true,
    title: "Terms of Service",
    lastUpdated: "Last updated: June 2026",
    closeLabel: "Close",
    intro:
      "By accessing and using the Vertex Property Consultants website, you agree to the following terms and conditions.",
    sections: [
      {
        heading: "Acceptance of Terms",
        text: "By visiting this website or submitting a contact form, you agree to be bound by these Terms of Service.",
      },
      {
        heading: "Use of Website",
        text: "You may use this website for lawful purposes only. Misuse or unauthorized access attempts are prohibited.",
      },
      {
        heading: "Property Listings & Pricing",
        text: "Property details and prices are subject to change without prior notice. Images are for representation purposes. Availability is confirmed only upon written agreement.",
      },
      {
        heading: "Intellectual Property",
        text: "All text, images, logos, and design elements are the property of Vertex Property Consultants unless otherwise stated.",
      },
      {
        heading: "Limitation of Liability",
        text: "We are not liable for damages arising from your use of this website. Use of the site is at your own risk.",
      },
      {
        heading: "Changes to Terms",
        text: "We may update these Terms of Service at any time. Continued use constitutes acceptance of updated terms.",
      },
      {
        heading: "Contact Us",
        text: "For questions about these terms, please contact us through the contact section on this website.",
      },
    ],
  },

};
