export const projects = [
  {
    slug: "ember-and-oak",
    name: "Ember & Oak",
    kind: "Café",
    cover: "coffee",
    features: "Menu, gallery & reservations",
  },
  {
    slug: "saffron-house",
    name: "Saffron House",
    kind: "Restaurant",
    cover: "house0",
    features: "Signature dishes & private dining",
  },
  {
    slug: "butter-and-bloom",
    name: "Butter & Bloom",
    kind: "Bakery",
    cover: "bloom0",
    features: "Custom cakes & order enquiries",
  },
  {
    slug: "form-athletics",
    name: "FORM Athletics",
    kind: "Fitness",
    cover: "form0",
    features: "Memberships, classes & trials",
  },
  {
    slug: "maison-muse",
    name: "Maison Muse",
    kind: "Salon",
    cover: "muse0",
    features: "Treatments, stylists & appointments",
  },
  {
    slug: "stillform",
    name: "STILLFORM",
    kind: "Fashion",
    cover: "still0",
    features: "Lookbook, wishlist & checkout",
  },
  {
    slug: "northline-estates",
    name: "Northline Estates",
    kind: "Real estate",
    cover: "north0",
    features: "Property search & site visits",
  },
] as const;
export type Project = (typeof projects)[number];
export const demoPath = (p: Project) => "/work/" + p.slug;
