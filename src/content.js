// EDIT THIS FILE to change the site. New project = add one object to `projects`.
// Optional per project: image: "/images/name.jpg" (file goes in public/images), link: "https://..."
export const profile = {
  roles: ["UI/UX Designer", "Mobile App Designer", "Arabic RTL Specialist", "Figma Prototyper"],
  links: [
    { label: "Behance", url: "https://www.behance.net/ahmedsalah840" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ahmed-m-salahaldeen/" },
    { label: "WhatsApp", url: "https://wa.me/201000195985" },
    // { label: "Email", url: "mailto:you@example.com" },
  ],
};

export const projects = [
  {
    title: "Wafer",
    tag: "Mobile app · Arabic RTL · Team",
    year: "2026",
    summary: "A hypermarket shopping app for the Saudi market, designed Arabic-first.",
    badge: "3rd place, UXAWY",
    details: "Team case study of a Saudi hypermarket app, designed in Arabic with full right-to-left layouts. Placed third in the UXAWY competition.",
    // Optional full case study (shown in the popup when present):
    // challenge: "...", research: ["...", "..."], results: [{ stat: "+35%", label: "retention" }],
    link: "https://www.behance.net/ahmedsalah840",
  },
  {
    title: "Evera",
    tag: "Mobile app · Gamification",
    year: "2026",
    summary: "A gamified habit tracker that makes small daily routines feel rewarding.",
    details: "Case study of a habit tracking app that uses game mechanics to keep people coming back.",
    link: "https://www.behance.net/ahmedsalah840",
  },
  {
    title: "Next up",
    tag: "Coming soon",
    year: "",
    summary: "New case studies land here as soon as they are finished.",
    soon: true,
  },
];

export const steps = [
  ["01", "Research", "Interviews and observation. Who uses it, what they need, where they get stuck."],
  ["02", "Structure", "Flows and wireframes. Every screen has one clear next move."],
  ["03", "Prototype", "Figma prototypes tested with real people, in Arabic RTL and English."],
  ["04", "Hand off", "Clean files and specs so developers build what was designed."],
];

export const services = [
  ["Mobile app design", "End to end UI/UX for iOS and Android apps, from flows to final screens."],
  ["Arabic RTL design", "Right-to-left layouts, Arabic typography and bilingual interfaces done properly."],
  ["Figma prototypes", "Clickable prototypes you can test with users before a line of code."],
  ["Design handoff", "Organized Figma files, components and specs ready for developers."],
];

// Skills row (edit freely): [short mark, name]
export const skills = [["Fg","Figma"],["Wf","Wireframing"],["Pt","Prototyping"],["Ux","UX research"],["Ar","Arabic RTL"],["Ui","Mobile UI"],["Ds","Design systems"]];
