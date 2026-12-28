import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Language = 'en' | 'kn' | 'hi';

const LANG_STORAGE_KEY = 'hs_lang_v1';

export const LANGUAGE_OPTIONS: { code: Language; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'kn', short: 'ಕನ್ನಡ', label: 'ಕನ್ನಡ' },
  { code: 'hi', short: 'हिं', label: 'हिन्दी' }
];

export interface TranslationDict {
  nav: {
    home: string;
    about: string;
    services: string;
    process: string;
    stylists: string;
    pricing: string;
    reviews: string;
    gallery: string;
    faq: string;
    contact: string;
    call: string;
    bookNow: string;
    salonNavigation: string;
    callReception: string;
    bookOnline: string;
    subtitle: string;
    unisex: string;
    languageLabel: string;
  };
  hero: {
    whatsappConsult: string;
    precisionStyling: string;
    salonLocationTag: string;
    estBadge: string;
    titleLine1: string;
    titleLine2: string;
    descPrefix: string;
    descStrong: string;
    descSuffix: string;
    bookVip: string;
    reviewsSuffix: string;
    modernBadge: string;
    rightTitle1: string;
    rightTitle2: string;
    rightDesc: string;
    openNow: string;
    closedNow: string;
    closesAt: string;
    opensAt: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
    happyClients: string;
    keyServices: string;
  };
  marquee: string[];
  about: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    sinceTag: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    highlights: [string, string, string, string];
    statYears: string;
    statYearsDesc: string;
    statRating: string;
    statRatingDesc: string;
    statClients: string;
    statClientsDesc: string;
    statSafe: string;
    statSafeDesc: string;
    tourCaption: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filterBy: string;
    allServices: string;
    womenGirls: string;
    menBoys: string;
    showingWomen: string;
    showingMen: string;
    showingAllPrefix: string;
    servicesWord: string;
    searchPlaceholder: string;
    featured: string;
    book: string;
    viewMore: string;
    viewAll: string;
    showLess: string;
    showing: string;
    of: string;
    treatments: string;
  };
  howWeWork: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    cta: string;
    steps: Array<{
      title: string;
      subtitle: string;
      description: string;
      highlight: string;
    }>;
  };
  stylists: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    badge: string;
    available: string;
    bookWith: string;
  };
  pricing: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tabCombos: string;
    tabMembership: string;
    tabSingle: string;
    mostBooked: string;
    mostPopularVip: string;
    save: string;
    inclusions: string;
    bookCombo: string;
    includedPrivileges: string;
    join: string;
  };
  reviews: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    verifiedRating: string;
    basedOn: string;
    writeReview: string;
    reviewExternal: string;
    distribution: string;
    verifiedClient: string;
    recommended: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    beforeAfterTitle: string;
    realResult: string;
    beforeAfterSub: string;
    zeroFrizz: string;
    bookTreatmentWa: string;
    viewPhoto: string;
  };
  instagram: {
    heading: string;
    hint: string;
    followPrefix: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    consultTitle: string;
    consultSub: string;
    askWa: string;
    items: Record<string, { q: string; a: string }>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    cardTitle: string;
    addressLabel: string;
    phoneLabel: string;
    tapToCall: string;
    hoursLabel: string;
    hoursText: string;
    open7Days: string;
    paymentLabel: string;
    whatsappDesk: string;
    directCall: string;
    followInstagram: string;
    mapTitle: string;
    directionsBtn: string;
  };
  footer: {
    subtitle: string;
    description: string;
    yearsBadge: string;
    navigation: string;
    signatureMenu: string;
    salonAndHours: string;
    operatingHours: string;
    rights: string;
    replayIntro: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
    directions: string;
    bookNow: string;
  };
  booking: {
    badge: string;
    title: string;
    subtitle: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    anyExpert: string;
    nextAvailable: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    notesPlaceholder: string;
    promoPlaceholder: string;
    apply: string;
    applied: string;
    estimatedLabel: string;
    callUs: string;
    sendWa: string;
  };
}

