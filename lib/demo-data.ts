export const demoCopy = {
  buttonLabel: "Book a demo call",
  modalTitle: "Book a demo call",
  modalSubtitle:
    "Schedule a walkthrough of our product line, manufacturing capabilities, and partnership programs.",
  submitLabel: "Request demo",
  successTitle: "Demo request ready",
  successBody:
    "Your email app will open with your demo details. Our team will confirm your slot within one business day.",
  closeLabel: "Close",
} as const;

export const demoFormFields = {
  name: { id: "demo-name", label: "Name", placeholder: "Your full name" },
  email: { id: "demo-email", label: "Email", placeholder: "you@company.com" },
  company: { id: "demo-company", label: "Organization", placeholder: "League, club, or retailer" },
  date: { id: "demo-date", label: "Preferred date", placeholder: "" },
  notes: {
    id: "demo-notes",
    label: "What would you like to cover?",
    placeholder: "Products, bulk orders, customization…",
  },
} as const;

export const DEMO_BOOKING_EMAIL = "demos@apexsphere.com";
