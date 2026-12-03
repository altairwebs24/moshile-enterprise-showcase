export const business = {
  name: "Moshile Enterprises",
  descriptor: "Construction & Supply",
  location: "Pretoria, South Africa",
  phone: "079 058 3851",
  phoneHref: "tel:0790583851",
  email: "moshile.enterprises@gmail.com",
  website: "https://moshileenterprises.co.za",
  registration: "2019/056480/07",
} as const;

export const media = {
  logo: "https://qmmfamrqjuatlgniotiu.supabase.co/storage/v1/object/public/moshile-enterprise-public/brand%2Fmoshile-logo.jpg",
  workSite:
    "https://qmmfamrqjuatlgniotiu.supabase.co/storage/v1/object/public/moshile-enterprise-public/photos%2Fsite-work.jpg",
  safetyGear:
    "https://qmmfamrqjuatlgniotiu.supabase.co/storage/v1/object/public/moshile-enterprise-public/photos%2Fsafety-gear.jpg",
  apartmentRenovation:
    "https://qmmfamrqjuatlgniotiu.supabase.co/storage/v1/object/public/moshile-enterprise-public/videos%2Fapartment-renovation.mp4",
  garageUpgrades:
    "https://qmmfamrqjuatlgniotiu.supabase.co/storage/v1/object/public/moshile-enterprise-public/videos%2Fgarage-upgrades.mp4",
} as const;

export const serviceGroups = [
  {
    title: "Build & structure",
    services: [
      "New projects",
      "Building",
      "Rough foundation slabs",
      "Scaffolding for hire",
    ],
  },
  {
    title: "Trades & finishes",
    services: [
      "Painting",
      "Electrical",
      "Plumbing",
      "Renovations",
      "Alterations",
      "Roofing & waterproofing",
      "Tiling installation",
      "Window fitting",
      "Motor gate & electric fence installation",
    ],
  },
  {
    title: "Site, plant & supply",
    services: [
      "Landscaping",
      "Paving",
      "Ready-mix concrete",
      "PPE",
      "Logistics",
      "Maintenance",
      "Rubble removal",
    ],
  },
] as const;

export const serviceAreas = [
  "Pretoria East",
  "Pretoria North",
  "Centurion",
  "East Lynne",
  "Rustenburg",
  "Montana",
  "North West",
  "Pretoria West",
  "Mamelodi",
] as const;

export const materials = [
  { name: "Building sand", price: "R 650.00", quantity: "per 1.5 ton" },
  { name: "Plaster & river sand", price: "R 850.00", quantity: "per 1.5 ton" },
  { name: "B-Mix concrete", price: "R 800.00", quantity: "per 1.5 ton" },
] as const;