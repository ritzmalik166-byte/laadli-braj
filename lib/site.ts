// Company details, taken from the existing laadligroup.com website and the
// approved Figma design. Do not edit without verification.
const live = "https://www.laadligroup.com";

export const site = {
  name: "Laadli Group",
  legalName: "Laadli Infra Private Limited",
  live,
  description: "Residential communities in Vrindavan by Laadli Group, planned around trees, water and quiet mornings.",
  phone: { display: "+91 70370 30598", href: "tel:+917037030598" },
  email: "info@laadligroup.com",
  // Enquiries post here (same handler as the other Laadli Group websites).
  formEndpoint: "https://formsubmit.co/ajax/info@laadligroup.com",
  directions: "https://maps.app.goo.gl/hM65YTwyVA24okzZ6",
} as const;

export const nav = [
  ["Our story", "/#story"],
  ["Projects", "/#projects"],
  ["Master plan", "/#plan"],
  ["Amenities", "/#amenities"],
  ["Location", "/#location"],
] as const;

export const stats = [
  ["5+", "Projects delivered"],
  ["1200+", "Happy families"],
  ["50+", "Acres developed"],
  ["75+", "Team members"],
] as const;

export const communities = ["Laadli Govindvan", "Laadli Shyamavan", "Laadli Radhavan"] as const;

export const projects = [
  {
    name: "Laadli Govindvan", image: "govindvan", alt: "The carved sandstone entrance of Laadli Govindvan at dusk",
    type: "Residential plots, Vrindavan",
    text: "A gated plotted community behind a carved sandstone entrance, close to the temples of Vrindavan.",
    link: "See Govindvan", href: `${live}/laadli-govindvan.html`,
  },
  {
    name: "Laadli Shyamavan", image: "shyamavan", alt: "The lit entrance gate of Laadli Shyamavan",
    type: "Plotted development, Khatu Shyam",
    text: "An integrated enclave of wide, tree-lined avenues and botanical gardens.",
    link: "See Shyamavan", href: `${live}/laadli-shyamavan.html`,
  },
  {
    name: "Laadli Radhavan", image: "radhavan", alt: "Artist’s impression of a garden pavilion at Laadli Radhavan",
    type: "Coming soon, Vrindavan",
    text: "Our next community in the land of Shri Krishna. Pre-launch registrations are open.",
    link: "Register interest", href: "/#visit",
  },
] as const;

// x and y are the pin centres, as a share of the 1280 × 760 map.
export const pins = [
  { name: "Mini golf", x: 17.23, y: 11.58 },
  { name: "Meditation center", x: 83.6, y: 12.24 },
  { name: "Swimming pool", x: 87.7, y: 45.39 },
  { name: "Lotus pond", x: 48.9, y: 40.53 },
  { name: "Goushala", x: 17.73, y: 68.42 },
  { name: "Main entrance", x: 49.0, y: 86.18 },
] as const;

export const amenities = [
  { name: "Meditation center", image: "meditation", text: "A quiet pavilion beside still water for prayer, yoga and stillness." },
  { name: "Goushala", image: "goushala", text: "A shelter for cows, kept in the spirit of seva that Braj has always known." },
  { name: "Swimming pool", image: "pool", text: "Clear water and open sky, for laps in the morning and calm in the evening." },
  { name: "Mini golf course", image: "golf", text: "Rolling greens for an unhurried round, a few steps from home." },
  { name: "Open gym", image: "gym", text: "Outdoor fitness under the trees, for every age in the family." },
] as const;
