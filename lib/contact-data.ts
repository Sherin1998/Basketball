export const contactSectionCopy = {
  eyebrow: "Apex Sphere",
  title: "Contact Us",
  intro:
    "Reach our headquarters team for samples, wholesale programs, and partnership inquiries—or connect with a retail store near you.",
  formHeading: "Send a message",
  officeHeading: "Global headquarters",
  officeSubtext: "Manufacturing, R&D, and corporate operations",
  channelsHeading: "How to reach us",
  supportHeading: "24/7 Customer Support",
  supportSubtext: "Prefer to talk? Call us any time.",
  storesHeading: "Retail & partner stores",
  storesSubtext: "Find Apex Sphere basketballs at authorized locations worldwide.",
  submitLabel: "Send message",
  successTitle: "Ready to send",
  successBody:
    "Your email app should open with your message pre-filled. If it did not open, email us directly at hello@apexsphere.com.",
} as const;

export const headquarters = {
  name: "Apex Sphere Global Headquarters",
  addressLines: [
    "2400 Innovation Boulevard",
    "Houston, TX 77002",
    "United States",
  ],
  hours: "Mon–Fri · 8:00 AM – 6:00 PM CT",
  image: {
    src: "/images/contact/corporate-office.png",
    alt: "Apex Sphere corporate headquarters — modern glass office tower at twilight",
  },
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=2400+Innovation+Boulevard+Houston+TX+77002",
} as const;

export const contactSupportVisual = {
  src: "/images/contact/support-ball.png",
  fallbackSrc: "/images/basketball-transparent.png",
  alt: "",
} as const;

export const contactPhones = [
  {
    id: "support",
    label: "Customer support",
    display: "+1 (888) 273-7743",
    tel: "+18882737743",
    note: "24/7 · orders & product care",
  },
  {
    id: "sales",
    label: "Sales & samples",
    display: "+1 (713) 555-0142",
    tel: "+17135550142",
    note: "Mon–Fri · leagues, teams, retail",
  },
  {
    id: "wholesale",
    label: "Wholesale desk",
    display: "+1 (713) 555-0198",
    tel: "+17135550198",
    note: "Mon–Fri · volume & distribution",
  },
] as const;

export const contactEmails = [
  {
    id: "general",
    label: "General inquiries",
    address: "hello@apexsphere.com",
  },
  {
    id: "sales",
    label: "Sales & wholesale",
    address: "sales@apexsphere.com",
  },
  {
    id: "partners",
    label: "Partnerships",
    address: "partners@apexsphere.com",
  },
  {
    id: "support",
    label: "Customer support",
    address: "support@apexsphere.com",
  },
] as const;

export const retailStores = [
  {
    id: "houston",
    city: "Houston",
    region: "Texas, USA",
    address: "1200 Main Street, Suite 400",
    phone: "+1 (713) 555-0101",
    phoneTel: "+17135550101",
    email: "houston.store@apexsphere.com",
  },
  {
    id: "dallas",
    city: "Dallas",
    region: "Texas, USA",
    address: "880 Commerce Street",
    phone: "+1 (214) 555-0124",
    phoneTel: "+12145550124",
    email: "dallas.store@apexsphere.com",
  },
  {
    id: "chicago",
    city: "Chicago",
    region: "Illinois, USA",
    address: "415 Michigan Avenue",
    phone: "+1 (312) 555-0166",
    phoneTel: "+13125550166",
    email: "chicago.store@apexsphere.com",
  },
  {
    id: "los-angeles",
    city: "Los Angeles",
    region: "California, USA",
    address: "900 Olympic Boulevard",
    phone: "+1 (213) 555-0180",
    phoneTel: "+12135550180",
    email: "la.store@apexsphere.com",
  },
  {
    id: "new-york",
    city: "New York",
    region: "New York, USA",
    address: "200 Fifth Avenue, Floor 12",
    phone: "+1 (212) 555-0133",
    phoneTel: "+12125550133",
    email: "nyc.store@apexsphere.com",
  },
  {
    id: "miami",
    city: "Miami",
    region: "Florida, USA",
    address: "1450 Brickell Avenue",
    phone: "+1 (305) 555-0177",
    phoneTel: "+13055550177",
    email: "miami.store@apexsphere.com",
  },
  {
    id: "toronto",
    city: "Toronto",
    region: "Ontario, Canada",
    address: "100 King Street West",
    phone: "+1 (416) 555-0149",
    phoneTel: "+14165550149",
    email: "toronto.store@apexsphere.com",
  },
  {
    id: "london",
    city: "London",
    region: "United Kingdom",
    address: "22 Bishopsgate, Level 8",
    phone: "+44 20 7946 0822",
    phoneTel: "+442079460822",
    email: "london.store@apexsphere.com",
  },
] as const;

/** Primary support line (form mailto default) */
export const customerSupport = {
  phoneDisplay: contactPhones[0].display,
  phoneTel: contactPhones[0].tel,
  email: contactEmails[3].address,
} as const;

export const contactFormFields = {
  name: { id: "contact-name", label: "Name", placeholder: "Your full name" },
  email: { id: "contact-email", label: "Email", placeholder: "you@example.com" },
  query: {
    id: "contact-query",
    label: "Query",
    placeholder: "Describe your question or request…",
  },
} as const;
