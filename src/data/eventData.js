/**
 * Structured event data for DevFest 2026: Nova Scotia Edition,
 * sourced from the official GDG Halifax event page.
 */

export const EVENT_DETAILS = {
  title: 'DevFest 2026: Nova Scotia Edition',
  organizer: 'GDG Halifax',
  chapterUrl: 'https://gdg.community.dev/gdg-halifax/',
  rsvpUrl:
    'https://gdg.community.dev/events/details/google-gdg-halifax-presents-devfest-2026-nova-scotia-edition/',
  date: 'Saturday, Dec 5, 2026',
  fullDate: 'Saturday, December 5, 2026',
  time: '10:00 AM – 4:00 PM AST',
  format: 'Event Recap · Thank You for Joining Us!',
  locationLabel: 'Volta, 1800 Argyle St, Halifax',
  appleMapsUrl: 'https://maps.apple/p/6uG9ZR9Q7Y.8AQ',
  googleMapsUrl: 'https://maps.app.goo.gl/ZworZ4NuEP5fghMo6',
  aboutParagraphs: [
    'Thank you for making DevFest 2026: Nova Scotia Edition a tremendous success! GDG Halifax brought together developers, students, and builders from across the province at Volta for an inspiring full day of tech discovery in Google’s AI and Cloud stack.',
    'Through technical deep dives and live demonstrations, attendees explored how to scale enterprise agentic workflows with Google’s Agent Development Kit (ADK) and Model Context Protocol (MCP), and how to build real-time multimodal voice and text assistants with Gemini 2.0 and the Multimodal Live API on Vertex AI.',
    'A huge thank you to our speakers, organizers, community partners, and everyone who joined us to connect, learn, and help shape the future of tech in Halifax. Stay connected with GDG Halifax for upcoming events!',
  ],
  tags: ['AI', 'AI Studio', 'DevFest', 'Google Cloud', 'Workshop / Hands-On'],
};

export const TRACKS = [
  {
    id: 'build',
    title: 'Build',
    description:
      'Explored the latest frameworks, tools, and platforms—including Gemini 2.0, Vertex AI, and Google’s Agent Development Kit (ADK)—that empower developers to create robust applications in the agentic era.',
    iconBg: 'bg-blue-50',
    iconDot: 'bg-google-blue',
  },
  {
    id: 'secure',
    title: 'Secure',
    description:
      'Covered best practices for safeguarding enterprise agentic workflows, data, and users with governed access via Model Context Protocol (MCP) and multi-layer AI security defenses.',
    iconBg: 'bg-red-50',
    iconDot: 'bg-google-red',
  },
  {
    id: 'scale',
    title: 'Scale',
    description:
      'Discovered real-world strategies and architectures for scaling generative AI and multimodal RAG systems to serve thousands of users efficiently and reliably.',
    iconBg: 'bg-yellow-50',
    iconDot: 'bg-google-yellow',
  },
];

