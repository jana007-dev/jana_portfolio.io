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
  intro: "I turn business problems into simple web and mobile products. Right now, that means clinics, HR and transport.",
  facts: [
    ["Experience", "1.7 years"],
    ["Products", "5 designed"],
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
      about: "One platform to run a clinic, an HR team or a transport company. I designed it from requirements to final UI.",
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
      about: "Book a clinic visit, see how many tokens are ahead, and leave home at the right time.",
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
      about: "A real estate product on web, dashboard and mobile. One shared component library keeps all three consistent.",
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
      about: "A website for a travel company. I did it all, from requirements to live site.",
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
      about: "An online store for shoppers, with a dashboard for the seller.",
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
      about: "Plan and ride a trip as a group. I took it from research to a clickable prototype.",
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

  processIntro: "Five steps, in the same order every time.",
  // `screen` picks the laptop drawing: empathize | define | ideate | design | build. Set `image` to replace it.
  process: [
    { title: "Empathize", summary: "Start with the people.", text: "I talk to users and see how they work today.", image: "", screen: "empathize" },
    { title: "Define", summary: "Get the problem right.", text: "My business analyst side: clear requirements, one clear problem.", image: "", screen: "define" },
    { title: "Ideate", summary: "Many ideas, then one.", text: "I sketch, map the flow, compare and choose.", image: "", screen: "ideate" },
    { title: "Design", summary: "Design that feels obvious.", text: "Wireframes first, then a clickable Figma prototype.", image: "", screen: "design" },
    { title: "Build", summary: "Built to ship, built to last.", text: "A clear design system for developers. I can build the front end too.", image: "", screen: "build" },
  ],

  about: {
    title: "My tech journey",
    subtitle: "From code to design.",
    badge: "Based in Chennai, India",
    // The photo and badge are shown on the first screen
    photo: "assets/jana-portrait.webp", // a cut-out PNG on a transparent background looks best on the orange
    // Oldest first. The orange line runs through these. `scene` picks the small animation in mocks.js.
    // Names in `work` that match a project open its details.
    stops: [
      { year: "2020", title: "Learned code and business", where: "B.Tech, Knowledge Institute of Technology", scene: "study", work: [] },
      { year: "2024", title: "Moved to design", where: "Design course, Buff Creative College", scene: "switch", work: [] },
      { year: "2025", title: "Got my first design job", where: "Emayam Technology", scene: "first", work: ["Nexlif", "Focult", "PairBirds"] },
      { year: "Now", title: "Designing and analysing", where: "Designer and business analyst, Muoooum Software", scene: "now", work: ["Viyu", "INI"] },
    ],
    logos: ["Figma", "FigJam", "Photoshop", "Illustrator", "Claude", "Gemini"], // names from `tools` below
    cvUrl: "assets/Jana_R_Resume.pdf",
  },

  toolsIntro: "From first idea to final handoff.",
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
    text: "Tell me what is not working. A few lines is enough.",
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
