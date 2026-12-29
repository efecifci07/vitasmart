import type { Dictionary } from "./tr";

const en: Dictionary = {
  nav: {
    label: "Main menu",
    home: "Home",
    services: "Services",
    doctors: "Our Doctors",
    tour: "Virtual Tour",
    contact: "Contact",
    book: "Book Now",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
    switchLanguage: "Türkçe sürüme geç",
    logo: "VitaSmart home page",
  },
  home: {
    meta: {
      title: "VitaSmart | Smart Health Clinic",
      description:
        "Modern medicine, artificial intelligence and people-centred care come together at VitaSmart. Book telehealth, check-up and AI pre-assessment visits.",
    },
    titleLines: ["Your Health,", "Managed Smartly"],
    lead: "At VitaSmart Health Clinic, modern medicine, artificial intelligence and people-centred care come together. The smartest solutions for your health, in expert hands.",
    leadMobile: "We are by your side with personal health services for a healthier, stronger life.",
    tourButton: "Take the Virtual Tour",
    heroAlt: "Smiling doctor in a white coat with a stethoscope around the neck",
    servicesTitle: "Our Services",
    more: "Learn More",
    doctorsTitle: "Our Specialists",
    doctorsLead: "Our experienced and trusted specialists are here to give you the best possible care.",
    statsTitle: "VitaSmart in numbers",
    stats: [
      { icon: "heart-beat", value: "10,000+", label: "Happy Patients" },
      { icon: "doctor", value: "15+", label: "Specialists" },
      { icon: "support", value: "24/7", label: "Support" },
      { icon: "star", value: "4.9", label: "Satisfaction" },
    ],
  },
  services: {
    meta: {
      title: "Our Services | VitaSmart",
      description:
        "Telehealth visits, personal check-up programmes and AI-assisted pre-assessment: explore VitaSmart's technology-supported health services.",
    },
    title: "Our Services",
    lead: "We are by your side for a healthier life with personal, technology-supported health services.",
    featuresTitle: "Why VitaSmart?",
    features: [
      { icon: "shield", title: "Safe and Private", text: "All your data stays private and secure." },
      { icon: "people", title: "Personal Approach", text: "We plan health services around you." },
      { icon: "certified", title: "Science and Technology", text: "Current medical practice and advanced technology." },
      { icon: "clock", title: "Time Saving", text: "Fast, easy and effective health solutions." },
    ],
    stepsTitle: "How does it work?",
    includesTitle: "What do we offer?",
    back: "All services",
    items: {
      "tele-tip": {
        icon: "message",
        name: "Telehealth",
        short: "Fast and easy care through video visits with our specialists.",
        text: "Get health advice by video call with our specialists. Quick and effective support from the comfort of your home.",
        button: "Book a Telehealth Visit",
        meta: {
          title: "Telehealth: Online Doctor Visits | VitaSmart",
          description:
            "Meet specialist doctors by video from home. See what the VitaSmart telehealth service covers, how it works and how to book.",
        },
        includes: [
          "Video visits for check-ins and follow-up",
          "Reviewing lab and imaging results together",
          "Advice on treatment plans and medication use",
          "Referral to an in-person visit when needed",
        ],
        steps: [
          { title: "Book your visit", text: "Tell us your preferred day and specialty in the contact form." },
          { title: "Get your link", text: "We send the visit link and time to you by email." },
          { title: "Meet your doctor", text: "Join the secure visit from your phone or computer." },
        ],
      },
      "check-up": {
        icon: "heart-beat",
        name: "Check-Up",
        short: "Keep track of your health with personal check-up programmes.",
        text: "Keep your health under regular control with our comprehensive check-up programmes and benefit from early diagnosis.",
        button: "View Check-up Programmes",
        meta: {
          title: "Check-Up Programmes | VitaSmart",
          description:
            "VitaSmart check-up programmes planned around your age and risk factors: what they cover, how to prepare and how results work.",
        },
        includes: [
          "Basic programme: blood count, blood sugar, cholesterol and internal medicine exam",
          "Heart programme: ECG, stress test and cardiology exam",
          "Comprehensive programme: imaging and review by several specialties",
          "Results reviewed with a doctor in every programme",
        ],
        steps: [
          { title: "Choose a programme", text: "We find the right programme for your age and medical history." },
          { title: "Get prepared", text: "Blood tests usually need 8-12 hours of fasting; details are shared when you book." },
          { title: "Review your results", text: "Your doctor talks through the results and prepares a follow-up plan." },
        ],
      },
      "ai-on-degerlendirme": {
        icon: "ai-chip",
        name: "AI Pre-Assessment",
        short: "Take a smart first step with AI-assisted pre-assessment.",
        text: "Analyse your symptoms with our AI-assisted pre-assessment tool and get the right guidance and early information.",
        button: "Start the Assessment",
        meta: {
          title: "AI Pre-Assessment | VitaSmart",
          description:
            "Choose your complaint and see which specialist to visit. The VitaSmart pre-assessment tool guides you to a specialty, it does not diagnose.",
        },
        includes: [
          "A suggested specialty based on your complaint",
          "A chance to prepare before seeing the doctor",
          "A result in seconds, without signing up",
          "Transparent guidance that does not replace a diagnosis",
        ],
        steps: [
          { title: "Choose your complaint", text: "Pick the closest option from the list below." },
          { title: "See your guidance", text: "The tool suggests a specialty and a doctor." },
          { title: "Book your visit", text: "See your doctor for a full assessment." },
        ],
      },
    },
  },
  assessment: {
    title: "Pre-assessment",
    question: "Which complaint bothers you the most?",
    options: [
      { label: "Palpitations or blood pressure problems", doctor: "carla-vito" },
      { label: "Fatigue, fever or stomach problems", doctor: "mike-sans" },
      { label: "Abdominal swelling, hernia or surgery advice", doctor: "li-shu" },
    ],
    submit: "See Result",
    result: "Suggested specialist",
    warning:
      "This tool uses sample rules and does not diagnose. In an emergency such as chest pain, shortness of breath or loss of consciousness, call 112 immediately.",
  },
  doctors: {
    meta: {
      title: "Our Doctors | VitaSmart",
      description:
        "Meet VitaSmart's general surgery, internal medicine and cardiology specialists and book a visit with the right doctor.",
    },
    title: "Our Doctors",
    lead: "Our experienced and trusted specialists are here to give you the best possible care.",
    listTitle: "Our specialists",
    focus: "Areas of interest",
    items: [
      {
        id: "li-shu",
        name: "Op. Dr. Li Shu",
        branch: "General Surgery Specialist",
        bio: "Keeps patients informed step by step, from before surgery through recovery.",
        focus: ["Hernia surgery", "Gallbladder conditions", "Laparoscopic surgery"],
      },
      {
        id: "mike-sans",
        name: "Dr. Mike Sans",
        branch: "Internal Medicine Specialist",
        bio: "Combines regular check-ins and lifestyle support in long-term care.",
        focus: ["Diabetes follow-up", "Blood pressure management", "Check-up review"],
      },
      {
        id: "carla-vito",
        name: "Dr. Carla Vito",
        branch: "Cardiology Specialist",
        bio: "Focuses on early diagnosis and preventive care for heart health.",
        focus: ["Rhythm disorders", "Stress test and ECG", "Protecting heart health"],
      },
    ],
    photoAlt: "portrait",
  },
  tour: {
    meta: {
      title: "Virtual Tour | VitaSmart",
      description:
        "Explore the reception, exam room, laboratory and telehealth studio of the VitaSmart clinic before your visit.",
    },
    title: "Virtual Tour",
    lead: "Get to know our clinic before you arrive. Move between rooms with the arrows or the buttons below.",
    sliderLabel: "Clinic areas",
    previous: "Previous area",
    next: "Next area",
    note: "The images are illustrations.",
    rooms: [
      { id: "reception", name: "Reception", text: "Our welcome team registers you and guides you to the right department.", alt: "Illustration of a reception desk, waiting chairs and plants" },
      { id: "exam", name: "Exam Room", text: "Calm, bright rooms where you can talk comfortably with your doctor.", alt: "Illustration of a room with an exam bed, a doctor's desk and a window" },
      { id: "lab", name: "Laboratory", text: "Your tests are processed on site and results reach your doctor digitally.", alt: "Illustration of a laboratory with a microscope, test tubes and cabinets" },
      { id: "tele", name: "Telehealth Studio", text: "Online visits take place in this quiet and private studio.", alt: "Illustration of a studio with a video call open on a large screen" },
    ],
  },
  contact: {
    meta: {
      title: "Contact and Appointments | VitaSmart",
      description:
        "Reach VitaSmart: address in Ataşehir, Istanbul, phone, email, opening hours and appointment form.",
    },
    title: "Contact",
    lead: "Get in touch with your questions or book a visit with ease. We are here for your health.",
    infoTitle: "Contact details",
    address: "Address",
    addressLines: ["VitaSmart Healthy Living and Medical Centre", "Örnek Mah. Sağlık Sk. No: 10", "Ataşehir / Istanbul"],
    phone: "Phone",
    email: "Email",
    hours: "Opening Hours",
    hoursRows: [
      ["Monday - Friday", "08:30 - 18:00"],
      ["Saturday", "09:00 - 14:00"],
    ],
    privacyLines: ["Your personal data is private and secure.", "Protected under Turkish data protection law no. 6698."],
    form: {
      title: "Get in Touch / Book a Visit",
      lead: "Fill in the form and we will get back to you as soon as possible.",
      name: "Full Name",
      phone: "Phone Number",
      phonePlaceholder: "5XX XXX XX XX",
      email: "Email Address",
      emailPlaceholder: "example@mail.com",
      subject: "Subject",
      subjectPlaceholder: "Appointment / Question / Information",
      subjects: ["Appointment", "General Question", "Information Request"],
      message: "Your Message (Optional)",
      messagePlaceholder: "Write your message...",
      submit: "Send",
      sending: "Sending",
      note: "Your details stay private and are only used for your appointment request.",
      errors: {
        name: "Please enter your first and last name.",
        phone: "Enter a 10-digit phone number starting with 5.",
        email: "Enter a valid email address.",
        subject: "Please choose a subject.",
      },
      successTitle: "Thank you, your form is complete.",
      successText: "This is a student project; your details were not sent or stored anywhere.",
      again: "Fill in a new form",
    },
  },
  guide: {
    meta: {
      title: "Patient Guide | VitaSmart",
      description:
        "Answers to common questions about preparing for a visit, test results, online visits and changing appointments.",
    },
    title: "Patient Guide",
    lead: "Answers to the questions we hear most before a visit.",
    items: [
      { q: "What should I bring to my appointment?", a: "Bring your ID, any earlier lab and imaging results, and a list of the medicines you use." },
      { q: "Do I need to fast before a check-up?", a: "Programmes with blood tests usually require 8-12 hours of fasting. You can drink water. If you take regular medication, ask your doctor first." },
      { q: "What do I need for a telehealth visit?", a: "A phone or computer with a camera, an internet connection and a quiet place are enough." },
      { q: "How can I change my appointment?", a: "Call us on 0850 123 45 67 to change or cancel your appointment." },
      { q: "What should I do in an emergency?", a: "Do not wait for an appointment. Call the 112 emergency line immediately." },
    ],
  },
  legal: {
    privacy: {
      meta: {
        title: "Privacy Policy | VitaSmart",
        description: "The privacy policy explaining how personal data is handled on the VitaSmart website.",
      },
      title: "Privacy Policy",
      sections: [
        { title: "About this site", text: "VitaSmart is a student project made for the Fundamentals of Web Design course. It is not a real healthcare provider." },
        { title: "Form data", text: "The details you type in the contact form are only checked in your browser. They are not sent to or stored on any server." },
        { title: "Cookies", text: "The site does not use advertising or tracking cookies." },
      ],
    },
    terms: {
      meta: {
        title: "Terms of Use | VitaSmart",
        description: "Terms of use for the VitaSmart website and the disclaimer for its health content.",
      },
      title: "Terms of Use",
      sections: [
        { title: "Educational content", text: "The clinic, doctor names, statistics and contact details on this site are examples made for educational purposes." },
        { title: "Medical disclaimer", text: "The site content and the pre-assessment tool do not replace medical advice or diagnosis. See a doctor about any health problem." },
        { title: "Images", text: "The photos come from Pexels and the people in them have no real connection to the people described on the site." },
      ],
    },
  },
  notFound: {
    title: "We could not find that page",
    text: "The page may have moved or the address may be mistyped. You can continue from the home page.",
    home: "Back to Home",
  },
  cta: { title: "Take the first step for your health today", text: "Let us plan your visit together for the right day and doctor." },
  footer: {
    about: "With modern medicine, our specialists and a people-centred approach, we are by your side for healthier tomorrows.",
    links: "QUICK LINKS",
    contact: "CONTACT",
    trust: "TRUSTED HEALTH, SMART LIFE",
    trustText: "Take smart steps towards healthier tomorrows with VitaSmart.",
    badge: ["Trusted Health Provider", "Licensed and Audited"],
    home: "Home",
    services: "Our Services",
    doctors: "Our Specialists",
    guide: "Patient Guide",
    book: "Book a Visit",
    contactLink: "Contact",
    address: ["Örnek Mah. Sağlık Sk. No: 10", "Ataşehir / Istanbul"],
    support: "24/7 Support Line",
    copyright: "© 2026 VitaSmart Health Services. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
  },
};

export default en;