export const SPEAKERS = [
  {
    id: 'francois-legare',
    name: 'François Légaré',
    role: 'AI/ML Solutions Architect & Senior Manager, Data Science at Bell Canada',
    badge: 'Google Developer Expert (GDE)',
    photo:
      'https://res.cloudinary.com/startup-grind/image/upload/c_fill,dpr_2,f_auto,g_face,h_400,q_auto:good,w_400/v1/gcs/platform-data-goog/events/blob_ZN1dqi1',
    linkedin: 'https://www.linkedin.com/in/flegare/',
    accentRing: 'ring-blue-100',
    badgeStyle: 'bg-blue-50 text-google-blue',
    bio: "François Légaré is an AI/ML Solutions Architect and Senior Manager of Data Science at Bell Canada with over 20 years of IT experience, an Engineering degree, and an MBA in Innovation Management. He leads strategic AI initiatives including Bell's Gemini Enterprise rollout for 12,000 users, holds a patent pending in multimodal generative AI for equipment monitoring, and created open-source AI security and orchestration frameworks (The Agency and Basalt Shield). A fluent English/French speaker, he founded GDG Android Montreal, co-organizes AI Tinkerers Montreal (150+ members), champions Women Techmakers, and has spoken at Droidcon Paris and DevFests worldwide.",
    session: {
      label: 'Session 1',
      time: '10:55 AM – 12:15 PM AST',
      title:
        'From Low-Code to Custom Agents: Scaling Generative AI Across Bell Canada with Google Cloud',
      audienceLevel: null,
      abstract:
        "Since Google's generative AI models and tooling (Gemini, Vertex AI) matured into enterprise-ready platforms, Bell Canada embarked on an enterprise-wide generative AI transformation. This talk walks through scaling adoption across a large organization—from low-code agent builders for non-technical teams to custom production-grade agents built with Google's Agent Development Kit (ADK). You’ll learn how the Model Context Protocol (MCP) and Agent2Agent (A2A) interconnect agents with enterprise systems of truth for secure, governed access to internal data and tools, alongside the technical, organizational, and cultural lessons learned along the way. The session closes with an open Q&A.",
      topics: ['Gemini', 'Vertex AI', 'ADK', 'MCP', 'A2A'],
    },
  },
  {
    id: 'olayinka-peter-oluwafemi',
    name: 'Olayinka Peter Oluwafemi',
    role: 'Senior ML Engineer',
    badge: 'Google Developer Expert (GDE) · Machine Learning',
    photo:
      'https://res.cloudinary.com/startup-grind/image/upload/c_fill,dpr_2,f_auto,g_face,h_400,q_auto:good,w_400/v1/gcs/platform-data-goog/events/blob_Fhyo6RJ',
    linkedin: null,
    accentRing: 'ring-green-100',
    badgeStyle: 'bg-green-50 text-google-green',
    bio: 'Olayinka Peter Oluwafemi is a Senior Machine Learning Engineer and Google Developer Expert (GDE) for Machine Learning with over 8 years of experience designing data architectures, building production ML pipelines, and deploying scalable machine learning systems. He currently works as an ML Engineer on the XR World AI team at Meta (vendored through Kaart), following roles building LLM infrastructure, data orchestration, and intelligent risk decisioning systems at Credit Direct, Youverify, and JUMO. An active technical writer and international speaker since 2017, he shares practical insights on machine learning, TensorFlow, LLMs, and cloud infrastructure.',
    session: {
      label: 'Session 2',
      time: '1:15 PM – 2:45 PM AST',
      title: 'Real-Time Multimodal RAG with Gemini 2.0 & the Multimodal Live API on Vertex AI',
      audienceLevel: 'Beginner, Intermediate',
      abstract:
        'This session demonstrates how to build a real-time Retrieval-Augmented Generation (RAG) system using Gemini 2.0 and the Multimodal Live API on Vertex AI. Using a retail customer support assistant as a working example, participants will explore using Gemini 2.0 Flash for high-quality, low-latency outputs, streaming interactive text and audio via the Multimodal Live API, and applying RAG techniques to ground responses in enterprise documents for responsive, production-ready customer experiences.',
      topics: ['Gemini', 'LLMs', 'MLOps', 'Google Colab', 'Agent Development Kit (ADK)'],
    },
  },
];

export const AGENDA_ITEMS = [
  {
    id: 'check-in',
    time: '10:00 AM – 10:30 AM',
    duration: '30 min',
    category: 'Networking',
    badgeStyle: 'bg-slate-100 text-slate-700',
    borderStyle: 'border-l-slate-400',
    title: 'Check-In, Coffee & Morning Networking',
    speaker: null,
    description:
      'Check in via Bevy at the door to unlock Google Developer Program perks, grab coffee and morning snacks, get situated, log into Wi-Fi, find a seat, and connect with fellow builders before we kick off.',
    highlights: null,
  },
  {
    id: 'opening-keynote',
    time: '10:30 AM – 10:55 AM',
    duration: '25 min',
    category: 'Keynote',
    badgeStyle: 'bg-yellow-50 text-amber-800',
    borderStyle: 'border-l-google-yellow',
    title: 'Opening Keynote: Welcome to DevFest 2026',
    speaker: null,
    description: null,
    highlights: [
      'Chapter Welcome: Meet the GDG Halifax organizing team and hear what’s next for our local tech community.',
      'Official DevFest Video: Premiere screening of the global DevFest highlight reel.',
      'Upcoming Events & Speaker Spotlight: Preview our upcoming virtual Show & Tell with Amani Medini (Dec 10) and introduce today’s speaker lineup.',
    ],
  },
  {
    id: 'session-1',
    time: '10:55 AM – 12:15 PM',
    duration: '80 min',
    category: 'Session 1',
    badgeStyle: 'bg-blue-50 text-google-blue',
    borderStyle: 'border-l-google-blue',
    title:
      'From Low-Code to Custom Agents: Scaling Generative AI Across Bell Canada with Google Cloud',
    speaker: 'François Légaré — AI/ML Solutions Architect & Senior Manager, Data Science at Bell Canada',
    description:
      'Explore Bell Canada’s enterprise GenAI transformation impacting 12,000+ users—from low-code agent builders to custom production agents built with Google’s Agent Development Kit (ADK), Model Context Protocol (MCP), and Agent2Agent (A2A). Includes live Q&A.',
    highlights: null,
  },
  {
    id: 'lunch',
    time: '12:15 PM – 1:15 PM',
    duration: '60 min',
    category: 'Lunch',
    badgeStyle: 'bg-red-50 text-google-red',
    borderStyle: 'border-l-google-red',
    title: 'Catered Lunch & Community Networking',
    speaker: null,
    description:
      'Enjoy a light lunch (with gluten-free and dietary options available) while connecting with speakers, fellow developers, and local tech leaders.',
    highlights: null,
  },
  {
    id: 'session-2',
    time: '1:15 PM – 2:45 PM',
    duration: '90 min',
    category: 'Session 2',
    badgeStyle: 'bg-green-50 text-google-green',
    borderStyle: 'border-l-google-green',
    title: 'Real-Time Multimodal RAG with Gemini 2.0 & the Multimodal Live API on Vertex AI',
    speaker:
      'Olayinka Peter Oluwafemi — Google Developer Expert in Machine Learning & Senior ML Engineer',
    description:
      'Learn how to build a real-time Retrieval-Augmented Generation (RAG) retail customer support assistant on Vertex AI, streaming low-latency text and audio with Gemini 2.0 Flash and the Multimodal Live API grounded in enterprise documents. Includes live walkthrough and Q&A.',
    highlights: null,
  },
  {
    id: 'coffee-break',
    time: '2:45 PM – 3:15 PM',
    duration: '30 min',
    category: 'Break',
    badgeStyle: 'bg-slate-100 text-slate-700',
    borderStyle: 'border-l-slate-400',
    title: 'Afternoon Coffee Break & Community Networking',
    speaker: null,
    description:
      'Grab an afternoon refreshment, recharge, and connect one-on-one with our speakers and fellow attendees before our closing celebrations.',
    highlights: null,
  },
  {
    id: 'closing-remarks',
    time: '3:15 PM – 3:30 PM',
    duration: '15 min',
    category: 'Closing',
    badgeStyle: 'bg-slate-100 text-slate-700',
    borderStyle: 'border-l-slate-400',
    title: 'Closing Remarks & Group Photo',
    speaker: null,
    description:
      'Thank you to our speakers, volunteers, and community, plus our official DevFest 2026: Nova Scotia Edition group photo.',
    highlights: null,
  },
  {
    id: 'raffle-wrap-up',
    time: '3:30 PM – 4:00 PM',
    duration: '30 min',
    category: 'Community',
    badgeStyle: 'bg-yellow-50 text-amber-800',
    borderStyle: 'border-l-google-yellow',
    title: 'Raffle Prizes, GDG Swag & Final Wrap-Up',
    speaker: null,
    description:
      'Stick around for raffle prize drawings, official GDG Halifax swag distribution, and final goodbyes as we close out DevFest 2026.',
    highlights: null,
  },
];

