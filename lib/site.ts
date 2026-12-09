// All content comes from the original kailasakaladhara.com pages, trimmed to the essentials.

export const site = {
  name: "Kailasa Kaladhara",
  school: "Kailasa Kaladhara School of Performing Arts",
  phones: ["9900972078", "9844202245"],
  landline: "080 - 29755561",
  email: "support@kailasakaladhara.com",
  address: "#1864, South End C Cross, Jayanagar 9th Block East End, Bangalore 560069",
  hours: "Monday to Sunday, 8:00 am to 8:00 pm",
  holiday: "Closed on public holidays",
  whatsapp: "919900972078",
  mapsUrl: "https://maps.google.com/?cid=17528980314542968865",
  mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent("Kailasa Kaladhara School of Performing Arts, South End C Cross, Jayanagar 9th Block East End, Bengaluru 560069")}&t=m&z=15&output=embed`,
  studioMapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent("Kailasa Kaladhara - Classical Dance, Yoga & Studio Rental, Haralur, Bengaluru")}&t=m&z=15&output=embed`,
  social: [
    { label: "Facebook", href: "https://www.facebook.com/share/9RuVwLkRST6f5yZR/?mibextid=qi2Omg", icon: "facebook" },
    { label: "Instagram", href: "https://www.instagram.com/kailasakaladhara?igsh=cmFuM3F2b3pzYjdq", icon: "instagram" },
    { label: "YouTube", href: "https://youtube.com/@kailasakaladharamedia7182?si=66pI6HTCBIykNXXx", icon: "youtube" },
    { label: "X", href: "https://x.com/Kailasakaladara", icon: "x" },
  ],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/courses", label: "Courses" },
  { href: "/gallery", label: "Gallery" },
  { href: "/rent-a-studio", label: "Rent a Studio" },
  { href: "/branches", label: "Branches" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
] as const;

export type Course = {
  slug: string;
  name: string;
  icon: string;
  img: string;
  line: string;
  text: string[];
  learn: string[];
};

export const courses: Course[] = [
  {
    slug: "bharatanatyam",
    name: "Bharatanatyam",
    icon: "icon-bharatanatyam",
    img: "course-bharatanatyam",
    line: "Grace, purity and storytelling from the temples of South India.",
    text: [
      "A classical dance of Karnataka and Tamil Nadu that traces its roots to Bharatamuni’s Natyashastra.",
      "Precise hand gestures, intricate footwork and the bent-knee aramandi carry stories of devotion.",
    ],
    learn: ["Adavus", "Hasta mudras", "Abhinaya", "Aramandi", "Arangetram"],
  },
  {
    slug: "kathak",
    name: "Kathak",
    icon: "icon-kathak",
    img: "course-kathak",
    line: "The storyteller’s dance of northern India.",
    text: [
      "From katha, meaning story: the art of the Kathakars who told the epics through dance, song and music.",
      "Known for rhythmic footwork, spins and expressive gestures shaped over centuries.",
    ],
    learn: ["Tatkar footwork", "Chakkar spins", "Ghungroo rhythm", "Expressive gestures"],
  },
  {
    slug: "kuchipudi",
    name: "Kuchipudi",
    icon: "icon-kuchipudi",
    img: "course-kuchipudi",
    line: "Dance and drama in one, from Andhra Pradesh.",
    text: [
      "One of the eight principal classical forms, born in the village of Kuchipudi and rooted in the Natya Shastra.",
      "It blends brisk movement with theatre, often telling Krishna-oriented stories.",
    ],
    learn: ["Nritta", "Natya", "Character work", "Stage presence"],
  },
  {
    slug: "contemporary",
    name: "Contemporary",
    icon: "icon-contemporary",
    img: "stage-2273",
    line: "Free movement that lets the dancer express inner emotion.",
    text: [
      "A genre that grew in the mid twentieth century and is now trained worldwide.",
      "The dancer tells a story that moves the audience to feel.",
    ],
    learn: ["Floor work", "Improvisation", "Fusion choreography"],
  },
  {
    slug: "carnatic-music",
    name: "Carnatic Music",
    icon: "icon-carnatic",
    img: "course-carnatic",
    line: "South India’s classical vocal tradition.",
    text: [
      "A vocal-centric tradition: even on instruments, compositions are rendered in the singing style.",
      "Built on shruti, svara, raga and tala, the base of both composition and improvisation.",
    ],
    learn: ["Shruti", "Svara", "Raga", "Tala"],
  },
  {
    slug: "yoga",
    name: "Samanvaya Yoga",
    icon: "icon-yoga",
    img: "course-yoga",
    line: "Natya Yoga: yoga with music, dance and meditation.",
    text: [
      "Modules based on Vedic philosophy, physiology, psychology and modern science, with 22 years of experience.",
      "General and therapy classes, certification courses, Ayurveda, Marma therapy and sound healing.",
    ],
    learn: ["Natya Yoga", "Yoga therapy", "Meditation", "Certification"],
  },
  {
    slug: "martial-arts",
    name: "Martial Arts",
    icon: "icon-martial",
    img: "course-martial",
    line: "Self-defence, discipline and focus.",
    text: [
      "Traditional practice that builds fitness, confidence and self-control.",
      "Learn forms and techniques with respect and coordination at the core.",
    ],
    learn: ["Karate", "Kata forms", "Self-defence", "Belt grading"],
  },
  {
    slug: "arts-and-crafts",
    name: "Arts & Crafts",
    icon: "icon-arts",
    img: "course-arts",
    line: "Making beautiful things by hand, for children and adults.",
    text: [
      "Creative, hands-on work with many materials, enjoyed at every age.",
      "Includes traditional fine art such as Tanjore painting.",
    ],
    learn: ["Tanjore painting", "Craft work", "Colour & design"],
  },
];

