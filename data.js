/* ============================================================
   EDIT ME: all the site's content lives in this one file.
   - Images: drop files in /assets and set e.g. image: "assets/shot.png".
     While `image` is empty, a drawn placeholder is shown.
   - Tool icons: `icon` is a slug from https://simpleicons.org.
     Leave it empty to show a text tile using `short`.
   ============================================================ */
const SITE = {
  name: "Jana R",
  roles: ["UI/UX Designer", "Product Designer", "Business Analyst"], // the first one is used in the page title

  // First screen
  intro: "I find out what a business needs, then design the web and mobile products that do the job. Right now I design software for clinics, HR teams and transport companies.",
  facts: [
    ["Experience", "1.6 years"],
    ["Products", "6 designed"],
    ["Now at", "Muoooum Software"],
  ],

  email: "jana041003@gmail.com",
  // Shown under the email in Contact, and in the footer. `icon`: LinkedIn | Behance | GitHub
  links: [
    { icon: "LinkedIn", label: "linkedin.com/in/jana07", url: "https://www.linkedin.com/in/jana07" },
    { icon: "Behance", label: "behance.net/janar12", url: "https://www.behance.net/janar12" },
  ],

  // `mock` picks the sample drawing: clinic | tokens | homes | travel | shop | ride
  // Set `image` to a real screenshot and the drawing and its "Sample image" tag go away.
  // View opens the details below. Two or more `parts` become tabs.
  // Add `link: { label: "...", url: "https://..." }` to show a button to an outside page.
  projects: [
    {
      name: "Viyu", caption: "Business platform for clinics, HR and transport", image: "assets/viyu.png", mock: "clinic",
      about: "Viyu is a B2B platform for running a business. It covers three domains, clinic, HRMS and transport, and each one has its own set of modules. I designed it from requirements gathering to the final UI.",
      facts: [["Company", "Muoooum Software"], ["My part", "Requirements, UX, UI, design system"], ["Type", "B2B web platform"]],
      partsTitle: "Three domains",
      parts: [
        { name: "Clinic", text: "For clinics with one or many branches, from the front desk to the doctor's room.", items: [
          ["Patients", "Register, book, check in and follow the token queue"],
          ["Consultation portal", "Where doctors see their patients"],
          ["Labs", "Lab work inside the clinic"],
          ["Clinic store", "The clinic's own store"],
          ["Inventory", "Stock across the clinic"],
          ["Services", "What each clinic offers"],
          ["Employees", "Everyone who works there"],
          ["Clinics", "All branches in one view"],
        ]},
        { name: "HRMS", text: "For HR teams, with a separate portal for employees.", items: [
          ["Employees", "Staff records in one place"],
          ["Attendance", "Who is in, day by day"],
          ["Leave", "Leave management for the team"],
          ["Payroll", "Salary management"],
          ["Employee portal", "What each employee sees"],
        ]},
        { name: "Transport", text: "For transport companies, from the client to the finished trip.", items: [
          ["Clients", "Who the trips are for"],
          ["Vendors", "Outside partners"],
          ["Vehicles", "The full fleet"],
          ["Drivers", "Driver records"],
          ["Trips", "Every trip, managed in one place"],
        ]},
      ],
    },
    {
      name: "INI", caption: "Clinic booking app with live token tracking", image: "assets/ini.png", mock: "tokens",
      about: "INI is a healthcare app for booking clinic appointments. It connects to the clinic domain in Viyu, so patients can see how many tokens are ahead of them and leave home at the right time.",
      facts: [["Company", "Muoooum Software"], ["My part", "UX and UI design"], ["Type", "Mobile app"]],
      partsTitle: "What it does",
      parts: [{ items: [
        ["Booking", "Find a doctor nearby and book a visit"],
        ["Live tokens", "See who is in now and how many are before you"],
        ["When to leave", "A prompt based on how the queue is moving"],
        ["Family visits", "Visits for everyone at home, in one list"],
        ["Change a visit", "Call the clinic, get directions or move the booking"],
        ["Linked to Viyu", "Works with the clinic's own system"],
      ]}],
    },
    {
      name: "Nexlif", caption: "Real estate website, dashboard and app", image: "", mock: "homes",
      about: "Nexlif is a real estate product on three platforms. I led the product design from start to finish, using one shared component library so all three stay consistent.",
      facts: [["Company", "Emayam Technology"], ["My part", "Led product design"], ["Type", "Web, dashboard and mobile"]],
      partsTitle: "Three platforms",
      parts: [{ items: [
        ["Website", "Responsive, for phone and desktop"],
        ["Dashboard", "Interactive, for managing the work"],
        ["Mobile app", "The same product on a phone"],
        ["Component library", "Shared by all three, which sped up delivery"],
      ]}],
    },
    {
      name: "Vista Tours and Travels", caption: "Travel website, designed and developed", image: "assets/vista.jpg", mock: "travel",
      about: "A responsive website for a travel company. I did the whole project, from the first requirements to the live site.",
      facts: [["Client", "Vista Tours and Travels"], ["My part", "Design and development"], ["Type", "Responsive website"]],
      partsTitle: "What I did",
      parts: [{ items: [
        ["Requirements", "Agreed with the client what the site has to do"],
        ["Design", "Designed every page in Figma"],
        ["Development", "Built the front end myself"],
        ["Deployment", "Put the site online"],
      ]}],
    },
    {
      name: "Neem", caption: "Online store and seller dashboard", image: "assets/neem.png", mock: "shop",
      about: "Neem is an online store with two sides: a storefront for shoppers and an admin dashboard for the seller.",
      facts: [["My part", "UX and UI design"], ["Tools", "Figma, FigJam, AI tools"], ["Type", "E-commerce website"]],
      partsTitle: "Two sides",
      parts: [
        { name: "Storefront", text: "What shoppers use.", items: [
          ["Browse", "Look through the products"],
          ["Product detail", "Everything about one product"],
          ["Cart", "Review before buying"],
          ["Checkout", "Finish the order"],
        ]},
        { name: "Seller dashboard", text: "What the store owner uses.", items: [
          ["Overview", "Revenue, orders and returns at a glance"],
          ["Products", "Products, categories and variants"],
          ["Orders", "The full order list"],
          ["Customers", "Everyone who has bought"],
        ]},
      ],
    },
    {
      name: "Bikeage", caption: "Trip planning app for groups", image: "assets/bikeage.png", mock: "ride",
      about: "Bikeage helps a group plan and ride a trip together. I took it from research to a clickable prototype.",
      facts: [["My part", "Research, UX and UI design"], ["Tools", "Figma"], ["Type", "Mobile app"]],
      partsTitle: "What it does",
      parts: [{ items: [
        ["Trip planning", "Plan and organise the trip as a group"],
        ["Live location", "See where everyone is on the map"],
        ["Group chat", "Talk without leaving the app"],
        ["Shared expenses", "Keep track of who paid for what"],
      ]}],
      link: { label: "See it on Behance", url: "https://www.behance.net/gallery/215973775/Bikeage-Application-Design" },
    },
  ],

  processIntro: "Five stages, in the same order every time. Each one makes the next one easier.",
  // `screen` picks the laptop drawing: empathize | define | ideate | design | build. Set `image` to replace it.
  process: [
    { title: "Empathize", summary: "Start with the people.", text: "I talk to users and stakeholders, then build personas and journey maps that show how people work today.", image: "", screen: "empathize" },
    { title: "Define", summary: "Get the problem right.", text: "This is my business analyst side. I turn what I heard into clear requirements and one problem everyone agrees on.", image: "", screen: "define" },
    { title: "Ideate", summary: "Many ideas, then one.", text: "I sketch different ways to solve it, map the user flows and compare them before choosing a direction.", image: "", screen: "ideate" },
    { title: "Design", summary: "Design that feels obvious.", text: "Wireframes come first, then a clickable Figma prototype. Shared components keep every screen consistent.", image: "", screen: "design" },
    { title: "Build", summary: "Built to ship, built to last.", text: "Developers get a design system with tokens and variants, so handoff stays clear. I can also build the front end myself.", image: "", screen: "build" },
  ],

  about: {
    title: "My tech journey",
    subtitle: "How it all started.",
    badge: "Based in Chennai, India",
    // The photo and badge are shown on the first screen
    photo: "assets/jana-portrait.webp", // a cut-out PNG on a transparent background looks best on the orange
    // Oldest first. The orange line runs through these. Names in `work` that match a project open its details.
    stops: [
      { year: "2020", when: "2020 to 2024", title: "Learned how software and business work", where: "B.Tech, Computer Science and Business Systems, Knowledge Institute of Technology, Salem", text: "Half code, half business. It is why I look at both sides of a product.", work: [] },
      { year: "2024", when: "2024", title: "Turned to design", where: "Advanced Design and Technology, Buff Creative College", text: "A certification that took me from writing code to designing what people see and use.", work: [] },
      { year: "2025", when: "June to October 2025", title: "First design job", where: "Junior UX/UI Designer, Emayam Technology, Chennai", text: "I led the product design of Nexlif across website, dashboard and mobile app, and designed two more products.", work: ["Nexlif", "Focult", "PairBirds"] },
      { year: "Now", when: "Since October 2025", title: "Designing for clinics, HR and transport", where: "Junior UX/UI Designer, Muoooum Software, Chennai", text: "I design three products and look after the Figma design system they share. I also work as a business analyst.", work: ["Viyu", "INI", "Niral"] },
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
