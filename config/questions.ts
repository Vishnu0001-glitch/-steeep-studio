import { pricing, policies, rupees } from "./studio";
export const questions = [
  [
    "How much does a website cost?",
    pricing.map((p) => p.name + " starts at " + rupees(p.amount)).join(". ") +
      ". We confirm the cost with you once we know the pages and features you need.",
  ],
  [
    "How long does it take to build a website?",
    policies["Delivery timeframe"] ||
      "Timing depends on the pages, features and content you have ready. Tell us about any deadline when you request a quote.",
  ],
  [
    "Are domain and hosting included?",
    "Domain registration, hosting and any paid third-party services are separate from the website price.",
  ],
  [
    "Will my website work on mobile devices?",
    "Yes. We design for small screens and check that text, menus and enquiry buttons work on phones as well as desktops.",
  ],
  [
    "Can I update my website myself?",
    "Premium includes content management. Tell us which items you change most often so we can plan how you’ll edit them.",
  ],
  [
    "Do you provide website maintenance?",
    "Yes. We can help with updates, content changes and checks after launch. " +
      (policies["Maintenance charges"] ||
        "Ask us for a maintenance quote based on the help you need."),
  ],
  [
    "Can you redesign my existing website?",
    "Yes. Share your site and tell us what’s hard for customers to do. We’ll look at the layout, navigation and links worth keeping.",
  ],
  [
    "Can I integrate WhatsApp and Google Maps?",
    "Yes. Both are included with Starter. We can link to your business number and show customers how to find you.",
  ],
  [
    "Will my website appear on Google?",
    "We can help Google find and understand your pages. Google decides when to index a site and where to rank it.",
  ],
  [
    "Can you integrate online payments?",
    "Yes. For online stores, we can connect a payment provider. Its approval process and fees are separate from our website pricing.",
  ],
  [
    "Do you provide booking systems?",
    "Yes. Premium can include booking functionality. We’ll plan how customers choose a service, pick a time and receive confirmation.",
  ],
  [
    "How do I get started?",
    "Choose a package or a concept you like, then tell us about your business in the enquiry form. If you’re unsure about budget, choose “I’d like advice”.",
  ],
];