const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      process: 'Process',
      stylists: 'Stylists',
      pricing: 'Pricing',
      reviews: 'Reviews',
      gallery: 'Gallery',
      faq: 'FAQ',
      contact: 'Contact',
      call: 'Call',
      bookNow: 'Book Now',
      salonNavigation: 'Salon Navigation',
      callReception: 'Call Reception',
      bookOnline: 'Book Online',
      subtitle: 'Kavoor, Mangalore',
      unisex: 'Unisex',
      languageLabel: 'Language'
    },
    hero: {
      whatsappConsult: 'WhatsApp Consultation',
      precisionStyling: 'Precision Styling',
      salonLocationTag: 'Hair & Beauty Salon · Kavoor, Mangalore',
      estBadge: 'Est. 2017 · 9 Years Excellence',
      titleLine1: 'Signature Hair',
      titleLine2: 'In 2–3 Hours',
      descPrefix: 'Signature ',
      descStrong: 'Keratin & Cysteine Bond Repair',
      descSuffix:
        ' — visible transformation without damage or compromise, tailored precisely to your hair texture.',
      bookVip: 'Book VIP Appointment',
      reviewsSuffix: '301 Reviews',
      modernBadge: 'Modern Unisex Salon & Spa · Kavoor',
      rightTitle1: 'Natural Finish',
      rightTitle2: 'Without Compromise',
      rightDesc:
        'Dedicated air-conditioned styling stations, hospital-grade sanitized tools, and scientific formaldehyde-free bond repair therapies.',
      openNow: 'Open Now',
      closedNow: 'Currently Closed',
      closesAt: 'Closes today at',
      opensAt: 'Opens at',
      bullet1: 'Results visible from day one',
      bullet2: 'Natural healthy hair — zero damage',
      bullet3: 'Custom formulation for your texture',
      happyClients: '5,000+ Happy Clients',
      keyServices: 'Our Key Services'
    },
    marquee: [
      'Keratin & Cysteine Therapy',
      'HD Bridal Make Up',
      'O3+ Clinical Facials',
      'Nanoplastia Smoothing',
      'Garra Rufa Fish Spa',
      'Precision Haircuts',
      'RICA Waxing & De-Tan',
      'Luxury Manicure & Pedicure',
      'Est. 2017 · Kavoor, Mangalore'
    ],
    about: {
      eyebrow: 'Our Legacy & Philosophy',
      heading: 'Crafting Timeless Hair & Skin Artistry in Kavoor',
      subtitle:
        '9 years of unwavering commitment to personalized styling, scientific bond repair therapy, and luxury unisex beauty care in Mangalore.',
      sinceTag: 'Since 2017 · Mangalore',
      storyTitle: 'The Hair Spray Standard',
      storyP1:
        'Located near Union Bank in the vibrant heart of Kavoor, Mangalore, Hair Spray Unisex Salon was founded with a singular purpose: to deliver salon-grade hair science and luxury skincare without compromise.',
      storyP2:
        'We specialize in tackling coastal humidity with advanced Keratin Cysteine and Cysteine Bond therapies that protect your natural hair fiber while creating mirror-like gloss and effortless daily movement.',
      highlights: [
        'Formaldehyde-Free & Premium Imported Keratin & Cysteine Formulations',
        'Dedicated Air Conditioned Comfort with Private Bridal & Skin Suites',
        'Customized Scalp, Hair Texture, and Skin Consultation Before Every Service',
        '100% Hospital-Grade Sanitized & Autoclaved Tools for Each Guest'
      ],
      statYears: 'Years in Business',
      statYearsDesc: 'Established 2017 in Kavoor',
      statRating: 'Google Rating',
      statRatingDesc: 'Based on 301 verified reviews',
      statClients: 'Clients Served',
      statClientsDesc: 'Across Mangalore & Udupi',
      statSafe: 'Formaldehyde Free',
      statSafeDesc: 'Safe & certified formulations',
      tourCaption: 'Interactive 5-Zone Studio Experience'
    },
    services: {
      eyebrow: 'Signature Treatment Menu',
      heading: 'Engineered Formulations & Salon Artistry',
      subtitle:
        'From world-class Keratin Cysteine smoothing to clinical skin therapies and grand bridal artistry — explore our transparent, fixed-price unisex catalog.',
      filterBy: 'Filter by:',
      allServices: 'All Services',
      womenGirls: 'Women & Girls',
      menBoys: 'Men & Boys',
      showingWomen: 'Showing all treatments tailored for Women & Girls',
      showingMen: 'Showing all treatments tailored for Men & Boys',
      showingAllPrefix: 'Complete Unisex Salon Catalog',
      servicesWord: 'Services',
      searchPlaceholder: 'Search Keratin, Facials, Waxing...',
      featured: 'Featured',
      book: 'Book',
      viewMore: 'View More Services',
      viewAll: 'View All',
      showLess: 'Show Less',
      showing: 'Showing',
      of: 'of',
      treatments: 'treatments'
    },
    howWeWork: {
      eyebrow: 'Methodology & Process',
      heading: 'The 4-Step Curated Journey',
      subtitle:
        'Every session at Hair Spray is executed with precision, from texture diagnosis to the final mirror reveal.',
      cta: 'Begin Your Transformation',
      steps: [
        {
          title: 'Book Online',
          subtitle: 'Pick Treatment & Date',
          description:
            'Select your preferred treatment, master stylist, and convenient date with instant WhatsApp confirmation.',
          highlight: 'Instant Confirmation'
        },
        {
          title: 'Consult',
          subtitle: 'Personalized Diagnosis',
          description:
            'Receive a 1-on-1 hair texture, porosity & skin analysis to customize products specifically to your face profile.',
          highlight: '100% Customized'
        },
        {
          title: 'Style & Treat',
          subtitle: 'Master Care in AC Comfort',
          description:
            'Relax in our air-conditioned lounge while certified specialists execute your precision cut, keratin therapy, or facial.',
          highlight: 'Sterile Tools'
        },
        {
          title: 'Reveal',
          subtitle: 'Flawless Glow & Advice',
          description:
            'Enjoy your mirror-shine transformation with customized home maintenance tips and long-lasting confidence.',
          highlight: 'Flawless Finish'
        }
      ]
    },
    stylists: {
      eyebrow: 'Certified Master Artisans',
      heading: 'Meet Our Stylists & Therapists',
      subtitle:
        'Certified specialists with years of hands-on expertise in precision cutting, texture rejuvenation, and restorative skincare.',
      badge: '6 Specialists Available for Direct Booking',
      available: 'Available',
      bookWith: 'Book with'
    },
    pricing: {
      eyebrow: 'Transparent Rates & Privilege',
      heading: 'VIP Memberships & Individual Services Pricing',
      subtitle:
        'Choose single transparent services or join our exclusive VIP Memberships to receive dedicated appointments and up to 40% privilege savings.',
      tabCombos: 'Trending Combos',
      tabMembership: 'VIP Membership Plans',
      tabSingle: 'Individual Services Menu',
      mostBooked: 'Most Booked',
      mostPopularVip: 'Most Popular VIP',
      save: 'Save',
      inclusions: 'Package Inclusions:',
      bookCombo: 'Book Combo',
      includedPrivileges: 'Included Privileges:',
      join: 'Join'
    },
    reviews: {
      eyebrow: 'Client Perspectives',
      heading: 'Verified Feedback & Salon Accolades',
      subtitle:
        'Real guest feedback from over 5,000 satisfied clients across Mangalore, Kavoor, and surrounding coastal districts.',
      verifiedRating: 'Google Verified Rating',
      basedOn: 'Based on',
      writeReview: 'Write a Review',
      reviewExternal: 'Review on Google / Justdial',
      distribution: 'Distribution & Breakdown',
      verifiedClient: 'Verified Client',
      recommended: 'Recommended'
    },
    gallery: {
      eyebrow: 'Visual Archive',
      heading: 'Salon & Ambience Archive',
      subtitle:
        'Explore our modern styling bays, luxury massage loungers, kids haircut station, and reception at our Kavoor salon.',
      beforeAfterTitle: 'Keratin Cysteine Restorative Therapy',
      realResult: 'Real Client Result',
      beforeAfterSub:
        'Drag slider horizontally to compare coastal humidity frizz vs mirror gloss',
      zeroFrizz: 'Zero Frizz Guaranteed',
      bookTreatmentWa: 'Book This Treatment via WhatsApp',
      viewPhoto: 'View photo'
    },
    instagram: {
      heading: 'Latest Looks & Studio Reels on Instagram',
      hint: 'Tap any reel to expand & watch with sound — orbit resumes automatically when it finishes.',
      followPrefix: 'Follow'
    },
    faq: {
      eyebrow: 'Inquiries & Clarifications',
      heading: 'Frequently Addressed Inquiries',
      subtitle:
        'Direct guidance regarding our texturizing therapies, bridal regimes, hygiene standards, and appointments.',
      consultTitle: 'Require a personalized hair or bridal consultation?',
      consultSub:
        'Our styling consultants are available on WhatsApp or direct cellular line.',
      askWa: 'Ask on WhatsApp',
      items: {}
    },
    contact: {
      eyebrow: 'Find & Inquire',
      heading: 'Salon Location & Direct Channels',
      subtitle:
        'Conveniently situated adjacent to Union Bank at Kavoor Junction with dedicated parking, climate-controlled comfort, and hospitable staff.',
      cardTitle: 'Salon Headquarters',
      addressLabel: 'Address & Landmark',
      phoneLabel: 'Direct Reservation Line',
      tapToCall: 'Tap to initiate direct call',
      hoursLabel: 'Operating Hours',
      hoursText: 'Mon: 9am–8pm · Tue: 10am–8pm · Wed–Sun: 9am–8pm',
      open7Days: 'Open 7 Days a Week',
      paymentLabel: 'Payment Accepted',
      whatsappDesk: 'WhatsApp Desk',
      directCall: 'Direct Call',
      followInstagram: 'Follow on Instagram',
      mapTitle: 'Direct Accessibility from Airport Road & Bejai',
      directionsBtn: 'Get Driving Directions'
    },
    footer: {
      subtitle: 'Unisex Salon & Academy · Kavoor',
      description:
        'Kavoor’s flagship unisex salon for precision cuts, Keratin & Nanoplastia, bridal & groom packages, clinical O+3 facials, and grooming mastery since 2017.',
      yearsBadge: '9 Years (Est. 2017)',
      navigation: 'Navigation',
      signatureMenu: 'Signature Menu',
      salonAndHours: 'Salon & Hours',
      operatingHours: 'Operating Hours:',
      rights: 'Hair Spray Unisex Salon · Kavoor, Mangalore. All rights reserved.',
      replayIntro: 'Replay Intro Animation'
    },
    mobileBar: {
      call: 'Call',
      whatsapp: 'WhatsApp',
      directions: 'Directions',
      bookNow: 'Book Now'
    },
    booking: {
      badge: 'Direct WhatsApp & Call Booking',
      title: 'Book Your Appointment',
      subtitle:
        'Kavoor, Mangalore · No advance payment needed · Chat or call directly to confirm',
      step1: '1. Select Treatment',
      step2: '2. Preferred Specialist (Optional)',
      step3: '3. Select Date',
      step4: '4. Guest Details',
      anyExpert: 'Any Expert',
      nextAvailable: 'Next available',
      namePlaceholder: 'Full Name *',
      phonePlaceholder: 'Phone / WhatsApp Number *',
      notesPlaceholder: 'Special requests or questions (optional)',
      promoPlaceholder: 'Promo code (FIRSTGLAM)',
      apply: 'Apply',
      applied: 'Applied',
      estimatedLabel: 'Estimated at Salon',
      callUs: 'Call Us',
      sendWa: 'Send via WhatsApp'
    }
  },
  kn: {
    nav: {
      home: 'ಮುಖಪುಟ',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      services: 'ಸೇವೆಗಳು',
      process: 'ವಿಧಾನ',
      stylists: 'ಸ್ಟೈಲಿಸ್ಟ್‌ಗಳು',
      pricing: 'ದರಗಳು',
      reviews: 'ವಿಮರ್ಶೆಗಳು',
      gallery: 'ಗ್ಯಾಲರಿ',
      faq: 'ಪ್ರಶ್ನೆಗಳು',
      contact: 'ಸಂಪರ್ಕ',
      call: 'ಕರೆ',
      bookNow: 'ಬುಕ್ ಮಾಡಿ',
      salonNavigation: 'ಸಲೂನ್ ನ್ಯಾವಿಗೇಷನ್',
      callReception: 'ರಿಸೆಪ್ಷನ್‌ಗೆ ಕರೆ',
      bookOnline: 'ಆನ್‌ಲೈನ್ ಬುಕ್',
      subtitle: 'ಕಾವೂರು, ಮಂಗಳೂರು',
      unisex: 'ಯುನಿಸೆಕ್ಸ್',
      languageLabel: 'ಭಾಷೆ'
    },
    hero: {
      whatsappConsult: 'ವಾಟ್ಸಾಪ್ ಸಲಹೆ',
      precisionStyling: 'ನಿಖರ ಸ್ಟೈಲಿಂಗ್',
      salonLocationTag: 'ಹೇರ್ ಮತ್ತು ಬ್ಯೂಟಿ ಸಲೂನ್ · ಕಾವೂರು, ಮಂಗಳೂರು',
      estBadge: 'ಸ್ಥಾಪನೆ 2017 · 9 ವರ್ಷಗಳ ಸೇವೆ',
      titleLine1: 'ಸಿಗ್ನೇಚರ್ ಹೇರ್',
      titleLine2: '2–3 ಗಂಟೆಗಳಲ್ಲಿ',
      descPrefix: 'ವಿಶೇಷ ',
      descStrong: 'ಕೆರಾಟಿನ್ ಮತ್ತು ಸಿಸ್ಟೀನ್ ಬಾಂಡ್ ರಿಪೇರ್',
      descSuffix:
        ' — ಕೂದಲಿಗೆ ಹಾನಿಯಾಗದೆ ನೈಸರ್ಗಿಕ ಹೊಳಪು ಮತ್ತು ಸುಂದರ ವಿನ್ಯಾಸ, ನಿಮ್ಮ ಕೂದಲಿಗೆ ತಕ್ಕಂತೆ.',
      bookVip: 'VIP ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ',
      reviewsSuffix: '301 ವಿಮರ್ಶೆಗಳು',
      modernBadge: 'ಆಧುನಿಕ ಯುನಿಸೆಕ್ಸ್ ಸಲೂನ್ ಮತ್ತು ಸ್ಪಾ · ಕಾವೂರು',
      rightTitle1: 'ನೈಸರ್ಗಿಕ ಫಿನಿಶ್',
      rightTitle2: 'ಯಾವುದೇ ರಾಜಿ ಇಲ್ಲದೆ',
      rightDesc:
        'ಸಂಪೂರ್ಣ AC ಸ್ಟೈಲಿಂಗ್ ಕೇಂದ್ರಗಳು, ಸ್ವಚ್ಛ ಸ್ಯಾನಿಟೈಸ್ಡ್ ಉಪಕರಣಗಳು ಮತ್ತು ಫಾರ್ಮಾಲ್ಡಿಹೈಡ್-ಮುಕ್ತ ಸುರಕ್ಷಿತ ಚಿಕಿತ್ಸೆಗಳು.',
      openNow: 'ಈಗ ತೆರೆದಿದೆ',
      closedNow: 'ಈಗ ಮುಚ್ಚಿದೆ',
      closesAt: 'ಇಂದು ಮುಚ್ಚುವ ಸಮಯ',
      opensAt: 'ತೆರೆಯುವ ಸಮಯ',
      bullet1: 'ಮೊದಲ ದಿನದಿಂದಲೇ ಸ್ಪಷ್ಟ ಫಲಿತಾಂಶ',
      bullet2: 'ನೈಸರ್ಗಿಕ ಆರೋಗ್ಯಕರ ಕೂದಲು — ಹಾನಿ ಇಲ್ಲ',
      bullet3: 'ನಿಮ್ಮ ಕೂದಲಿಗೆ ತಕ್ಕ ಕಸ್ಟಮ್ ಚಿಕಿತ್ಸೆ',
      happyClients: '5,000+ ಸಂತೋಷದ ಗ್ರಾಹಕರು',
      keyServices: 'ನಮ್ಮ ಪ್ರಮುಖ ಸೇವೆಗಳು'
    },
    marquee: [
      'ಕೆರಾಟಿನ್ ಮತ್ತು ಸಿಸ್ಟೀನ್ ಚಿಕಿತ್ಸೆ',
      'HD ಬ್ರೈಡಲ್ ಮೇಕಪ್',
      'O3+ ಕ್ಲಿನಿಕಲ್ ಫೇಶಿಯಲ್',
      'ನ್ಯಾನೋಪ್ಲಾಸ್ಟಿಯಾ ಸ್ಮೂತಿಂಗ್',
      'ಫಿಶ್ ಸ್ಪಾ',
      'ನಿಖರ ಹೇರ್‌ಕಟ್',
      'RICA ವ್ಯಾಕ್ಸಿಂಗ್ ಮತ್ತು ಡಿ-ಟ್ಯಾನ್',
      'ಮ್ಯಾನಿಕ್ಯೂರ್ ಮತ್ತು ಪೆಡಿಕ್ಯೂರ್',
      'ಸ್ಥಾಪನೆ 2017 · ಕಾವೂರು, ಮಂಗಳೂರು'
    ],
    about: {
      eyebrow: 'ನಮ್ಮ ಪರಂಪರೆ ಮತ್ತು ತತ್ವ',
      heading: 'ಕಾವೂರಿನಲ್ಲಿ ಶ್ರೇಷ್ಠ ಕೂದಲು ಮತ್ತು ತ್ವಚೆ ಆರೈಕೆ',
      subtitle:
        'ಮಂಗಳೂರಿನಲ್ಲಿ 9 ವರ್ಷಗಳಿಂದ ವೈಯಕ್ತಿಕ ಸ್ಟೈಲಿಂಗ್, ಬಾಂಡ್ ರಿಪೇರ್ ಚಿಕಿತ್ಸೆ ಮತ್ತು ಐಷಾರಾಮಿ ಯುನಿಸೆಕ್ಸ್ ಸೌಂದರ್ಯ ಸೇವೆಗೆ ಬದ್ಧತೆ.',
      sinceTag: '2017 ರಿಂದ · ಮಂಗಳೂರು',
      storyTitle: 'ಹೇರ್ ಸ್ಪ್ರೇ ಗುಣಮಟ್ಟ',
      storyP1:
        'ಮಂಗಳೂರಿನ ಕಾವೂರಿನ ಯೂನಿಯನ್ ಬ್ಯಾಂಕ್ ಬಳಿ ಇರುವ ಹೇರ್ ಸ್ಪ್ರೇ ಯುನಿಸೆಕ್ಸ್ ಸಲೂನ್ ಉತ್ತಮ ಕೂದಲು ವಿಜ್ಞಾನ ಮತ್ತು ತ್ವಚೆ ಆರೈಕೆಯನ್ನು ನೀಡಲು ಸ್ಥಾಪಿಸಲಾಗಿದೆ.',
      storyP2:
        'ಕರಾವಳಿಯ ತೇವಾಂಶದಿಂದ ಉಂಟಾಗುವ ಫ್ರಿಜ್ ಸಮಸ್ಯೆಗೆ ನಮ್ಮ ಕೆರಾಟಿನ್ ಸಿಸ್ಟೀನ್ ಮತ್ತು ಬಾಂಡ್ ಚಿಕಿತ್ಸೆಗಳು ಕೂದಲಿಗೆ ಹೊಳಪು ಮತ್ತು ರಕ್ಷಣೆ ನೀಡುತ್ತವೆ.',
      highlights: [
        'ಫಾರ್ಮಾಲ್ಡಿಹೈಡ್-ಮುಕ್ತ ಮತ್ತು ಪ್ರೀಮಿಯಂ ಕೆರಾಟಿನ್ ಹಾಗೂ ಸಿಸ್ಟೀನ್ ಉತ್ಪನ್ನಗಳು',
        'ಖಾಸಗಿ ಬ್ರೈಡಲ್ ಮತ್ತು ಸ್ಕಿನ್ ಸೂಟ್‌ಗಳೊಂದಿಗೆ ಸಂಪೂರ್ಣ AC ಸೌಕರ್ಯ',
        'ಪ್ರತಿ ಸೇವೆಯ ಮೊದಲು ಕೂದಲು ಮತ್ತು ತ್ವಚೆಯ ವೈಯಕ್ತಿಕ ಪರೀಕ್ಷೆ',
        'ಪ್ರತಿ ಗ್ರಾಹಕರಿಗೂ 100% ಸ್ಯಾನಿಟೈಸ್ಡ್ ಮತ್ತು ಆಟೋಕ್ಲೇವ್ಡ್ ಉಪಕರಣಗಳು'
      ],
      statYears: 'ವರ್ಷಗಳ ಅನುಭವ',
      statYearsDesc: '2017 ರಲ್ಲಿ ಕಾವೂರಿನಲ್ಲಿ ಸ್ಥಾಪನೆ',
      statRating: 'ಗೂಗಲ್ ರೇಟಿಂಗ್',
      statRatingDesc: '301 ಪರಿಶೀಲಿತ ವಿಮರ್ಶೆಗಳ ಆಧಾರದ ಮೇಲೆ',
      statClients: 'ಸಂತೋಷದ ಗ್ರಾಹಕರು',
      statClientsDesc: 'ಮಂಗಳೂರು ಮತ್ತು ಉಡುಪಿಯಾದ್ಯಂತ',
      statSafe: 'ಫಾರ್ಮಾಲ್ಡಿಹೈಡ್ ಮುಕ್ತ',
      statSafeDesc: 'ಸುರಕ್ಷಿತ ಮತ್ತು ಪ್ರಮಾಣಿತ ಉತ್ಪನ್ನಗಳು',
      tourCaption: '5-ವಲಯ ಸ್ಟುಡಿಯೋ ಅನುಭವ'
    },
    services: {
      eyebrow: 'ವಿಶೇಷ ಚಿಕಿತ್ಸಾ ಮೆನು',
      heading: 'ಆಧುನಿಕ ಚಿಕಿತ್ಸೆಗಳು ಮತ್ತು ಸಲೂನ್ ಕಲೆ',
      subtitle:
        'ಕೆರಾಟಿನ್ ಸಿಸ್ಟೀನ್ ಸ್ಮೂತಿಂಗ್‌ನಿಂದ ಕ್ಲಿನಿಕಲ್ ಫೇಶಿಯಲ್ ಮತ್ತು ಬ್ರೈಡಲ್ ಮೇಕಪ್‌ವರೆಗೆ — ಪಾರದರ್ಶಕ ದರಗಳೊಂದಿಗೆ ಸಂಪೂರ್ಣ ಯುನಿಸೆಕ್ಸ್ ಪಟ್ಟಿ.',
      filterBy: 'ಫಿಲ್ಟರ್:',
      allServices: 'ಎಲ್ಲಾ ಸೇವೆಗಳು',
      womenGirls: 'ಮಹಿಳೆಯರು',
      menBoys: 'ಪುರುಷರು',
      showingWomen: 'ಮಹಿಳೆಯರಿಗೆ ಸೂಕ್ತವಾದ ಎಲ್ಲಾ ಚಿಕಿತ್ಸೆಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ',
      showingMen: 'ಪುರುಷರಿಗೆ ಸೂಕ್ತವಾದ ಎಲ್ಲಾ ಚಿಕಿತ್ಸೆಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ',
      showingAllPrefix: 'ಸಂಪೂರ್ಣ ಯುನಿಸೆಕ್ಸ್ ಸಲೂನ್ ಪಟ್ಟಿ',
      servicesWord: 'ಸೇವೆಗಳು',
      searchPlaceholder: 'ಕೆರಾಟಿನ್, ಫೇಶಿಯಲ್, ವ್ಯಾಕ್ಸಿಂಗ್ ಹುಡುಕಿ...',
      featured: 'ವಿಶೇಷ',
      book: 'ಬುಕ್',
      viewMore: 'ಇನ್ನಷ್ಟು ಸೇವೆಗಳು',
      viewAll: 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ',
      showLess: 'ಕಡಿಮೆ ತೋರಿಸಿ',
      showing: 'ತೋರಿಸುತ್ತಿದೆ',
      of: 'ರಲ್ಲಿ',
      treatments: 'ಚಿಕಿತ್ಸೆಗಳು'
    },
    howWeWork: {
      eyebrow: 'ನಮ್ಮ ಕಾರ್ಯವಿಧಾನ',
      heading: '4-ಹಂತಗಳ ಸೌಂದರ್ಯ ಪಯಣ',
      subtitle:
        'ಹೇರ್ ಸ್ಪ್ರೇಯಲ್ಲಿ ಪ್ರತಿ ಸೇವೆಯನ್ನೂ ಕೂದಲಿನ ಪರೀಕ್ಷೆಯಿಂದ ಅಂತಿಮ ಫಿನಿಶ್‌ವರೆಗೆ ನಿಖರವಾಗಿ ನಡೆಸಲಾಗುತ್ತದೆ.',
      cta: 'ನಿಮ್ಮ ಸೌಂದರ್ಯ ಪಯಣ ಆರಂಭಿಸಿ',
      steps: [
        {
          title: 'ಆನ್‌ಲೈನ್ ಬುಕ್',
          subtitle: 'ಸೇವೆ ಮತ್ತು ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ',
          description:
            'ನಿಮ್ಮ ಇಷ್ಟದ ಸೇವೆ, ಸ್ಟೈಲಿಸ್ಟ್ ಮತ್ತು ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ ತಕ್ಷಣ ವಾಟ್ಸಾಪ್ ದೃಢೀಕರಣ ಪಡೆಯಿರಿ.',
          highlight: 'ತಕ್ಷಣ ದೃಢೀಕರಣ'
        },
        {
          title: 'ಸಮಾಲೋಚನೆ',
          subtitle: 'ವೈಯಕ್ತಿಕ ಪರೀಕ್ಷೆ',
          description:
            'ನಿಮ್ಮ ಕೂದಲು ಮತ್ತು ತ್ವಚೆಯ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಸೂಕ್ತ ಉತ್ಪನ್ನಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡುತ್ತೇವೆ.',
          highlight: '100% ಕಸ್ಟಮೈಸ್ಡ್'
        },
        {
          title: 'ಸ್ಟೈಲ್ ಮತ್ತು ಚಿಕಿತ್ಸೆ',
          subtitle: 'AC ಸೌಕರ್ಯದಲ್ಲಿ ಶ್ರೇಷ್ಠ ಆರೈಕೆ',
          description:
            'ತಂಪಾದ AC ಲೌಂಜ್‌ನಲ್ಲಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ, ನಮ್ಮ ತಜ್ಞರು ನಿಮ್ಮ ಹೇರ್‌ಕಟ್ ಅಥವಾ ಫೇಶಿಯಲ್ ಮಾಡುತ್ತಾರೆ.',
          highlight: 'ಸ್ವಚ್ಛ ಉಪಕರಣಗಳು'
        },
        {
          title: 'ಅಂತಿಮ ಫಿನಿಶ್',
          subtitle: 'ಹೊಳಪು ಮತ್ತು ಆರೈಕೆ ಸಲಹೆ',
          description:
            'ಮನೆಯಲ್ಲಿಯೇ ಕೂದಲು ಆರೈಕೆ ಮಾಡುವ ಸಲಹೆಗಳೊಂದಿಗೆ ದೀರ್ಘಕಾಲದ ಹೊಳಪು ಪಡೆಯಿರಿ.',
          highlight: 'ಪರಿಪೂರ್ಣ ಫಿನಿಶ್'
        }
      ]
    },
    stylists: {
      eyebrow: 'ಪ್ರಮಾಣಿತ ತಜ್ಞರು',
      heading: 'ನಮ್ಮ ಸ್ಟೈಲಿಸ್ಟ್‌ಗಳು ಮತ್ತು ಥೆರಪಿಸ್ಟ್‌ಗಳು',
      subtitle:
        'ಹೇರ್‌ಕಟ್, ಹೇರ್ ರಿಪೇರ್ ಮತ್ತು ತ್ವಚೆ ಆರೈಕೆಯಲ್ಲಿ ವರ್ಷಗಳ ಅನುಭವ ಹೊಂದಿರುವ ತಜ್ಞರು.',
      badge: 'ನೇರ ಬುಕಿಂಗ್‌ಗೆ 6 ತಜ್ಞರು ಲಭ್ಯ',
      available: 'ಲಭ್ಯ',
      bookWith: 'ಇವರೊಂದಿಗೆ ಬುಕ್ ಮಾಡಿ:'
    },
    pricing: {
      eyebrow: 'ಪಾರದರ್ಶಕ ದರಗಳು ಮತ್ತು ಸದಸ್ಯತ್ವ',
      heading: 'VIP ಸದಸ್ಯತ್ವ ಮತ್ತು ಸೇವೆಗಳ ದರಗಳು',
      subtitle:
        'ಒಂಟಿ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ VIP ಸದಸ್ಯತ್ವದೊಂದಿಗೆ 40% ವರೆಗೆ ಉಳಿತಾಯ ಪಡೆಯಿರಿ.',
      tabCombos: 'ಟ್ರೆಂಡಿಂಗ್ ಕಾಂಬೊಗಳು',
      tabMembership: 'VIP ಸದಸ್ಯತ್ವ ಯೋಜನೆಗಳು',
      tabSingle: 'ಪ್ರತ್ಯೇಕ ಸೇವೆಗಳ ಮೆನು',
      mostBooked: 'ಹೆಚ್ಚು ಬುಕ್ ಆದವು',
      mostPopularVip: 'ಜನಪ್ರಿಯ VIP',
      save: 'ಉಳಿತಾಯ',
      inclusions: 'ಪ್ಯಾಕೇಜ್ ಒಳಗೊಂಡಿರುವವು:',
      bookCombo: 'ಕಾಂಬೊ ಬುಕ್ ಮಾಡಿ',
      includedPrivileges: 'ಒಳಗೊಂಡಿರುವ ಸೌಲಭ್ಯಗಳು:',
      join: 'ಸೇರಿ'
    },
    reviews: {
      eyebrow: 'ಗ್ರಾಹಕರ ಅಭಿಪ್ರಾಯಗಳು',
      heading: 'ಪರಿಶೀಲಿತ ವಿಮರ್ಶೆಗಳು ಮತ್ತು ಮೆಚ್ಚುಗೆಗಳು',
      subtitle:
        'ಮಂಗಳೂರು ಮತ್ತು ಕಾವೂರಿನ 5,000 ಕ್ಕೂ ಹೆಚ್ಚು ಸಂತೋಷದ ಗ್ರಾಹಕರ ನೈಜ ಅಭಿಪ್ರಾಯಗಳು.',
      verifiedRating: 'ಗೂಗಲ್ ಪರಿಶೀಲಿತ ರೇಟಿಂಗ್',
      basedOn: 'ಆಧಾರ:',
      writeReview: 'ವಿಮರ್ಶೆ ಬರೆಯಿರಿ',
      reviewExternal: 'ಗೂಗಲ್ / ಜಸ್ಟ್‌ಡಯಲ್‌ನಲ್ಲಿ ವಿಮರ್ಶೆ',
      distribution: 'ರೇಟಿಂಗ್ ವಿವರ',
      verifiedClient: 'ಪರಿಶೀಲಿತ ಗ್ರಾಹಕ',
      recommended: 'ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ'
    },
    gallery: {
      eyebrow: 'ದೃಶ್ಯ ಸಂಗ್ರಹ',
      heading: 'ಸಲೂನ್ ಮತ್ತು ವಾತಾವರಣ ಗ್ಯಾಲರಿ',
      subtitle:
        'ಕಾವೂರು ಸಲೂನಿನ ಆಧುನಿಕ ಸ್ಟೈಲಿಂಗ್ ಬೇಗಳು, ಮಸಾಜ್ ಲೌಂಜರ್, ಕಿಡ್ಸ್ ಸ್ಟೇಷನ್ ಮತ್ತು ರಿಸೆಪ್ಷನ್ ನೋಡಿ.',
      beforeAfterTitle: 'ಕೆರಾಟಿನ್ ಸಿಸ್ಟೀನ್ ಚಿಕಿತ್ಸೆ',
      realResult: 'ನೈಜ ಗ್ರಾಹಕರ ಫಲಿತಾಂಶ',
      beforeAfterSub: 'ಮೊದಲು ಮತ್ತು ನಂತರದ ವ್ಯತ್ಯಾಸ ನೋಡಲು ಸ್ಲೈಡರ್ ಎಳೆಯಿರಿ',
      zeroFrizz: 'ಫ್ರಿಜ್-ಮುಕ್ತ ಭರವಸೆ',
      bookTreatmentWa: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ',
      viewPhoto: 'ಫೋಟೋ ನೋಡಿ'
    },
    instagram: {
      heading: 'ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ನಮ್ಮ ಹೊಸ ಲುಕ್‌ಗಳು ಮತ್ತು ರೀಲ್ಸ್',
      hint: 'ಯಾವುದೇ ರೀಲ್ ಅನ್ನು ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ — ಮುಗಿದ ನಂತರ ಮತ್ತೆ ತಿರುಗುತ್ತದೆ.',
      followPrefix: 'ಫಾಲೋ ಮಾಡಿ'
    },
    faq: {
      eyebrow: 'ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಉತ್ತರಗಳು',
      heading: 'ಸಾಮಾನ್ಯವಾಗಿ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು',
      subtitle:
        'ಚಿಕಿತ್ಸೆಗಳು, ಬ್ರೈಡಲ್ ಪ್ಯಾಕೇಜ್, ಸ್ವಚ್ಛತೆ ಮತ್ತು ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬಗ್ಗೆ ಮಾಹಿತಿ.',
      consultTitle: 'ವೈಯಕ್ತಿಕ ಕೂದಲು ಅಥವಾ ಬ್ರೈಡಲ್ ಸಲಹೆ ಬೇಕೇ?',
      consultSub: 'ನಮ್ಮ ಸಲಹೆಗಾರರು ವಾಟ್ಸಾಪ್ ಮತ್ತು ಕರೆ ಮೂಲಕ ಲಭ್ಯವಿದ್ದಾರೆ.',
      askWa: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ',
      items: {
        'faq-1': {
          q: 'ಕೆರಾಟಿನ್ ಮತ್ತು ಸಿಸ್ಟೀನ್ ಚಿಕಿತ್ಸೆಯ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?',
          a: 'ಕೆರಾಟಿನ್ ಕೂದಲಿನ ಹೊರ ಪದರವನ್ನು ನಯವಾಗಿಸಿ ಫ್ರಿಜ್ ತೆಗೆಯುತ್ತದೆ. ಸಿಸ್ಟೀನ್ 100% ಫಾರ್ಮಾಲ್ಡಿಹೈಡ್-ಮುಕ್ತವಾಗಿದ್ದು ಕೂದಲಿನ ಒಳಗೆ ಹೋಗಿ ಹಾನಿಯನ್ನು ಸರಿಪಡಿಸುತ್ತದೆ. ಎರಡೂ 3 ರಿಂದ 5 ತಿಂಗಳು ನಯವಾದ ಹೊಳಪನ್ನು ನೀಡುತ್ತವೆ.'
        },
        'faq-2': {
          q: 'ಕಾವೂರು, ಮಂಗಳೂರಿನಲ್ಲಿ ಹೇರ್ ಸ್ಪ್ರೇ ಎಲ್ಲಿದೆ?',
          a: 'ಕಾವೂರು ಜಂಕ್ಷನ್‌ನಲ್ಲಿರುವ ಯೂನಿಯನ್ ಬ್ಯಾಂಕ್ ಮೇಲೆ (1ನೇ ಮಹಡಿ, ಕಾವೂರು ಟವರ್) ಇದೆ. ಏರ್‌ಪೋರ್ಟ್ ರೋಡ್, ಬೊಂಡೆಲ್ ಮತ್ತು ಬಿಜೈಯಿಂದ ಸುಲಭವಾಗಿ ತಲುಪಬಹುದು.'
        },
        'faq-3': {
          q: 'ಸಲೂನ್ ತೆರೆಯುವ ಮತ್ತು ಮುಚ್ಚುವ ಸಮಯವೇನು?',
          a: 'ವಾರದ 7 ದಿನಗಳೂ ತೆರೆದಿರುತ್ತದೆ! ಸೋಮವಾರ: ಬೆಳಗ್ಗೆ 9:00 – ರಾತ್ರಿ 8:00, ಮಂಗಳವಾರ: ಬೆಳಗ್ಗೆ 10:00 – ರಾತ್ರಿ 8:00, ಬುಧವಾರದಿಂದ ಭಾನುವಾರ: ಬೆಳಗ್ಗೆ 9:00 – ರಾತ್ರಿ 8:00.'
        },
        'faq-4': {
          q: 'ಬ್ರೈಡಲ್ ಮೇಕಪ್‌ಗಾಗಿ ಎಷ್ಟು ದಿನ ಮುಂಚಿತವಾಗಿ ಬುಕ್ ಮಾಡಬೇಕು?',
          a: 'ಮದುವೆ ಸೀಸನ್‌ನಲ್ಲಿ 2 ರಿಂದ 4 ತಿಂಗಳು ಮುಂಚಿತವಾಗಿ ಬುಕ್ ಮಾಡುವುದು ಉತ್ತಮ. ಪ್ರೀ-ಬ್ರೈಡಲ್ ಟ್ರಯಲ್ ಸಲಹೆಯೂ ಲಭ್ಯವಿದೆ.'
        },
        'faq-5': {
          q: 'ಇದು ಯುನಿಸೆಕ್ಸ್ ಮತ್ತು ಸಂಪೂರ್ಣ AC ಸಲೂನ್‌ ಆಗಿದೆಯೇ?',
          a: 'ಹೌದು! ಹೇರ್ ಸ್ಪ್ರೇ 100% ಯುನಿಸೆಕ್ಸ್ ಸಲೂನ್ ಆಗಿದ್ದು, ಪ್ರತ್ಯೇಕ AC ಸ್ಟೈಲಿಂಗ್ ವಿಭಾಗಗಳಿವೆ.'
        },
        'faq-6': {
          q: 'ಮದುವೆ ಅಥವಾ ಪಾರ್ಟಿಗಾಗಿ ಯಾವ ಫೇಶಿಯಲ್ ಉತ್ತಮ?',
          a: 'ತಕ್ಷಣದ ಹೊಳಪಿಗಾಗಿ ವಿಟಮಿನ್ ಸಿ ಗ್ಲೋ ಫೇಶಿಯಲ್ ಅಥವಾ 24K ಗೋಲ್ಡ್ ಲಿಫ್ಟ್ ಫೇಶಿಯಲ್ ಜನಪ್ರಿಯವಾಗಿವೆ. ಸೂಕ್ಷ್ಮ ತ್ವಚೆಗೆ ಹರ್ಬಲ್ ಫೇಶಿಯಲ್ ಸೂಕ್ತ.'
        },
        'faq-7': {
          q: 'ಹೇರ್ ಸ್ಪ್ರೇ ಎಷ್ಟು ವರ್ಷಗಳಿಂದ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದೆ?',
          a: '2017 ರಲ್ಲಿ ಸ್ಥಾಪನೆಯಾದ ಹೇರ್ ಸ್ಪ್ರೇ 9 ವರ್ಷಗಳಿಂದ 5,000+ ಗ್ರಾಹಕರಿಗೆ 4.7 ಸ್ಟಾರ್ ರೇಟಿಂಗ್‌ನೊಂದಿಗೆ ಸೇವೆ ನೀಡುತ್ತಿದೆ.'
        }
      }
    },
    contact: {
      eyebrow: 'ವಿಳಾಸ ಮತ್ತು ಸಂಪರ್ಕ',
      heading: 'ಸಲೂನ್ ವಿಳಾಸ ಮತ್ತು ನೇರ ಸಂಪರ್ಕ',
      subtitle:
        'ಕಾವೂರು ಜಂಕ್ಷನ್ ಯೂನಿಯನ್ ಬ್ಯಾಂಕ್ ಮೇಲೆ ಪಾರ್ಕಿಂಗ್ ಸೌಕರ್ಯದೊಂದಿಗೆ AC ಸಲೂನ್.',
      cardTitle: 'ಸಲೂನ್ ಕೇಂದ್ರ ಕಚೇರಿ',
      addressLabel: 'ವಿಳಾಸ ಮತ್ತು ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್',
      phoneLabel: 'ನೇರ ಕರೆ ಸಂಖ್ಯೆ',
      tapToCall: 'ನೇರ ಕರೆ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ',
      hoursLabel: 'ಸಮಯ',
      hoursText: 'ಸೋಮ: 9am–8pm · ಮಂಗಳ: 10am–8pm · ಬುಧ–ಭಾನು: 9am–8pm',
      open7Days: 'ವಾರದ 7 ದಿನಗಳೂ ತೆರೆದಿದೆ',
      paymentLabel: 'ಪಾವತಿ ವಿಧಾನಗಳು',
      whatsappDesk: 'ವಾಟ್ಸಾಪ್ ಡೆಸ್ಕ್',
      directCall: 'ನೇರ ಕರೆ',
      followInstagram: 'ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ಫಾಲೋ ಮಾಡಿ',
      mapTitle: 'ಏರ್‌ಪೋರ್ಟ್ ರೋಡ್ ಮತ್ತು ಬಿಜೈಯಿಂದ ಸುಲಭ ಪ್ರವೇಶ',
      directionsBtn: 'ದಾರಿ ನೋಡಿ'
    },
    footer: {
      subtitle: 'ಯುನಿಸೆಕ್ಸ್ ಸಲೂನ್ ಮತ್ತು ಅಕಾಡೆಮಿ · ಕಾವೂರು',
      description:
        '2017 ರಿಂದ ಕಾವೂರಿನಲ್ಲಿ ಹೇರ್‌ಕಟ್, ಕೆರಾಟಿನ್ ಮತ್ತು ನ್ಯಾನೋಪ್ಲಾಸ್ಟಿಯಾ, ಬ್ರೈಡಲ್ ಪ್ಯಾಕೇಜ್ ಮತ್ತು O+3 ಫೇಶಿಯಲ್‌ಗಾಗಿ ಶ್ರೇಷ್ಠ ಯುನಿಸೆಕ್ಸ್ ಸಲೂನ್.',
      yearsBadge: '9 ವರ್ಷಗಳು (ಸ್ಥಾಪನೆ 2017)',
      navigation: 'ನ್ಯಾವಿಗೇಷನ್',
      signatureMenu: 'ಪ್ರಮುಖ ಸೇವೆಗಳು',
      salonAndHours: 'ಸಲೂನ್ ಮತ್ತು ಸಮಯ',
      operatingHours: 'ಸಮಯ:',
      rights: 'ಹೇರ್ ಸ್ಪ್ರೇ ಯುನಿಸೆಕ್ಸ್ ಸಲೂನ್ · ಕಾವೂರು, ಮಂಗಳೂರು. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      replayIntro: 'ಪರಿಚಯ ಅನಿಮೇಷನ್ ಮತ್ತೆ ನೋಡಿ'
    },
    mobileBar: {
      call: 'ಕರೆ',
      whatsapp: 'ವಾಟ್ಸಾಪ್',
      directions: 'ದಾರಿ',
      bookNow: 'ಬುಕ್ ಮಾಡಿ'
    },
    booking: {
      badge: 'ನೇರ ವಾಟ್ಸಾಪ್ ಮತ್ತು ಕರೆ ಬುಕಿಂಗ್',
      title: 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ',
      subtitle: 'ಕಾವೂರು, ಮಂಗಳೂರು · ಮುಂಗಡ ಪಾವತಿ ಅಗತ್ಯವಿಲ್ಲ · ತಕ್ಷಣ ದೃಢೀಕರಿಸಿ',
      step1: '1. ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      step2: '2. ಇಷ್ಟದ ಸ್ಟೈಲಿಸ್ಟ್ (ಐಚ್ಛಿಕ)',
      step3: '3. ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ',
      step4: '4. ನಿಮ್ಮ ವಿವರಗಳು',
      anyExpert: 'ಯಾವುದೇ ತಜ್ಞರು',
      nextAvailable: 'ಮುಂದಿನ ಲಭ್ಯ',
      namePlaceholder: 'ಪೂರ್ಣ ಹೆಸರು *',
      phonePlaceholder: 'ಫೋನ್ / ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ *',
      notesPlaceholder: 'ವಿಶೇಷ ಸೂಚನೆಗಳು (ಐಚ್ಛಿಕ)',
      promoPlaceholder: 'ಪ್ರೋಮೋ ಕೋಡ್ (FIRSTGLAM)',
      apply: 'ಅನ್ವಯಿಸಿ',
      applied: 'ಅನ್ವಯವಾಗಿದೆ',
      estimatedLabel: 'ಅಂದಾಜು ದರ',
      callUs: 'ಕರೆ ಮಾಡಿ',
      sendWa: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ'
    }
  },
  hi: {
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      services: 'सेवाएँ',
      process: 'प्रक्रिया',
      stylists: 'स्टाइलिस्ट',
      pricing: 'कीमतें',
      reviews: 'रिव्यू',
      gallery: 'गैलरी',
      faq: 'सवाल-जवाब',
      contact: 'संपर्क',
      call: 'कॉल',
      bookNow: 'बुक करें',
      salonNavigation: 'सैलून नेविगेशन',
      callReception: 'रिसेप्शन पर कॉल',
      bookOnline: 'ऑनलाइन बुक',
      subtitle: 'कावूर, मंगलौर',
      unisex: 'यूनिसेक्स',
      languageLabel: 'भाषा'
    },
    hero: {
      whatsappConsult: 'व्हाट्सएप सलाह',
      precisionStyling: 'प्रीसीजन स्टाइलिंग',
      salonLocationTag: 'हेयर और ब्यूटी सैलून · कावूर, मंगलौर',
      estBadge: '2017 से · 9 वर्षों का विश्वास',
      titleLine1: 'सिग्नेचर हेयर',
      titleLine2: '2–3 घंटों में',
      descPrefix: 'खास ',
      descStrong: 'केराटिन और सिस्टीन बॉन्ड रिपेयर',
      descSuffix:
        ' — बिना किसी नुकसान के शानदार चमक और बेहतरीन लुक, आपके बालों के अनुसार।',
      bookVip: 'VIP अपॉइंटमेंट बुक करें',
      reviewsSuffix: '301 रिव्यू',
      modernBadge: 'आधुनिक यूनिसेक्स सैलून और स्पा · कावूर',
      rightTitle1: 'नेचुरल फिनिश',
      rightTitle2: 'बिना समझौते के',
      rightDesc:
        'पूर्ण AC स्टाइलिंग स्टेशन, पूरी तरह सैनिटाइज़्ड टूल्स और फॉर्मल्डिहाइड-फ्री सुरक्षित हेयर ट्रीटमेंट।',
      openNow: 'अभी खुला है',
      closedNow: 'अभी बंद है',
      closesAt: 'आज बंद होने का समय',
      opensAt: 'खुलने का समय',
      bullet1: 'पहले ही दिन से साफ परिणाम',
      bullet2: 'प्राकृतिक स्वस्थ बाल — बिना नुकसान',
      bullet3: 'आपके बालों के लिए कस्टम ट्रीटमेंट',
      happyClients: '5,000+ खुश ग्राहक',
      keyServices: 'हमारी प्रमुख सेवाएँ'
    },
    marquee: [
      'केराटिन और सिस्टीन थेरेपी',
      'HD ब्राइडल मेकअप',
      'O3+ क्लिनिकल फेशियल',
      'नैनोप्लास्टिया स्मूथनिंग',
      'फिश स्पा',
      'प्रीसीजन हेयरकट',
      'RICA वैक्सिंग और डी-टैन',
      'लग्ज़री मैनीक्योर और पेडीक्योर',
      '2017 से · कावूर, मंगलौर'
    ],
    about: {
      eyebrow: 'हमारी विरासत और सोच',
      heading: 'कावूर में बेहतरीन हेयर और स्किन आर्टिस्ट्री',
      subtitle:
        'मंगलौर में 9 वर्षों से पर्सनलाइज़्ड स्टाइलिंग, बॉन्ड रिपेयर थेरेपी और लग्ज़री यूनिसेक्स ब्यूटी केयर का भरोसा।',
      sinceTag: '2017 से · मंगलौर',
      storyTitle: 'हेयर स्प्रे स्टैंडर्ड',
      storyP1:
        'कावूर, मंगलौर में यूनियन बैंक के पास स्थित हेयर स्प्रे यूनिसेक्स सैलून आपको बेहतरीन हेयर साइंस और लग्ज़री स्किनकेयर देने के लिए समर्पित है।',
      storyP2:
        'हमारी केराटिन सिस्टीन और बॉन्ड थेरेपी तटीय नमी के कारण होने वाले फ्रिज़ से बचाकर बालों को शीशे जैसी चमक देती हैं।',
      highlights: [
        'फॉर्मल्डिहाइड-फ्री और प्रीमियम इंपोर्टेड केराटिन व सिस्टीन फॉर्मूलेशन',
        'प्राइवेट ब्राइडल और स्किन सुइट्स के साथ पूर्ण AC आराम',
        'हर सेवा से पहले बालों और त्वचा का व्यक्तिगत विश्लेषण',
        'हर ग्राहक के लिए 100% सैनिटाइज़्ड और ऑटोक्लेव्ड टूल्स'
      ],
      statYears: 'सालों का अनुभव',
      statYearsDesc: '2017 में कावूर में स्थापित',
      statRating: 'गूगल रेटिंग',
      statRatingDesc: '301 सत्यापित रिव्यू पर आधारित',
      statClients: 'संतुष्ट ग्राहक',
      statClientsDesc: 'मंगलौर और उडुपी भर में',
      statSafe: 'फॉर्मल्डिहाइड फ्री',
      statSafeDesc: 'सुरक्षित और प्रमाणित उत्पाद',
      tourCaption: '5-ज़ोन स्टूडियो अनुभव'
    },
    services: {
      eyebrow: 'सिग्नेचर ट्रीटमेंट मेन्यू',
      heading: 'आधुनिक फॉर्मूलेशन और सैलून कला',
      subtitle:
        'केराटिन सिस्टीन स्मूथनिंग से लेकर क्लिनिकल फेशियल और ब्राइडल मेकअप तक — पारदर्शी कीमतों के साथ पूरा यूनिसेक्स कैटलॉग।',
      filterBy: 'फ़िल्टर:',
      allServices: 'सभी सेवाएँ',
      womenGirls: 'महिलाएँ',
      menBoys: 'पुरुष',
      showingWomen: 'महिलाओं और लड़कियों के लिए सभी ट्रीटमेंट दिख रहे हैं',
      showingMen: 'पुरुषों और लड़कों के लिए सभी ट्रीटमेंट दिख रहे हैं',
      showingAllPrefix: 'पूरा यूनिसेक्स सैलून कैटलॉग',
      servicesWord: 'सेवाएँ',
      searchPlaceholder: 'केराटिन, फेशियल, वैक्सिंग खोजें...',
      featured: 'खास',
      book: 'बुक',
      viewMore: 'और सेवाएँ देखें',
      viewAll: 'सभी देखें',
      showLess: 'कम दिखाएँ',
      showing: 'दिखा रहे हैं',
      of: 'में से',
      treatments: 'ट्रीटमेंट'
    },
    howWeWork: {
      eyebrow: 'हमारी प्रक्रिया',
      heading: '4-स्टेप सैलून यात्रा',
      subtitle:
        'हेयर स्प्रे में हर सेशन जांच से लेकर फाइनल मिरर फिनिश तक पूरी सटीकता से किया जाता है।',
      cta: 'अपना नया लुक शुरू करें',
      steps: [
        {
          title: 'ऑनलाइन बुक',
          subtitle: 'सेवा और तारीख चुनें',
          description:
            'अपनी पसंदीदा सेवा, स्टाइलिस्ट और तारीख चुनें और तुरंत व्हाट्सएप पुष्टि पाएँ।',
          highlight: 'तुरंत पुष्टि'
        },
        {
          title: 'परामर्श',
          subtitle: 'व्यक्तिगत जांच',
          description:
            'आपके बालों के टेक्सचर और त्वचा की जांच कर सही प्रोडक्ट्स का चयन करते हैं।',
          highlight: '100% कस्टमाइज़्ड'
        },
        {
          title: 'स्टाइल और ट्रीटमेंट',
          subtitle: 'AC आराम में बेहतरीन केयर',
          description:
            'हमारे AC लाउंज में आराम करें और प्रमाणित विशेषज्ञों से सटीक स्टाइलिंग करवाएँ।',
          highlight: 'स्वच्छ टूल्स'
        },
        {
          title: 'फाइनल लुक',
          subtitle: 'चमक और देखभाल की सलाह',
          description:
            'लंबे समय तक चलने वाली चमक के साथ होम-केयर टिप्स का आनंद लें।',
          highlight: 'बेहतरीन फिनिश'
        }
      ]
    },
    stylists: {
      eyebrow: 'प्रमाणित विशेषज्ञ',
      heading: 'हमारे स्टाइलिस्ट और थेरेपिस्ट से मिलें',
      subtitle:
        'हेयरकट, हेयर रिपेयर और स्किनकेयर में वर्षों के अनुभव वाले प्रमाणित विशेषज्ञ।',
      badge: 'सीधी बुकिंग के लिए 6 विशेषज्ञ उपलब्ध',
      available: 'उपलब्ध',
      bookWith: 'बुक करें:'
    },
    pricing: {
      eyebrow: 'पारदर्शी दरें और VIP लाभ',
      heading: 'VIP मेंबरशिप और सेवाओं की कीमतें',
      subtitle:
        'सिंगल सेवा चुनें या VIP मेंबरशिप से 40% तक की बचत पाएँ।',
      tabCombos: 'ट्रेंडिंग कॉम्बो',
      tabMembership: 'VIP मेंबरशिप प्लान',
      tabSingle: 'सिंगल सर्विस मेन्यू',
      mostBooked: 'सबसे लोकप्रिय',
      mostPopularVip: 'पॉपुलर VIP',
      save: 'बचत',
      inclusions: 'पैकेज में शामिल:',
      bookCombo: 'कॉम्बो बुक करें',
      includedPrivileges: 'शामिल सुविधाएँ:',
      join: 'जॉइन करें'
    },
    reviews: {
      eyebrow: 'ग्राहकों के विचार',
      heading: 'सत्यापित रिव्यू और प्रशंसा',
      subtitle:
        'मंगलौर और कावूर के 5,000+ संतुष्ट ग्राहकों के असली अनुभव।',
      verifiedRating: 'गूगल सत्यापित रेटिंग',
      basedOn: 'आधारित:',
      writeReview: 'रिव्यू लिखें',
      reviewExternal: 'गूगल / जस्टडायल पर रिव्यू',
      distribution: 'रेटिंग विवरण',
      verifiedClient: 'सत्यापित ग्राहक',
      recommended: 'अनुशंसित'
    },
    gallery: {
      eyebrow: 'विज़ुअल आर्काइव',
      heading: 'सैलून और माहौल गैलरी',
      subtitle:
        'कावूर सैलून के मॉडर्न स्टाइलिंग बे, मसाज लाउंजर, किड्स स्टेशन और रिसेप्शन देखें।',
      beforeAfterTitle: 'केराटिन सिस्टीन रिस्टोरेटिव थेरेपी',
      realResult: 'असली ग्राहक परिणाम',
      beforeAfterSub: 'पहले और बाद की तुलना करने के लिए स्लाइडर को दाएँ-बाएँ खिसकाएँ',
      zeroFrizz: 'फ्रिज़-फ्री गारंटी',
      bookTreatmentWa: 'व्हाट्सएप पर यह ट्रीटमेंट बुक करें',
      viewPhoto: 'फोटो देखें'
    },
    instagram: {
      heading: 'इंस्टाग्राम पर नए लुक और स्टूडियो रील्स',
      hint: 'किसी भी रील को बड़ा करके आवाज़ के साथ देखने के लिए टैप करें — खत्म होने पर फिर घूमने लगेगा।',
      followPrefix: 'फॉलो करें'
    },
    faq: {
      eyebrow: 'सवाल और जवाब',
      heading: 'अक्सर पूछे जाने वाले सवाल',
      subtitle:
        'ट्रीटमेंट्स, ब्राइडल पैकेज, साफ-सफाई और अपॉइंटमेंट से जुड़ी जानकारी।',
      consultTitle: 'व्यक्तिगत हेयर या ब्राइडल सलाह चाहिए?',
      consultSub: 'हमारे विशेषज्ञ व्हाट्सएप और कॉल पर उपलब्ध हैं।',
      askWa: 'व्हाट्सएप पर पूछें',
      items: {
        'faq-1': {
          q: 'केराटिन और सिस्टीन हेयर ट्रीटमेंट में क्या अंतर है?',
          a: 'केराटिन बालों की बाहरी परत को कोट करके फ्रिज़ हटाता है और सीधा स्मूथ लुक देता है। सिस्टीन 100% फॉर्मल्डिहाइड-फ्री है जो अंदर से डैमेज रिपेयर करता है। दोनों 3 से 5 महीने तक चलते हैं।'
        },
        'faq-2': {
          q: 'कावूर, मंगलौर में हेयर स्प्रे कहाँ स्थित है?',
          a: 'हम कावूर जंक्शन में यूनियन बैंक के ऊपर (पहली मंज़िल, कावूर टावर) स्थित हैं। एयरपोर्ट रोड, बोंडेल और बिजई से पहुँचना बेहद आसान है।'
        },
        'faq-3': {
          q: 'सैलून खुलने और बंद होने का समय क्या है?',
          a: 'हम हफ्ते के 7 दिन खुले हैं! सोमवार: 9:00am–8:00pm, मंगलवार: 10:00am–8:00pm, बुधवार–रविवार: 9:00am–8:00pm।'
        },
        'faq-4': {
          q: 'ब्राइडल मेकअप की बुकिंग कितने समय पहले करनी चाहिए?',
          a: 'शादी के सीज़न में 2 से 4 महीने पहले बुकिंग की सलाह दी जाती है। प्री-ब्राइडल ट्रायल भी उपलब्ध है।'
        },
        'faq-5': {
          q: 'क्या सैलून यूनिसेक्स और पूरी तरह AC है?',
          a: 'जी हाँ! हेयर स्प्रे 100% यूनिसेक्स सैलून है और पूरी तरह एयर-कंडीशन्ड है।'
        },
        'faq-6': {
          q: 'पार्टी या शादी से पहले कौन-सा फेशियल सबसे अच्छा है?',
          a: 'तुरंत ग्लो के लिए विटामिन C ग्लो फेशियल या 24K गोल्ड लिफ्ट फेशियल सबसे लोकप्रिय हैं। संवेदनशील त्वचा के लिए हर्बल फेशियल बढ़िया रहता है।'
        },
        'faq-7': {
          q: 'हेयर स्प्रे कितने सालों से चल रहा है?',
          a: '2017 से हेयर स्प्रे लगातार 9 सालों से 5,000+ ग्राहकों को 4.7 स्टार रेटिंग के साथ सेवा दे रहा है।'
        }
      }
    },
    contact: {
      eyebrow: 'पता और संपर्क',
      heading: 'सैलून लोकेशन और सीधी संपर्क जानकारी',
      subtitle:
        'कावूर जंक्शन में यूनियन बैंक के ऊपर पार्किंग और AC सुविधा के साथ।',
      cardTitle: 'सैलून मुख्यालय',
      addressLabel: 'पता और लैंडमार्क',
      phoneLabel: 'सीधा कॉल नंबर',
      tapToCall: 'कॉल करने के लिए टैप करें',
      hoursLabel: 'समय',
      hoursText: 'सोम: 9am–8pm · मंगल: 10am–8pm · बुध–रवि: 9am–8pm',
      open7Days: 'हफ्ते के 7 दिन खुला',
      paymentLabel: 'भुगतान विकल्प',
      whatsappDesk: 'व्हाट्सएप डेस्क',
      directCall: 'डायरेक्ट कॉल',
      followInstagram: 'इंस्टाग्राम पर फॉलो करें',
      mapTitle: 'एयरपोर्ट रोड और बिजई से आसान पहुँच',
      directionsBtn: 'रास्ता देखें'
    },
    footer: {
      subtitle: 'यूनिसेक्स सैलून और एकेडमी · कावूर',
      description:
        '2017 से कावूर में हेयरकट, केराटिन व नैनोप्लास्टिया, ब्राइडल पैकेज और O+3 फेशियल के लिए बेहतरीन यूनिसेक्स सैलून।',
      yearsBadge: '9 वर्ष (2017 से)',
      navigation: 'नेविगेशन',
      signatureMenu: 'मुख्य सेवाएँ',
      salonAndHours: 'सैलून और समय',
      operatingHours: 'समय:',
      rights: 'हेयर स्प्रे यूनिसेक्स सैलून · कावूर, मंगलौर। सर्वाधिकार सुरक्षित।',
      replayIntro: 'इंट्रो एनिमेशन फिर देखें'
    },
    mobileBar: {
      call: 'कॉल',
      whatsapp: 'व्हाट्सएप',
      directions: 'रास्ता',
      bookNow: 'बुक करें'
    },
    booking: {
      badge: 'सीधी व्हाट्सएप और कॉल बुकिंग',
      title: 'अपॉइंटमेंट बुक करें',
      subtitle: 'कावूर, मंगलौर · कोई एडवांस पेमेंट नहीं · सीधे पुष्टि करें',
      step1: '1. ट्रीटमेंट चुनें',
      step2: '2. पसंदीदा विशेषज्ञ (वैकल्पिक)',
      step3: '3. तारीख चुनें',
      step4: '4. ग्राहक विवरण',
      anyExpert: 'कोई भी विशेषज्ञ',
      nextAvailable: 'अगले उपलब्ध',
      namePlaceholder: 'पूरा नाम *',
      phonePlaceholder: 'फोन / व्हाट्सएप नंबर *',
      notesPlaceholder: 'विशेष अनुरोध (वैकल्पिक)',
      promoPlaceholder: 'प्रोमो कोड (FIRSTGLAM)',
      apply: 'लागू करें',
      applied: 'लागू',
      estimatedLabel: 'अनुमानित राशि',
      callUs: 'कॉल करें',
      sendWa: 'व्हाट्सएप से भेजें'
    }
  }
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationDict;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'kn' || saved === 'hi') {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t: TRANSLATIONS[lang] }),
    [lang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
};
