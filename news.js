/*
 * SAMPLE CONTENT ONLY.
 * Every headline below is placeholder text written to show the layout.
 * Replace this file with real stories (from your CMS, RSS pipeline or AI summariser).
 *
 * Story fields:
 *   title    – headline (required)
 *   summary  – short standfirst (optional)
 *   tag      – section label
 *   time     – "2h ago" etc.
 *   image    – URL of a real photo (optional; generated artwork is shown if empty)
 *   icon     – emoji drawn on the generated artwork
 *   ai       – true if the summary was AI-drafted (shows an "AI summary" badge)
 *   url      – link to the full article
 */
window.NEWS = {
  ticker: [
    "New open-weight model matches frontier systems on coding benchmarks",
    "Global AI safety summit agrees on shared evaluation standards",
    "Chipmakers report record demand for AI accelerators this quarter",
    "Hospitals expand AI-assisted radiology to rural clinics",
    "Universities launch joint AI literacy course for first-year students",
    "Robotics startup unveils household assistant priced under $2,000"
  ],

  lead: {
    title: "Machines that reason: inside the year's biggest leap in AI",
    summary: "A new generation of models plans, checks its own work and uses tools — here is what changed, and what it means for everyone else.",
    tag: "Top Story", time: "35 min ago", icon: "🧠", ai: true
  },
  leadSide: [
    { title: "Open-weight model matches frontier systems on coding tests", tag: "Models", time: "1h ago", icon: "💻" },
    { title: "Data-centre power demand doubles; utilities scramble to keep up", tag: "Energy", time: "2h ago", icon: "⚡" }
  ],
  topGrid: [
    { title: "AI tutors cut exam failure rates in pilot across 200 schools", tag: "Education", icon: "🎓" },
    { title: "Regulators publish first draft rules for AI in hiring", tag: "Policy", icon: "⚖️" },
    { title: "Startup raises $400M to build chips for on-device AI", tag: "Funding", icon: "🔌" },
    { title: "Weather model forecasts storms days earlier than before", tag: "Climate", icon: "🌦️" },
    { title: "Newsrooms adopt AI fact-checking assistants ahead of elections", tag: "Media", icon: "📰" },
    { title: "Translation app now supports 40 more South Asian languages", tag: "Tools", icon: "🌐" }
  ],

  latest: [
    "Chip export rules tightened for advanced accelerators",
    "Voice assistants get real-time translation in 12 languages",
    "AI-designed antibiotic enters early human trials",
    "Cloud providers cut inference prices by up to 50%",
    "Survey: 6 in 10 office workers use AI tools weekly",
    "Autonomous delivery robots approved for city pavements",
    "Open-source community releases new evaluation suite",
    "AI music licensing deal signed by major labels",
    "Smart-glasses maker adds on-device vision model"
  ],
  popular: [
    "Machines that reason: inside the year's biggest leap",
    "How to spot an AI-generated image in 2026",
    "Which jobs AI is changing fastest — and which it isn't",
    "Ten free AI tools every student should know",
    "Explainer: what is an AI agent, really?",
    "The hidden water cost of training large models",
    "Will AI make the four-day week possible?",
    "Inside the lab teaching robots to fold laundry"
  ],

  models: {
    big: {
      title: "The race to smaller models: why 'tiny' AI is the next big thing",
      summary: "Compact models that run on phones and laptops are closing the gap with giant cloud systems. Developers say lower cost, privacy and offline use are driving demand, while chipmakers are racing to add dedicated AI hardware to everyday devices…",
      icon: "📱", ai: true
    },
    list: [
      { title: "Benchmark shake-up: new test measures long-horizon planning", icon: "📊" },
      { title: "Multimodal model reads charts, handwriting and video in one pass", icon: "👁️" },
      { title: "Context windows hit 10 million tokens — does it matter?", icon: "📚" },
      { title: "Open model licences explained in plain language", icon: "📜" }
    ]
  },

  research: [
    { title: "Researchers teach models to say 'I don't know'", icon: "❓" },
    { title: "Protein-folding AI maps thousands of new enzymes", icon: "🧬" },
    { title: "New method halves the energy needed to train a model", icon: "🔋" },
    { title: "Study finds AI coding help speeds juniors more than seniors", icon: "👩‍💻" },
    { title: "Interpretability team finds 'features' for honesty", icon: "🔍" },
    { title: "Robots learn new tasks from a single video demo", icon: "🎥" }
  ],

  leaderboard: [
    ["Model A", 92.4], ["Model B", 91.1], ["Model C", 89.7],
    ["Model D (open)", 87.9], ["Model E", 85.2], ["Model F (open)", 83.6]
  ],

  business: {
    colA: [
      { title: "AI start-up funding passes last year's total by October", icon: "💰" },
      { title: "Retailers use AI agents to handle half of customer chats", icon: "🛒" }
    ],
    colB: [
      { title: "Banks deploy AI to flag fraud in under a second", icon: "🏦" },
      { title: "Freelancers report mixed earnings as AI tools spread", icon: "🧑‍💼" }
    ],
    bullets: [
      "Cloud giants announce new AI regions in South Asia",
      "Enterprise AI spending forecast to triple by 2028",
      "Garment factories trial AI quality inspection",
      "Insurers price policies with AI risk models",
      "Telecoms bundle AI assistants with mobile plans",
      "AI chip supply shortages expected to ease next year"
    ]
  },

  world: [
    ["Asia", "142 stories today"], ["Europe", "96 stories today"],
    ["N. America", "131 stories today"], ["S. America", "28 stories today"],
    ["Africa", "34 stories today"], ["Oceania", "17 stories today"]
  ],

  policy: [
    { title: "Lawmakers debate labelling rules for AI-generated content", icon: "🏛️" },
    { title: "Copyright cases test whether training counts as fair use", icon: "©️" },
    { title: "Countries sign pact on AI in military systems", icon: "🌍" },
    { title: "Data-protection agency fines app over facial recognition", icon: "🛡️" },
    { title: "New national AI strategy prioritises skills and compute", icon: "📈" },
    { title: "Election commission bans deepfake campaign ads", icon: "🗳️" }
  ],

  roboticsBig: [
    { title: "Humanoid robots move from labs to warehouse floors", icon: "🤖" },
    { title: "Self-driving taxis expand to five more cities", icon: "🚕" }
  ],
  roboticsSmall: [
    { title: "Farm robots pick strawberries without bruising", icon: "🍓" },
    { title: "Surgical robot performs remote operation 800km away", icon: "🩺" },
    { title: "Drone swarms map flood zones in hours", icon: "🚁" },
    { title: "Cheap robot arm kit aims at schools", icon: "🦾" }
  ],

  pulse: [
    ["AI Chips Index", "+2.4%", "up"], ["Cloud AI Index", "+1.1%", "up"],
    ["Robotics Index", "-0.6%", "down"], ["AI Software Index", "+0.9%", "up"],
    ["AI Startups Index", "-1.3%", "down"]
  ],

  tools: [
    { title: "Hands-on: the best AI note-takers for meetings", icon: "📝" },
    { title: "Five AI photo editors compared", icon: "🖼️" },
    { title: "AI coding assistants: which one should you pick?", icon: "⌨️" },
    { title: "Free AI tools for small businesses", icon: "🏪" }
  ],

  mini: {
    startups: { title: "Startups", lead: { title: "Dhaka start-up builds Bangla voice assistant for farmers", icon: "🌾" },
      list: ["Seed round for AI legal-drafting tool", "Health-tech app triages patients by chat", "Student founders launch AI study planner", "Logistics start-up optimises routes with AI"] },
    ethics: { title: "Ethics & Safety", lead: { title: "Who is responsible when an AI agent makes a mistake?", icon: "🧭" },
      list: ["Bias audit finds gaps in loan-approval model", "Workers' unions push for AI transparency", "Child-safety rules for AI chatbots proposed", "Researchers call for red-team sharing"] },
    opinion: { title: "Opinion", lead: { title: "AI won't replace teachers — but it will change what they teach", icon: "✍️" },
      list: ["We need an AI literacy curriculum now", "Open models are good for democracy", "Let's talk honestly about AI and jobs", "The case for slower, safer launches"] }
  },

  videos: [
    { title: "Explained in 3 minutes: how AI agents work", icon: "" },
    { title: "Inside a robot-run warehouse", icon: "" },
    { title: "Interview: building AI for local languages", icon: "" },
    { title: "Can AI spot cancer earlier? Doctors weigh in", icon: "" }
  ]
};
