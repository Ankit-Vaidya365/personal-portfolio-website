export const ROLES = ["Ethical Hacker", "Fullstack Developer", "AI Enthusiast"];

export const SKILLS = [
  { cat: "Security", items: ["Ethical Hacking", "Networking", "Cyber Defense"], proof: "Won the Model Institute of Technology CTF, 2026" },
  { cat: "Programming", items: ["C", "JavaScript", "HTML"], proof: "Built a full website in a 2026 workshop" },
  { cat: "Tools & OS", items: ["Kali Linux", "Ubuntu", "MS Office Suite"] },
  { cat: "Soft skills", items: ["Communication", "Leadership", "Problem Solving", "Teamwork", "Adaptability"] }
];

const linkedin = "linkedin.com/in/ankit-vaidya-42bbab3b6";
export const CONTACTS = [
  { label: "Email", value: "vaidyaankit635@gmail.com", copy: "vaidyaankit635@gmail.com", href: "mailto:vaidyaankit635@gmail.com" },
  { label: "Phone", value: "+977-9740287670", copy: "+977-9740287670", href: "tel:+9779740287670" },
  { label: "LinkedIn", value: linkedin, copy: `https://${linkedin}`, href: `https://${linkedin}` },
  { label: "Location", value: "Imadol, Lalitpur, Nepal" },
];

export const COMMANDS = {
  whoami: [
    "Ankit Vaidya",
    "Ethical Hacker · Fullstack Developer · AI Enthusiast",
    "Imadol, Lalitpur, Nepal"
  ],
  about: [
    "Cybersecurity enthusiast with a growing foundation in ethical hacking, network security and full-stack web development, plus a keen interest in AI. Quick learner, collaborative."
  ],
  skills: SKILLS.map((g) => `${g.cat}: ${g.items.join(", ")}`),
  ctf: [
    "MIT CTF Winner, 2026",
    "Model Institute of Technology"
  ],
  experience: [
    "Web Development Workshop, 2026",
    "Model Institute of Technology",
    "Built a fully working website from frontend to backend using HTML, CSS and JavaScript."
  ],
  education: [
    "2025 to 2029: Bachelor in Information Technology, Model Institute of Technology, Kathmandu",
    "+2: Science, Global School of Science, Mid-Baneshwor",
    "School: Little Angel's School, Hattiban"
  ],
  languages: ["English (fluent)", "Nepali (fluent)", "Hindi (fluent)"],
  contact: CONTACTS.map((c) => ({ text: `${c.label}: ${c.value}`, href: c.href }))
};

export const HELP = [
  "Available commands:",
  "  whoami      who I am",
  "  about       short profile",
  "  skills      what I work with",
  "  ctf         achievement",
  "  experience  workshop experience",
  "  education   where I study",
  "  languages   languages I speak",
  "  contact     how to reach me",
  "  clear       clear the screen"
];

export const CHIPS = ["whoami", "skills", "ctf", "education", "contact", "help", "clear"];
export const NAV = ["About", "Record", "Skills", "Education", "Contact"];
export const FACTS = [["Studying", "BIT, 2025 to 2029"], ["Won", "Model Institute of Technology CTF, 2026"], ["Looking for", "Cybersecurity or IT role"]];
export const RECORDS = [
  { art: "flag", tag: "Achievement · 2026", title: "MIT CTF Winner", where: "Model Institute of Technology", text: "Won the capture-the-flag competition hosted at my university." },
  { art: "browser", tag: "Experience · 2026", title: "Web Development Workshop", where: "Model Institute of Technology", text: "Built a fully working website from frontend to backend using HTML, CSS and JavaScript." },
];
export const EDUCATION = [
  { when: "2025 to 2029", years: [2025, 2029], title: "Bachelor in Information Technology", place: "Model Institute of Technology, Kathmandu" },
  { when: "+2", title: "Science", place: "Global School of Science, Mid-Baneshwor" },
  { when: "School level", title: "Little Angel's School", place: "Hattiban" },
];
export const LANGUAGES = [
  { name: "English", native: "English", lang: "en" },
  { name: "Nepali", native: "नेपाली", lang: "ne" },
  { name: "Hindi", native: "हिन्दी", lang: "hi" },
];