export const guru = {
  name: "Smt. Vid. Dr. K. Jayalakshmi Jithendra Bhagavat",
  short: "Dr. K. Jayalakshmi Jithendra",
  credentials: [
    "BA in Dance, Akhil Bharatiya Gandharva Mahavidyalaya",
    "MPA, Masters in Performing Arts, Bangalore University",
    "Honorary Doctorate (USA), pursuing PhD at Florida University",
  ],
  accolades: [
    "26 national & international awards",
    "Best Dancer among 16 states, 2003",
    "Kempegowda Award, 2019",
    "Swarashree Award, 2019",
    "Arya Bhatta Award",
  ],
};

export const testimonials = [
  {
    name: "Narendra Modi Ji",
    role: "Honourable Prime Minister",
    quote:
      "Heartfelt compliments to all of the artists of the Srinivasa Kalyana and Venkatadri Mahime dance drama for their devout and heartfelt performances in spreading a good message.",
  },
  {
    name: "B.S. Yediyurappa Ji",
    role: "Honourable Ex Chief Minister of Karnataka",
    quote: "Every child who participated had devoted himself to it. This performance was very divine.",
  },
  {
    name: "Smt. Parimala M",
    role: "Professor, MMVS School",
    quote:
      "Everyone was involved, from small children to the elderly. Glad these children give importance to cultural lessons so this lineage can continue for generations.",
  },
  {
    name: "Shri. Lepaksh Ji",
    role: "Director, Global Academy of Technology",
    quote:
      "Ketaki’s arangetram was very well performed from the beginning to the last piece. Her mudras, with the rhythm of the musicians and the Guru’s natuvangam, were very moving.",
  },
  {
    name: "Mrs. Usha Ekande",
    role: "Grandmother of Ketaki, Pune",
    quote:
      "Her eyes, mudras and footwork followed the poetic meaning of every song. We were all mesmerized by the atmosphere created by the last piece.",
  },
  {
    name: "Mr. Shivanand K.",
    role: "Family friend, Pandharpur",
    quote:
      "Beautiful, wonderful and picturesque. Everyone in the auditorium was completely immersed in the moment.",
  },
];

