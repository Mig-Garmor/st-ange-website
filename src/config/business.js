export const business = {
  name: "St Ange Auto Service",
  siteUrl: "https://www.stangeautoservice.com",
  email: "st.angeautos@gmail.com",
  phone: {
    display: "832-572-7121",
    href: "tel:+18325727121",
    schema: "+1-832-572-7121",
  },
  localAreaCodes: ["281", "832", "346", "713"],
  // How long we keep data; the privacy page states these and the nightly job enforces them.
  // clickMonths is enforced by Website Hub instead: keep it equal to this site's retention.eventMonths there.
  retention: { ipHashDays: 7, chatMonths: 18, leadYears: 3, clickMonths: 24 },
  // Shown on the chat request form's tick box and stored word for word with each request as proof of consent.
  callbackConsent:
    "My phone number and email are correct, and St Ange Auto Service may call or text me about this request. Reply STOP to stop texts.",
  address: {
    street: "108 Schilling Ave",
    area: "Schilling Avenue",
    city: "Baytown",
    region: "TX",
    postalCode: "77520",
    country: "US",
  },
  geo: { latitude: 29.7494074, longitude: -94.9660578 },
  hours: [
    {
      label: "Monday – Thursday",
      shortLabel: "Mon – Thu",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "08:00",
      closes: "18:00",
      display: "8:00 AM – 6:00 PM",
    },
    {
      label: "Friday – Saturday",
      shortLabel: "Fri – Sat",
      days: ["Friday", "Saturday"],
      opens: "08:00",
      closes: "17:00",
      display: "8:00 AM – 5:00 PM",
    },
    { label: "Sunday", shortLabel: "Sun", days: [], display: "Closed" },
  ],
  hoursShort: "Open Mon–Sat from 8 AM",
  links: {
    maps: "https://maps.app.goo.gl/A8ivrDxLWE9yHxfS6",
    googleProfile: "https://maps.app.goo.gl/kRiqUGChingHzADh6",
    reviews:
      "https://search.google.com/local/reviews?placeid=ChIJiRaP15ZdP4YRQL29VtCpdp0",
    facebook: "https://www.facebook.com/profile.php?id=100092729229414",
  },
  mapEmbedUrl: "https://www.google.com/maps?q=108+Schilling+Ave,+Baytown,+TX+77520&output=embed",
  defaultImage: "/assets/mechanic-bg.webp",
  yearsExperience: "30+",
};

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`;
export const shortAddress = `${business.address.street}, ${business.address.city}`;

// ZIP codes people search with, from Search Console; the shop's own ZIP is first.
export const serviceZips = ["77520", "77521", "77523"];
export const serviceZipsText = `${serviceZips.slice(0, -1).join(", ")} and ${serviceZips.at(-1)}`;

const openSlots = business.hours.filter((slot) => slot.days.length);
const closedSlots = business.hours.filter((slot) => !slot.days.length);
export const hoursSummary = [
  ...openSlots.map((slot) => `${slot.label} ${slot.display}`),
  `closed ${closedSlots.map((slot) => slot.label).join(" and ")}`,
].join(", ");

// Ends every meta description; AGENTS.md caps the whole description at 160 characters.
const contactLine = `${fullAddress} · ${business.phone.display} · ${business.hoursShort}`;
export const withContact = (description) => `${description} ${contactLine}`;

export const chatUnavailable = `Chat is unavailable right now. Call us at ${business.phone.display}.`;

export const hoursAndLocation = [
  `We're at ${fullAddress}.`,
  ...business.hours.map((slot) => `${slot.label}: ${slot.display}`),
  `Questions? Call us at ${business.phone.display}.`,
].join("\n");

export const services = [
  {
    slug: "car-alignment",
    name: "Wheel Alignment",
    image: "/assets/car-alignment.webp",
    summary:
      "Car pulling to one side or tires wearing unevenly? We check and adjust your alignment so the car drives straight and your tires last longer.",
  },
  {
    slug: "ac-repair",
    name: "A/C Repair",
    image: "/assets/ac-repair.webp",
    summary:
      "Baytown heat is hard on any A/C. We find out why yours is blowing warm or weak, track down leaks and get the cold air back.",
  },
  {
    slug: "brake-repair",
    name: "Brake Repair",
    image: "/assets/brake-repair.webp",
    summary:
      "Squealing, grinding or a soft pedal? We inspect pads, rotors and the whole brake system, then fix only what needs fixing.",
  },
  {
    slug: "transmission-repair",
    name: "Transmission Repair",
    image: "/assets/transmission-repair.webp",
    summary:
      "Slipping, hard shifts or a leak under the car? We find out what's actually wrong with your transmission before recommending any repair.",
  },
  {
    slug: "suspension-steering",
    name: "Suspension & Steering",
    image: "/assets/suspension-repair.webp",
    summary:
      "Clunks over bumps, a bouncy ride or loose steering usually mean worn shocks, struts or steering parts. We find the cause and repair it.",
  },
  {
    slug: "tires",
    name: "New Tires",
    image: "/assets/tires-repair.webp",
    summary:
      "Affordable new tires, mounted and balanced, so you can get back on the road without overspending.",
  },
];
