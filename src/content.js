export const phoneDisplay = "+27 79 391 8482";
export const phoneHref = "tel:+27793918482";
export const landlineDisplay = "012 883 5614";
export const landlineHref = "tel:0128835614";
export const publicEmail = "riakonaelectrical@gmail.com";

// Quote form inbox. Change this when the office address should receive requests.
export const formEmail = "tanjanel1303@gmail.com";

export const whatsappHref =
  "https://wa.me/27793918482?text=" +
  encodeURIComponent("Hi Riakona Electrical, I need electrical assistance.");

export const services = [
  {
    id: "emergency",
    title: "Emergency & Fault Finding (24/7)",
    summary: "Rapid round-the-clock diagnostics and safe electrical repairs whenever power fails.",
    points: [
      "Power tripping and earth leakage faults",
      "Partial or complete property power outages",
      "Dead plugs, short circuits and lighting faults",
      "Urgent 24/7 electrical repairs",
    ],
    action: "Request 24/7 Callout",
    formValue: "Emergency & Fault Finding",
    emergency: true,
  },
  {
    id: "installations",
    title: "Installations & Upgrades",
    summary: "Complete wiring, distribution board upgrades, and appliance connections built to code.",
    points: [
      "Domestic, commercial and industrial wiring / rewiring",
      "DB board upgrades, prepaid meters and surge arrestors",
      "Indoor and outdoor lighting, and extra plug points",
      "Geysers, stoves, pool pumps and motor gates",
    ],
    action: "Request Installation Quote",
    formValue: "Installations & Upgrades",
    emergency: false,
  },
  {
    id: "backup",
    title: "Backup Power & Solar",
    summary: "Uninterrupted power for homes, offices, and commercial facilities.",
    points: [
      "Solar panel system installations",
      "Hybrid inverter and battery backup setups",
      "Backup generator installations and changeover switches",
      "Essential load circuit separation",
    ],
    action: "Request Backup Power Quote",
    formValue: "Backup Power & Solar",
    emergency: false,
  },
  {
    id: "compliance",
    title: "Compliance & Contracting",
    summary: "Safety certification, preventative maintenance, and industrial contracting.",
    points: [
      "Electrical safety inspections",
      "Certificates of Compliance (COC)",
      "Substation maintenance and support",
      "General electrical contracting and maintenance",
    ],
    action: "Book Inspection / Contracting",
    formValue: "Compliance, COC & Contracting",
    emergency: false,
  },
];

export const filters = [
  { id: "all", label: "All Services" },
  { id: "emergency", label: "Emergency & Faults" },
  { id: "installations", label: "Installations & Upgrades" },
  { id: "backup", label: "Backup Power & Solar" },
  { id: "compliance", label: "Compliance & Contracting" },
];

const base = import.meta.env.BASE_URL;

export const photos = [
  { src: `${base}photos/panel.jpg`, alt: "Electrician testing connections inside a distribution board" },
  { src: `${base}photos/cabinet.jpg`, alt: "Work inside an open electrical cabinet" },
  { src: `${base}photos/solar.jpg`, alt: "Solar panels being fitted on a roof" },
  { src: `${base}photos/solar-2.jpg`, alt: "Rooftop solar installation" },
];

export const reviews = [
  {
    name: "Ignatious Mathebe",
    href: "https://www.google.com/maps/contrib/106127760721050236804/reviews?hl=en-GB",
    quote:
      "Very professional and reliable electrical service. They quickly identified and resolved the electrical fault. Excellent troubleshooting skills, friendly staff, and quality workmanship. Highly recommended for anyone needing electrical repairs or troubleshooting!",
  },
  {
    name: "Liefling Buhle",
    href: "https://www.google.com/maps/contrib/101896542811313466526/reviews?hl=en-GB",
    quote:
      "I received outstanding service and appreciated their patience. They were flexible with their availability and successfully resolved my issue. Thank you, Riakhona Electrical Solutions and Projects",
  },
  {
    name: "Robyn Davies",
    href: "https://www.google.com/maps/contrib/102710423403921527085/reviews?hl=en-GB",
    quote: "Very efficient and Professional, very happy with the service recieved",
  },
  {
    name: "Harris Selala",
    href: "https://www.google.com/maps/contrib/108183685629948559591/reviews?hl=en-GB",
    quote:
      "I wanted to take a moment to commend your electrician and the entire team for the great service provided. The professionalism and efficiency demonstrated were truly impressive. Thank you for maintaining such high standards. I look forward to working with you again.",
  },
  {
    name: "Aaron Mudimeli",
    href: "https://www.google.com/maps/contrib/112910252229498929740/reviews?hl=en-GB",
    quote:
      "Best electrical service provider around Pretoria. Quick response and excellent service, even on weekends and public holidays. Constant follow up on the work done and provide suggestions and solutions to your problem. Completely satisfied with their work.",
  },
  {
    name: "Juliet Muntsoane",
    href: "https://www.google.com/maps/contrib/101239438865565600373/reviews?hl=en-GB",
    quote: "The service was exceptional! Very happy",
  },
  {
    name: "Sithembile Phiri",
    href: "https://www.google.com/maps/contrib/108058613235110554085/reviews?hl=en-GB",
    quote: "Very professional and competent. Highly recommend them",
  },
  {
    name: "Hatim Hassan",
    href: "https://www.google.com/maps/contrib/114861887212943775592/reviews?hl=en-GB",
    quote:
      "Brilliant! You could immediately see he knew exactly what he was doing and was very professional and friendly which put me at ease immediately. He then proceeded to quickly and efficiently locate and resolve the issue. Highly recommend for any electrical work you may have!",
  },
  {
    name: "Siyabonga Mazibuko",
    href: "https://www.google.com/maps/contrib/114977393775486501183/reviews?hl=en-GB",
    quote:
      "Sipho and Thomas went far and beyond in helping us solve our electrician issue. They were fast in communication and availability along with being patient and sharing their expert advice and making sure that the customer is sorted. Would highly recommend them and definitely call them again!",
  },
  {
    name: "C Charles",
    href: "https://www.google.com/maps/contrib/111224419318602821688/reviews?hl=en-GB",
    quote:
      "Riakona Electrical Solutions and Projects is the company to work with. I love their works! So clean, tidy and timely. I booked an appointment with Mr Sipho and he got to my place at exactly the same time - no Africa time. Also he's very understanding and answers all my questions. His work was extremely exceptional and excellent. I will continually work with your esteemed company. Keep it up",
  },
  {
    name: "Marcia Paidamoyo Mureriwa",
    href: "https://www.google.com/maps/contrib/110148200310349558866/reviews?hl=en-GB",
    quote:
      "Sipho did an excellent job at fixing the electrical switch of the stove, which is now working perfectly. He was punctual and tried his best to accommodate my schedule. The service was efficient, professional and friendly. Would definitely recommend Riakona Electrical Solutions and Projects services.",
  },
  {
    name: "Patience Mabilo",
    href: "https://www.google.com/maps/contrib/109109043538082816704/reviews?hl=en-GB",
    quote:
      "Absolutely appreciate the professionalism from Sipho. Quick diagnosis, efficient and affordable. Billing options a plus for me. I have well functioning plugs, microwave and new stove installed!! Very happy customer and would recommend Riakona!",
  },
  {
    name: "Tebogo",
    href: "https://www.google.com/maps/contrib/115954759236325499754/reviews?hl=en-GB",
    quote:
      "I needed assistance with an urgent request for quotation to meet a procurement deadline & I was assisted in a fast manner. They know how to do their job & they communicate effectively.",
  },
];

export const nav = [
  { href: "#top", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];
