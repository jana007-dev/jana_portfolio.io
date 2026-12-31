/* ============================================================
   EDIT ME: all the site's content lives in this one file.
   - Images: drop files in /assets and set e.g. image: "assets/shot.png".
     While `image` is empty, a drawn placeholder is shown.
   - Tool icons: `icon` is a slug from https://simpleicons.org.
     Leave it empty to show a text tile using `short`.
   ============================================================ */
const SITE = {
  name: "Jana R",
  role: "UI/UX Designer",
  secondRole: "Product Designer",
  email: "jana041003@gmail.com",
  // Shown under the email in Contact, and in the footer. `icon`: LinkedIn | Behance | GitHub
  links: [
    { icon: "LinkedIn", label: "linkedin.com/in/jana07", url: "https://www.linkedin.com/in/jana07" },
    { icon: "Behance", label: "behance.net/janar12", url: "https://www.behance.net/janar12" },
  ],

  // `mock` picks the sample drawing: clinic | tokens | homes | travel | shop | ride
  // Set `image` to a real screenshot and the drawing and its "Sample image" tag go away.
  projects: [
    { name: "Viyu", caption: "B2B platform for clinics, HR and transport", url: "https://www.behance.net/janar12", image: "assets/viyu.png", mock: "clinic" },
    { name: "INI", caption: "Clinic booking app with live token tracking", url: "https://www.behance.net/janar12", image: "assets/ini.png", mock: "tokens" },
    { name: "Nexlif", caption: "Real estate website, dashboard and app", url: "https://www.behance.net/janar12", image: "", mock: "homes" },
    { name: "Vista Tours and Travels", caption: "Travel website, designed and developed", url: "https://www.behance.net/janar12", image: "assets/vista.jpg", mock: "travel" },
    { name: "Neem", caption: "Online store and seller dashboard", url: "https://www.behance.net/janar12", image: "assets/neem.png", mock: "shop" },
    { name: "Bikeage", caption: "Trip planning app for groups", url: "https://www.behance.net/gallery/215973775/Bikeage-Application-Design", image: "assets/bikeage.png", mock: "ride" },
  ],

  processIntro: "Four steps, in the same order every time. Each one makes the next one easier.",
  process: [
    { title: "Define", summary: "First, we get the problem right.", text: "I gather requirements with stakeholders and agree on who the product is for and what is getting in their way.", image: "" },
    { title: "Research", summary: "Facts, not guesses.", text: "User research, personas and journey maps show how people work today. AI tools help me sort through the findings faster.", image: "" },
    { title: "Design", summary: "Design that feels obvious.", text: "User flows and wireframes come first, then a clickable Figma prototype. Shared components keep every screen consistent.", image: "" },
    { title: "Build", summary: "Built to ship, built to last.", text: "Developers get a design system with tokens and variants, so handoff stays clear. I can also build the front end myself.", image: "" },
  ],

  about: {
    title: "My tech journey",
    subtitle: "How it all started.",
    badge: "Based in Chennai, India",
    photo: "assets/jana-portrait.webp", // a cut-out PNG on a transparent background looks best on the orange
    paragraphs: [
      "I studied Computer Science and Business Systems at Knowledge Institute of Technology in Salem, then completed a certification in Advanced Design and Technology at Buff Creative College in 2024.",
      "At Emayam Technology I led the product design of Nexlif, a real estate product across website, dashboard and mobile app. I also designed Focult, an employee monitoring system, and PairBirds, a dating service.",
      "Now I'm at Muoooum Software, designing Viyu, INI and Niral, and looking after the Figma design system they share. I can also turn my designs into working front ends, as I did for Vista Tours and Travels.",
    ],
    logos: ["Figma", "FigJam", "Photoshop", "Illustrator", "Claude", "Gemini"], // names from `tools` below
    cvUrl: "assets/Jana_R_Resume.pdf",
  },

  toolsIntro: "What I reach for, from first idea to final handoff.",
  featuredTool: "Figma",
  tools: [
    { category: "AI", items: [
      { name: "ChatGPT", icon: "", short: "GPT" },
      { name: "Claude", icon: "claude" },
      { name: "Gemini", icon: "googlegemini" },
      { name: "Figma AI", icon: "", short: "F.ai" },
      { name: "Google Stitch", icon: "", short: "St" },
      { name: "Banani", icon: "", short: "Bn" },
    ]},
    { category: "Design", items: [
      { name: "Figma", icon: "figma" },
      { name: "Adobe XD", icon: "", short: "Xd" },
      { name: "Photoshop", icon: "", short: "Ps" },
      { name: "Illustrator", icon: "", short: "Ai" },
    ]},
    { category: "Plan", items: [
      { name: "FigJam", icon: "", short: "FJ" },
      { name: "Balsamiq", icon: "", short: "Bq" },
    ]},
  ],

  contact: {
    line1: "Bring the problem.",
    line2: "I'll bring the product.",
    text: "Tell me what is not working. A few sentences is enough to get started.",
    chat: [
      { from: "them", text: "Hi! We have an idea, but no product yet." },
      { from: "me", text: "Good place to start. Who is it for?" },
      { from: "them", text: "Small shops that still track orders on paper." },
      { from: "me", text: "Got it. Let's define the problem first, then build." },
    ],
    button: "Start the conversation",
  },

  footer: {
    line1: "Designed and built by me,",
    line2: "from first sketch to live product.",
  },
};
