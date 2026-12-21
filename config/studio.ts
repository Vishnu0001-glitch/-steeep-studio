// Use digits with country code, without spaces or a plus sign, for WhatsApp.
// Leave either contact blank to keep its delivery channel turned off.
export const owner = {
  whatsapp: "",
  email: "",
};

export const pricing = [
  {
    name: "Starter",
    amount: 4999,
    includes: [
      "Single-page business website",
      "Mobile-friendly design",
      "WhatsApp integration",
      "Google Maps integration",
      "Basic SEO",
    ],
  },
  {
    name: "Business",
    amount: 9999,
    includes: [
      "Up to five pages",
      "Custom design",
      "Interactive gallery",
      "Enquiry forms",
      "Digital menu",
      "Basic animations",
    ],
  },
  {
    name: "Premium",
    amount: 19999,
    includes: [
      "Advanced custom design",
      "Booking or e-commerce functionality",
      "Content management",
      "Advanced animations",
      "Performance optimization",
    ],
  },
];
export const extras = [
  ["Domain", "Annual renewal at your registrar’s rate"],
  ["Hosting", "Based on your traffic and provider"],
  [
    "Third-party services",
    "Charged by the provider for any paid tools you choose",
  ],
];
export const rupees = (amount: number) => "₹" + amount.toLocaleString("en-IN");
