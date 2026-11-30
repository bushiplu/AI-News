/*
 * SAMPLE CONTENT ONLY — placeholder headlines to show the layout.
 * Replace with real stories (from your CMS, RSS pipeline or AI summariser).
 *
 * Every text is written with L("বাংলা", "English").
 * Bengali is the primary language; if English is missing, Bengali is shown.
 *
 * Story fields:
 *   title    – headline (required)
 *   summary  – short standfirst (optional)
 *   tag      – section label
 *   time     – "২ ঘণ্টা আগে" / "2h ago"
 *   image    – URL of a real photo (optional; generated artwork is shown if empty)
 *   icon     – emoji drawn on the generated artwork
 *   ai       – true if the summary was AI-drafted (shows an "AI summary" badge)
 *   url      – link to the full article
 */
const L = (bn, en) => ({ bn, en });

window.NEWS = {
  ticker: [
    L("নতুন ওপেন-ওয়েট মডেল কোডিং বেঞ্চমার্কে শীর্ষ মডেলগুলোর সমকক্ষ", "New open-weight model matches frontier systems on coding benchmarks"),
    L("বৈশ্বিক এআই নিরাপত্তা সম্মেলনে অভিন্ন মূল্যায়ন মানদণ্ডে ঐকমত্য", "Global AI safety summit agrees on shared evaluation standards"),
    L("এই প্রান্তিকে এআই চিপের চাহিদা রেকর্ড ছুঁয়েছে, জানাল চিপ নির্মাতারা", "Chipmakers report record demand for AI accelerators this quarter"),
    L("গ্রামীণ ক্লিনিকে এআই-সহায়তায় রেডিওলজি সেবা সম্প্রসারণ", "Hospitals expand AI-assisted radiology to rural clinics"),
    L("প্রথম বর্ষের শিক্ষার্থীদের জন্য বিশ্ববিদ্যালয়গুলোর যৌথ এআই সাক্ষরতা কোর্স", "Universities launch joint AI literacy course for first-year students"),
    L("দুই হাজার ডলারের কমে ঘরোয়া সহকারী রোবট আনল এক স্টার্টআপ", "Robotics startup unveils household assistant priced under $2,000")
  ],

  lead: {
    title: L("যুক্তি দিয়ে ভাবে যে যন্ত্র: এ বছর এআই-এর সবচেয়ে বড় অগ্রগতির ভেতরের গল্প", "Machines that reason: inside the year's biggest leap in AI"),
    summary: L("নতুন প্রজন্মের মডেল পরিকল্পনা করে, নিজের কাজ যাচাই করে এবং বিভিন্ন টুল ব্যবহার করে — কী বদলেছে আর সবার জন্য এর অর্থ কী।", "A new generation of models plans, checks its own work and uses tools — here is what changed, and what it means for everyone else."),
    tag: L("প্রধান খবর", "Top Story"), time: L("৩৫ মিনিট আগে", "35 min ago"), icon: "🧠", ai: true
  },
  leadSide: [
    { title: L("কোডিং পরীক্ষায় শীর্ষ মডেলগুলোর সমান ওপেন-ওয়েট মডেল", "Open-weight model matches frontier systems on coding tests"), tag: L("মডেল", "Models"), time: L("১ ঘণ্টা আগে", "1h ago"), icon: "💻" },
    { title: L("ডেটা সেন্টারের বিদ্যুৎ চাহিদা দ্বিগুণ, হিমশিম খাচ্ছে বিদ্যুৎ কোম্পানিগুলো", "Data-centre power demand doubles; utilities scramble to keep up"), tag: L("জ্বালানি", "Energy"), time: L("২ ঘণ্টা আগে", "2h ago"), icon: "⚡" }
  ],
  topGrid: [
    { title: L("২০০ স্কুলে পরীক্ষামূলক প্রকল্পে এআই টিউটরে কমল ফেলের হার", "AI tutors cut exam failure rates in pilot across 200 schools"), icon: "🎓" },
    { title: L("নিয়োগে এআই ব্যবহারের প্রথম খসড়া নীতিমালা প্রকাশ", "Regulators publish first draft rules for AI in hiring"), icon: "⚖️" },
    { title: L("ডিভাইসে চলা এআই-এর চিপ বানাতে ৪০ কোটি ডলার তুলল স্টার্টআপ", "Startup raises $400M to build chips for on-device AI"), icon: "🔌" },
    { title: L("আগের চেয়ে কয়েক দিন আগেই ঝড়ের পূর্বাভাস দিচ্ছে আবহাওয়া মডেল", "Weather model forecasts storms days earlier than before"), icon: "🌦️" },
    { title: L("নির্বাচনের আগে এআই তথ্য-যাচাই সহকারী নিচ্ছে সংবাদমাধ্যমগুলো", "Newsrooms adopt AI fact-checking assistants ahead of elections"), icon: "📰" },
    { title: L("দক্ষিণ এশিয়ার আরও ৪০টি ভাষা যুক্ত হলো অনুবাদ অ্যাপে", "Translation app now supports 40 more South Asian languages"), icon: "🌐" }
  ],

  latest: [
    L("উন্নত এআই চিপ রপ্তানিতে কড়াকড়ি আরোপ", "Chip export rules tightened for advanced accelerators"),
    L("১২ ভাষায় তাৎক্ষণিক অনুবাদ পেল ভয়েস অ্যাসিস্ট্যান্ট", "Voice assistants get real-time translation in 12 languages"),
    L("এআই-নকশা করা অ্যান্টিবায়োটিকের প্রাথমিক মানব পরীক্ষা শুরু", "AI-designed antibiotic enters early human trials"),
    L("ইনফারেন্সের দাম সর্বোচ্চ ৫০% কমাল ক্লাউড কোম্পানিগুলো", "Cloud providers cut inference prices by up to 50%"),
    L("জরিপ: অফিসকর্মীদের ১০ জনে ৬ জন প্রতি সপ্তাহে এআই ব্যবহার করেন", "Survey: 6 in 10 office workers use AI tools weekly"),
    L("শহরের ফুটপাতে স্বয়ংক্রিয় ডেলিভারি রোবটের অনুমোদন", "Autonomous delivery robots approved for city pavements"),
    L("নতুন মূল্যায়ন স্যুট প্রকাশ করল ওপেন-সোর্স কমিউনিটি", "Open-source community releases new evaluation suite"),
    L("শীর্ষ রেকর্ড লেবেলগুলোর সঙ্গে এআই সংগীত লাইসেন্স চুক্তি", "AI music licensing deal signed by major labels"),
    L("স্মার্ট চশমায় যুক্ত হলো ডিভাইসেই চলা ভিশন মডেল", "Smart-glasses maker adds on-device vision model")
  ],
  popular: [
    L("যুক্তি দিয়ে ভাবে যে যন্ত্র: এ বছরের সবচেয়ে বড় অগ্রগতি", "Machines that reason: inside the year's biggest leap"),
    L("২০২৬ সালে এআই-তৈরি ছবি চিনবেন যেভাবে", "How to spot an AI-generated image in 2026"),
    L("কোন পেশা এআই সবচেয়ে দ্রুত বদলাচ্ছে — আর কোনটি নয়", "Which jobs AI is changing fastest — and which it isn't"),
    L("প্রত্যেক শিক্ষার্থীর জানা উচিত এমন ১০টি ফ্রি এআই টুল", "Ten free AI tools every student should know"),
    L("ব্যাখ্যা: এআই এজেন্ট আসলে কী?", "Explainer: what is an AI agent, really?"),
    L("বড় মডেল প্রশিক্ষণের লুকানো পানি-খরচ", "The hidden water cost of training large models"),
    L("এআই কি চার দিনের কর্মসপ্তাহ সম্ভব করবে?", "Will AI make the four-day week possible?"),
    L("যে ল্যাবে রোবটকে কাপড় ভাঁজ করা শেখানো হচ্ছে", "Inside the lab teaching robots to fold laundry")
  ],

  models: {
    big: {
      title: L("ছোট মডেলের দৌড়: কেন 'ক্ষুদ্র' এআই-ই পরের বড় ঘটনা", "The race to smaller models: why 'tiny' AI is the next big thing"),
      summary: L("ফোন ও ল্যাপটপে চলা ছোট মডেলগুলো বড় ক্লাউড সিস্টেমের সঙ্গে ব্যবধান কমিয়ে আনছে। ডেভেলপাররা বলছেন, কম খরচ, গোপনীয়তা ও অফলাইনে ব্যবহারের সুবিধাই চাহিদা বাড়াচ্ছে, আর চিপ নির্মাতারা দৈনন্দিন ডিভাইসে আলাদা এআই হার্ডওয়্যার যোগ করতে প্রতিযোগিতায় নেমেছে…",
                 "Compact models that run on phones and laptops are closing the gap with giant cloud systems. Developers say lower cost, privacy and offline use are driving demand, while chipmakers are racing to add dedicated AI hardware to everyday devices…"),
      icon: "📱", ai: true
    },
    list: [
      { title: L("বেঞ্চমার্কে পরিবর্তন: দীর্ঘমেয়াদি পরিকল্পনা মাপবে নতুন পরীক্ষা", "Benchmark shake-up: new test measures long-horizon planning"), icon: "📊" },
      { title: L("এক ধাপেই চার্ট, হাতের লেখা ও ভিডিও পড়ে মাল্টিমোডাল মডেল", "Multimodal model reads charts, handwriting and video in one pass"), icon: "👁️" },
      { title: L("কনটেক্সট উইন্ডো ছুঁল ১ কোটি টোকেন — এতে কি আসলে কিছু যায় আসে?", "Context windows hit 10 million tokens — does it matter?"), icon: "📚" },
      { title: L("সহজ ভাষায় ওপেন মডেলের লাইসেন্স", "Open model licences explained in plain language"), icon: "📜" }
    ]
  },

  research: [
    { title: L("'আমি জানি না' বলতে শিখছে এআই মডেল", "Researchers teach models to say 'I don't know'"), icon: "❓" },
    { title: L("হাজারো নতুন এনজাইমের মানচিত্র তৈরি করল প্রোটিন-ফোল্ডিং এআই", "Protein-folding AI maps thousands of new enzymes"), icon: "🧬" },
    { title: L("মডেল প্রশিক্ষণের বিদ্যুৎ খরচ অর্ধেকে নামাল নতুন পদ্ধতি", "New method halves the energy needed to train a model"), icon: "🔋" },
    { title: L("গবেষণা: এআই কোডিং সহায়তায় অভিজ্ঞদের চেয়ে নবীনদের গতি বাড়ে বেশি", "Study finds AI coding help speeds juniors more than seniors"), icon: "👩‍💻" },
    { title: L("সততার 'ফিচার' খুঁজে পেল ইন্টারপ্রেটেবিলিটি দল", "Interpretability team finds 'features' for honesty"), icon: "🔍" },
    { title: L("একটি ভিডিও দেখেই নতুন কাজ শিখছে রোবট", "Robots learn new tasks from a single video demo"), icon: "🎥" }
  ],

  leaderboard: [
    [L("মডেল এ", "Model A"), 92.4], [L("মডেল বি", "Model B"), 91.1], [L("মডেল সি", "Model C"), 89.7],
    [L("মডেল ডি (ওপেন)", "Model D (open)"), 87.9], [L("মডেল ই", "Model E"), 85.2], [L("মডেল এফ (ওপেন)", "Model F (open)"), 83.6]
  ],

  business: {
    colA: [
      { title: L("অক্টোবরেই গত বছরের মোট বিনিয়োগ ছাড়াল এআই স্টার্টআপ খাত", "AI start-up funding passes last year's total by October"), icon: "💰" },
      { title: L("গ্রাহকদের অর্ধেক চ্যাট সামলাচ্ছে খুচরা বিক্রেতাদের এআই এজেন্ট", "Retailers use AI agents to handle half of customer chats"), icon: "🛒" }
    ],
    colB: [
      { title: L("এক সেকেন্ডেরও কম সময়ে জালিয়াতি ধরছে ব্যাংকের এআই", "Banks deploy AI to flag fraud in under a second"), icon: "🏦" },
      { title: L("এআই টুল ছড়িয়ে পড়ায় ফ্রিল্যান্সারদের আয়ে মিশ্র প্রভাব", "Freelancers report mixed earnings as AI tools spread"), icon: "🧑‍💼" }
    ],
    bullets: [
      L("দক্ষিণ এশিয়ায় নতুন এআই রিজিয়ন ঘোষণা করল ক্লাউড জায়ান্টরা", "Cloud giants announce new AI regions in South Asia"),
      L("২০২৮ সালের মধ্যে প্রতিষ্ঠানগুলোর এআই ব্যয় তিন গুণ হওয়ার পূর্বাভাস", "Enterprise AI spending forecast to triple by 2028"),
      L("পোশাক কারখানায় এআই দিয়ে মান যাচাইয়ের পরীক্ষা", "Garment factories trial AI quality inspection"),
      L("এআই ঝুঁকি মডেলে বিমার প্রিমিয়াম নির্ধারণ", "Insurers price policies with AI risk models"),
      L("মোবাইল প্যাকেজের সঙ্গে এআই সহকারী দিচ্ছে টেলিকম কোম্পানিগুলো", "Telecoms bundle AI assistants with mobile plans"),
      L("আগামী বছর এআই চিপের সংকট কমার আশা", "AI chip supply shortages expected to ease next year")
    ]
  },

  // [region, number of stories today]
  world: [
    [L("এশিয়া", "Asia"), 142], [L("ইউরোপ", "Europe"), 96],
    [L("উত্তর আমেরিকা", "N. America"), 131], [L("দক্ষিণ আমেরিকা", "S. America"), 28],
    [L("আফ্রিকা", "Africa"), 34], [L("ওশেনিয়া", "Oceania"), 17]
  ],

  policy: [
    { title: L("এআই-তৈরি কনটেন্টে লেবেল দেওয়ার নিয়ম নিয়ে আইনপ্রণেতাদের বিতর্ক", "Lawmakers debate labelling rules for AI-generated content"), icon: "🏛️" },
    { title: L("প্রশিক্ষণে ব্যবহার 'ন্যায্য ব্যবহার' কি না, পরীক্ষা হচ্ছে কপিরাইট মামলায়", "Copyright cases test whether training counts as fair use"), icon: "©️" },
    { title: L("সামরিক ব্যবস্থায় এআই নিয়ে চুক্তিতে সই করল বিভিন্ন দেশ", "Countries sign pact on AI in military systems"), icon: "🌍" },
    { title: L("ফেসিয়াল রিকগনিশনের জন্য অ্যাপকে জরিমানা করল তথ্য সুরক্ষা সংস্থা", "Data-protection agency fines app over facial recognition"), icon: "🛡️" },
    { title: L("দক্ষতা ও কম্পিউটিংকে অগ্রাধিকার দিয়ে নতুন জাতীয় এআই কৌশল", "New national AI strategy prioritises skills and compute"), icon: "📈" },
    { title: L("নির্বাচনী প্রচারে ডিপফেক বিজ্ঞাপন নিষিদ্ধ করল নির্বাচন কমিশন", "Election commission bans deepfake campaign ads"), icon: "🗳️" }
  ],

  roboticsBig: [
    { title: L("ল্যাব থেকে গুদামে নামছে মানবাকৃতির রোবট", "Humanoid robots move from labs to warehouse floors"), icon: "🤖" },
    { title: L("আরও পাঁচ শহরে চালকবিহীন ট্যাক্সি", "Self-driving taxis expand to five more cities"), icon: "🚕" }
  ],
  roboticsSmall: [
    { title: L("না থেঁতলে স্ট্রবেরি তুলছে খামারের রোবট", "Farm robots pick strawberries without bruising"), icon: "🍓" },
    { title: L("৮০০ কিলোমিটার দূর থেকে অস্ত্রোপচার করল সার্জিক্যাল রোবট", "Surgical robot performs remote operation 800km away"), icon: "🩺" },
    { title: L("কয়েক ঘণ্টায় বন্যাকবলিত এলাকার মানচিত্র বানাচ্ছে ড্রোনের ঝাঁক", "Drone swarms map flood zones in hours"), icon: "🚁" },
    { title: L("স্কুলের জন্য সাশ্রয়ী রোবট হাতের কিট", "Cheap robot arm kit aims at schools"), icon: "🦾" }
  ],

  // [index name, % change]
  pulse: [
    [L("এআই চিপ সূচক", "AI Chips Index"), 2.4], [L("ক্লাউড এআই সূচক", "Cloud AI Index"), 1.1],
    [L("রোবোটিক্স সূচক", "Robotics Index"), -0.6], [L("এআই সফটওয়্যার সূচক", "AI Software Index"), 0.9],
    [L("এআই স্টার্টআপ সূচক", "AI Startups Index"), -1.3]
  ],

  tools: [
    { title: L("হাতে-কলমে: মিটিংয়ের জন্য সেরা এআই নোট-টেকার", "Hands-on: the best AI note-takers for meetings"), icon: "📝" },
    { title: L("পাঁচটি এআই ছবি সম্পাদনা টুলের তুলনা", "Five AI photo editors compared"), icon: "🖼️" },
    { title: L("এআই কোডিং সহকারী: কোনটি বেছে নেবেন?", "AI coding assistants: which one should you pick?"), icon: "⌨️" },
    { title: L("ছোট ব্যবসার জন্য ফ্রি এআই টুল", "Free AI tools for small businesses"), icon: "🏪" }
  ],

  mini: {
    startups: {
      title: L("স্টার্টআপ", "Startups"),
      lead: { title: L("কৃষকদের জন্য বাংলা ভয়েস অ্যাসিস্ট্যান্ট বানাচ্ছে ঢাকার স্টার্টআপ", "Dhaka start-up builds Bangla voice assistant for farmers"), icon: "🌾" },
      list: [
        L("এআই আইনি খসড়া টুলের সিড বিনিয়োগ", "Seed round for AI legal-drafting tool"),
        L("চ্যাটের মাধ্যমে রোগীর অবস্থা যাচাই করছে হেলথ-টেক অ্যাপ", "Health-tech app triages patients by chat"),
        L("এআই স্টাডি প্ল্যানার আনলেন শিক্ষার্থী উদ্যোক্তারা", "Student founders launch AI study planner"),
        L("এআই দিয়ে রুট সাজাচ্ছে লজিস্টিকস স্টার্টআপ", "Logistics start-up optimises routes with AI")
      ]
    },
    ethics: {
      title: L("নৈতিকতা ও নিরাপত্তা", "Ethics & Safety"),
      lead: { title: L("এআই এজেন্ট ভুল করলে দায় কার?", "Who is responsible when an AI agent makes a mistake?"), icon: "🧭" },
      list: [
        L("ঋণ অনুমোদন মডেলে পক্ষপাতের ফাঁক পেল নিরীক্ষা", "Bias audit finds gaps in loan-approval model"),
        L("এআই স্বচ্ছতার দাবি শ্রমিক ইউনিয়নের", "Workers' unions push for AI transparency"),
        L("এআই চ্যাটবটে শিশু সুরক্ষার নিয়ম প্রস্তাব", "Child-safety rules for AI chatbots proposed"),
        L("রেড-টিম ফলাফল ভাগাভাগির আহ্বান গবেষকদের", "Researchers call for red-team sharing")
      ]
    },
    opinion: {
      title: L("মতামত", "Opinion"),
      lead: { title: L("এআই শিক্ষকের জায়গা নেবে না — তবে কী পড়ানো হবে তা বদলে দেবে", "AI won't replace teachers — but it will change what they teach"), icon: "✍️" },
      list: [
        L("এখনই দরকার এআই সাক্ষরতার পাঠ্যক্রম", "We need an AI literacy curriculum now"),
        L("ওপেন মডেল গণতন্ত্রের জন্য ভালো", "Open models are good for democracy"),
        L("এআই ও চাকরি নিয়ে খোলামেলা কথা বলা দরকার", "Let's talk honestly about AI and jobs"),
        L("ধীরে ও নিরাপদে বাজারে আনার পক্ষে যুক্তি", "The case for slower, safer launches")
      ]
    }
  },

  videos: [
    { title: L("৩ মিনিটে ব্যাখ্যা: এআই এজেন্ট যেভাবে কাজ করে", "Explained in 3 minutes: how AI agents work") },
    { title: L("রোবটচালিত গুদামের ভেতরে", "Inside a robot-run warehouse") },
    { title: L("সাক্ষাৎকার: স্থানীয় ভাষার জন্য এআই তৈরি", "Interview: building AI for local languages") },
    { title: L("এআই কি আগেভাগে ক্যানসার শনাক্ত করতে পারে? চিকিৎসকদের মত", "Can AI spot cancer earlier? Doctors weigh in") }
  ]
};