export const ORGANIZERS = [
  {
    id: 'shereef-marzouk',
    name: 'Shereef Marzouk',
    role: 'GDG Organizer / Founder',
    company: 'DaySmart Software Inc.',
    photo:
      'https://res.cloudinary.com/startup-grind/image/upload/c_fill,dpr_2,f_auto,g_face,h_400,q_auto:good,w_400/v1/gcs/platform-data-goog/avatars/shereef_marzouk.png',
    profileUrl: 'https://gdg.community.dev/u/m9w38y/',
  },
  {
    id: 'hadear-marzooque',
    name: 'Hadear Marzooque',
    role: 'Talent & Immigration Consultant',
    company: 'H.M. Immigratr',
    photo:
      'https://res.cloudinary.com/startup-grind/image/upload/c_fill,dpr_2,f_auto,g_face,h_400,q_auto:good,w_400/v1/gcs/platform-data-goog/avatars/hadear_marzooque_327bdb1f.png',
    profileUrl: 'https://gdg.community.dev/u/hadear/',
  },
  {
    id: 'radwa-mohamed',
    name: 'Radwa Mohamed',
    role: 'OPOR Consultant',
    company: 'NSHealth',
    photo:
      'https://res.cloudinary.com/startup-grind/image/upload/c_fill,dpr_2,f_auto,g_face,h_400,q_auto:good,w_400/v1/gcs/platform-data-goog/avatars/radwa_mohamed_4WX1yiP.jpg',
    profileUrl: 'https://gdg.community.dev/u/mw4p8a/',
  },
  {
    id: 'mohamed-ensan-ibrahim',
    name: 'Mohamed Ensan Ibrahim',
    role: 'Team Member',
    company: null,
    photo:
      'https://res.cloudinary.com/startup-grind/image/upload/c_fill,dpr_2,f_auto,g_face,h_400,q_auto:good,w_400/v1/gcs/platform-data-goog/avatars/mohamed_ensan_ibrahim.jpg',
    profileUrl: 'https://gdg.community.dev/u/m55pmd/',
  },
];

export const COMMUNITY_PARTNERS = [
  {
    id: 'hm-immigratr',
    name: 'H.M. Immigratr',
    url: 'https://www.immigratr.com',
    logo: 'https://res.cloudinary.com/startup-grind/image/upload/c_limit,dpr_2,f_auto,g_center,h_200,q_auto:good,w_200/v1/gcs/platform-data-goog/sponsors/Logo%2520-%2520white%2520background.png',
  },
];