export const branches = [
  {
    slug: "jayanagar",
    name: "KKD East End",
    area: "Jayanagar 9th Block",
    address: "1864, South End Cross, Jaya Nagar, 9th Block East End, Bangalore 560069",
    phone: "9844202245",
    img: "branch-jayanagar",
  },
  {
    slug: "haralur",
    name: "KKD Haralur",
    area: "Haralur Main Road",
    address: "109/2, Haralur Main Rd, beside DTDC, opposite Sai Poorna High End Apartments, Haralur, Bengaluru 560102",
    phone: "9900972078",
    img: "branch-haralur",
  },
  {
    slug: "btm",
    name: "KKD BTM",
    area: "BTM Layout",
    address: "279, 3rd Main Rd, Old Madiwala, Dollar Scheme Colony, 1st Stage, BTM Layout, Bengaluru 560068",
    phone: "9844202245",
    img: "branch-btm",
  },
  {
    slug: "hongasandra",
    name: "KKD Hongasandra",
    area: "Vishnu Durga Temple",
    address: "Vishnu Durga Temple, No. 3, 3rd Cross Rd, Hongasandra, Bengaluru 560068",
    phone: "9844202245",
    img: "branch-hongasandra",
  },
  {
    slug: "chandapura",
    name: "KKD Chandapura",
    area: "Surya Nagar Phase I",
    address: "Double Road, KHB Colony, Surya Nagar Phase I, Chandapura, Iggalur, Bengaluru",
    phone: "9844202245",
    img: "branch-chandapura",
  },
];

export const timings = [
  { day: "Monday", time: "6:30 pm to 7:30 pm" },
  { day: "Wednesday", time: "6:30 pm to 7:30 pm" },
  { day: "Saturday", time: "10:30 am to 1:00 pm" },
  { day: "Sunday", time: "8:30 am to 9:30 am" },
];

export const blog = [
  { img: "blog-25", title: "Classical Dance Classes near Sarjapur Road: Bharatanatyam & Kathak", excerpt: "Learn Bharatanatyam and Kathak on sprung floors from expert gurus, with flexible weekend batches." },
  { img: "blog-24", title: "Wedding Sangeet Dance Rehearsal Space Bangalore", excerpt: "Wide mirrored halls, a strong sound system, air conditioning and room for group practice." },
  { img: "blog-18", title: "Online Bharatanatyam Classes: Live Interactive Learning", excerpt: "Real-time posture correction, mudra training and tala drills from Bangalore." },
  { img: "blog-23", title: "Hourly Dance Studio Rental Bangalore", excerpt: "Rehearsal spaces with sprung wood floors, full mirrors and pro sound." },
  { img: "blog-17", title: "Weekend Bharatanatyam Classes for Adults & Professionals", excerpt: "Structured weekend training in adavus, mudras and abhinaya." },
  { img: "blog-22", title: "Karate Classes in Jayanagar: Discipline, Kata & Self-Defense", excerpt: "Traditional Shotokan kata, belt grading and practical self-defense." },
  { img: "blog-16", title: "Classical Dance Classes in HSR Layout", excerpt: "Master Bharatanatyam and Kathak adavus, mudras and stage performance." },
  { img: "blog-21", title: "Tanjore Painting Classes in HSR Layout", excerpt: "Create heirloom artworks with 22K gold foil and Jaipur gems." },
  { img: "blog-14", title: "Semi-Classical Dance: Kathak, Bharatanatyam & Fusion", excerpt: "Classical mudras blended with lyrical abhinaya and contemporary grace." },
  { img: "blog-19", title: "Carnatic Singing Classes for Beginners", excerpt: "A structured vocal syllabus: shruti alignment, swara drills and weekend batches." },
  { img: "blog-11", title: "Bharatanatyam for Kids: Foundational Training", excerpt: "Aramandi, mudras, rhythmic talam and posture for young dancers." },
  { img: "blog-15", title: "Carnatic Flute (Venu): Breath Control & Fingering", excerpt: "Embouchure, fingering posture and gamaka nuances on the bamboo flute." },
  { img: "blog-20", title: "Learn Tanjore Painting with Real Gold Foil", excerpt: "Hands-on gesso relief and gilding in a traditional art workshop." },
  { img: "blog-13", title: "Kids Karate in Bangalore: Belt Grading & Focus", excerpt: "A structured belt syllabus, anti-bullying defense and physical agility." },
  { img: "blog-12", title: "Dance Studio on Rent in HSR Layout", excerpt: "Sprung wooden floors, wall-to-wall mirrors, sound setup and hourly booking." },
];

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
