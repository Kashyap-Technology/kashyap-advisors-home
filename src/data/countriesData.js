import { countryImageSources } from "@/data/countryImageSources";

export const countriesData = {

  italy: {
    name: "Italy",
    ...countryImageSources.italy,
    tagline: "Experience Renaissance and Innovation",
    description:
      "Italy offers higher-education programmes across public and private institutions. Tuition, admissions requirements, scholarships, and post-study rules vary by institution, region, programme, and academic year.",
    highlights: [
      "World-renowned universities",
      "Rich cultural heritage",
      "Tuition and fees vary by programme",
      "Check current post-study rules",
    ],
    stats: {
      universities: "Course-specific",
      cost: "Varies by institution",
      duration: "Programme-specific",
      scholarships: "Check annual calls",
      students: "See official statistics",
      language: "Check course details",
    },
    topUniversities: [
      "University of Bologna",
      "Sapienza University of Rome",
      "Politecnico di Milano",
      "University of Padua",
    ],
    popularCourses: [
      "Architecture & Design",
      "Fashion & Arts",
      "Engineering",
      "Business Administration",
      "Medicine",
    ],
    requiredDocuments: [
      "Valid passport",
      "Academic transcripts",
      "Previous qualification certificates",
      "CV / Resume",
      "Statement of Purpose (SOP)",
      "English proficiency certificate",
      "Bank statements",
      "Health insurance",
    ],

    academicRequirements: {
      undergraduate: [
        "Qualification and grades set by the university and programme",
        "Language evidence set by the course",
        "Check any programme-specific test or subject requirements",
      ],
      postgraduate: [
        "Qualification and grades set by the university and programme",
        "Language evidence set by the course",
        "Check subject prerequisites and programme-specific selection rules",
      ],
    },

    color: "from-green-500 to-red-500",
    bgColor: "bg-green-50",
  },

  malta: {
    name: "Malta",
    ...countryImageSources.malta,
    tagline: "Island Paradise Meets Quality Education",
    description:
      "Malta is an English-speaking Mediterranean island nation offering EU-recognized degrees, beautiful climate, and a growing tech and business ecosystem. Perfect for international students seeking island life with European opportunities.",
    highlights: [
      "English-taught programs",
      "EU member benefits",
      "Beautiful island lifestyle",
      "Growing tech hub",
    ],
    stats: {
      universities: "12+",
      cost: "€0/year",
      duration: "3-4 years",
      scholarships: "Merit-based",
      students: "15,000+ International",
      language: "English/Maltese",
    },
    topUniversities: [
      "University of Malta",
      "Malta College of Arts, Science and Technology",
      "American University of Malta",
    ],
    popularCourses: [
      "Information Technology",
      "Gaming & iGaming",
      "Business & Finance",
      "Tourism & Hospitality",
      "Maritime Studies",
    ],
    requiredDocuments: [
      "Valid passport",
      "Academic transcripts",
      "Previous qualification certificates",
      "CV / Resume",
      "Statement of Purpose (SOP)",
      "English proficiency certificate",
      "Bank statements",
      "Health insurance",
    ],

    academicRequirements: {
      undergraduate: [
        "Minimum 55% in high school",
        "IELTS 5.5+",
        "Relevant academic background",
      ],
      postgraduate: [
        "Bachelor degree with minimum 55%",
        "IELTS 6.0+",
        "Relevant subject specialization",
      ],
    },

    color: "from-blue-500 to-yellow-500",
    bgColor: "bg-blue-50",
  },

  georgia: {
    name: "Georgia",
    ...countryImageSources.georgia,
    tagline: "Where East Meets West",
    description:
      "Georgia is emerging as a top destination for international students with its very affordable tuition fees, no entrance exams, and strategic location between Europe and Asia. Experience ancient culture with modern education.",
    highlights: [
      "No entrance exams",
      "Very affordable education",
      "Strategic location",
      "Growing economy",
    ],
    stats: {
      universities: "25+",
      cost: "$0/year",
      duration: "4-6 years",
      scholarships: "Government funded",
      students: "25,000+ International",
      language: "Georgian/English",
    },
    topUniversities: [
      "Tbilisi State University",
      "Ilia State University",
      "Georgian Technical University",
      "Caucasus University",
    ],
    popularCourses: [
      "Medicine",
      "Dentistry",
      "Engineering",
      "Business Administration",
      "International Relations",
    ],
    requiredDocuments: [
      "Valid passport",
      "Academic transcripts",
      "High school certificate / Bachelor degree",
      "CV",
      "Passport-size photos",
      "Medical fitness certificate",
      "Bank statements",
    ],

    academicRequirements: {
      undergraduate: [
        "Minimum 50% in high school",
        "No entrance exam",
        "English basic proficiency",
      ],
      postgraduate: [
        "Bachelor degree",
        "No entrance exam",
        "Basic English proficiency",
      ],
    },

    color: "from-red-500 to-blue-500",
    bgColor: "bg-purple-50",
  },

  uk: {
    name: "UK",
    ...countryImageSources.uk,
    tagline: "Home to world-leading universities",
    description:
      "The United Kingdom is home to some of the world's most prestigious universities with centuries of academic excellence. Study in a multicultural environment with globally recognized degrees and excellent post-study work opportunities.",
    highlights: [
      "Globally recognized degrees",
      "Vibrant multicultural environment",
      "Strong career prospects",
      "Wide range of scholarships",
    ],
    stats: {
      universities: "160+",
      cost: "£10,000+/year",
      duration: "3-4 years",
      scholarships: "Various options",
      students: "500,000+ International",
      language: "English",
    },
    topUniversities: [
      "University of Oxford",
      "University of Cambridge",
      "Imperial College London",
      "University College London",
      "London School of Economics",
    ],
    popularCourses: [
      "Business & Management",
      "Engineering",
      "Computer Science",
      "Law",
      "Arts & Humanities",
    ],
    requiredDocuments: [
      "Valid passport",
      "Academic transcripts",
      "Previous qualification certificates",
      "Statement of Purpose (SOP)",
      "Two recommendation letters",
      "CV / Resume",
      "IELTS / TOEFL certificate",
      "CAS letter",
      "Bank statements",
      "TB test certificate",
    ],

    academicRequirements: {
      undergraduate: [
        "Minimum 60–70% in high school",
        "IELTS 6.0+",
        "Strong academic background",
      ],
      postgraduate: [
        "Bachelor degree with minimum 60%",
        "IELTS 6.5+",
        "Relevant academic discipline",
      ],
    },

    color: "from-blue-800 to-red-400",
    bgColor: "bg-gray-50",
  },

  netherlands: {
    name: "Netherlands",
    ...countryImageSources.netherlands,
    tagline: "Innovative education in the heart of Europe",
    description:
      "The Netherlands offers world-class education with a focus on innovation and international collaboration. Study in English-taught programs at top-ranked universities in one of Europe's most livable countries.",
    highlights: [
      "Top-ranked research universities",
      "Wide range of English-taught programs",
      "Highly innovative education system",
      "Excellent post-study work opportunities",
    ],
    stats: {
      universities: "50+",
      cost: "€6,000+/year",
      duration: "3-4 years",
      scholarships: "Holland Scholarship & others",
      students: "120,000+ International",
      language: "English/Dutch",
    },
    topUniversities: [
      "University of Amsterdam",
      "Delft University of Technology",
      "Leiden University",
      "Utrecht University",
    ],
    popularCourses: [
      "Engineering",
      "Business & Economics",
      "Computer Science",
      "International Relations",
      "Sustainable Development",
    ],
    requiredDocuments: [
      "Valid passport",
      "Academic transcripts",
      "Previous qualification certificates",
      "Statement of Purpose",
      "CV / Resume",
      "English proficiency certificate",
      "Recommendation letters",
      "Portfolio (for design courses)",
    ],

    academicRequirements: {
      undergraduate: [
        "Minimum 60% in high school",
        "IELTS 6.0+",
        "Strong math & analytical background",
      ],
      postgraduate: [
        "Bachelor degree with minimum 60%",
        "IELTS 6.5+",
        "Relevant subject background",
      ],
    },

    color: "from-red-500 to-blue-500",
    bgColor: "bg-red-50",
  },

  germany: {
    name: "Germany",
    ...countryImageSources.germany,
    tagline: "World-class education with affordable tuition",
    description:
      "Germany is renowned for tuition-free education at public universities, strong engineering programs, and excellent industry connections. Study in the heart of Europe's strongest economy.",
    highlights: [
      "No tuition fees in public universities",
      "Top-ranked engineering & tech programs",
      "Strong industry connections",
      "18-month post-study work visa",
    ],
    stats: {
      universities: "400+",
      cost: "€0/year",
      duration: "3-5 years",
      scholarships: "DAAD & university funded",
      students: "350,000+ International",
      language: "German/English",
    },
    topUniversities: [
      "Technical University of Munich",
      "Ludwig Maximilian University",
      "Heidelberg University",
      "RWTH Aachen University",
    ],
    popularCourses: [
      "Mechanical Engineering",
      "Computer Science",
      "Business Administration",
      "Automotive Engineering",
      "Physics",
    ],
    requiredDocuments: [
      "Valid passport",
      "Academic transcripts",
      "APS certificate (mandatory)",
      "CV / Resume",
      "Statement of Purpose",
      "German language certificate (if applicable)",
      "English proficiency certificate",
      "Blocked account proof",
      "Health insurance",
    ],

    academicRequirements: {
      undergraduate: [
        "Minimum 60% in high school",
        "Studienkolleg (if required)",
        "IELTS 6.0+ or German B1/B2",
      ],
      postgraduate: [
        "Bachelor degree with minimum 60%",
        "IELTS 6.5+ or German B2",
        "Relevant subject specialization",
      ],
    },

    color: "from-black via-red-500 to-yellow-400",
    bgColor: "bg-yellow-50",
  },

  cyprus: {
    name: "Cyprus",
    ...countryImageSources.cyprus,
    tagline: "Mediterranean education with European standards",
    description:
      "Cyprus offers affordable EU-recognized education in a beautiful Mediterranean setting. Enjoy English-taught programs, warm climate, and a safe, welcoming environment for international students.",
    highlights: [
      "English-taught programs",
      "Affordable tuition fees",
      "EU recognized degrees",
      "Safe and student-friendly country",
    ],
    stats: {
      universities: "15+",
      cost: "€3,000+/year",
      duration: "3-4 years",
      scholarships: "Merit-based",
      students: "30,000+ International",
      language: "English/Greek",
    },
    topUniversities: [
      "University of Cyprus",
      "Cyprus University of Technology",
      "European University Cyprus",
      "Frederick University",
    ],
    popularCourses: [
      "Business Administration",
      "Tourism & Hospitality",
      "Computer Science",
      "Nursing",
      "Marine Engineering",
    ],
    requiredDocuments: [
      "Valid passport",
      "Academic transcripts",
      "Previous qualification certificates",
      "CV / Resume",
      "Statement of Purpose",
      "English proficiency certificate",
      "Bank statements",
      "Medical certificate",
    ],

    academicRequirements: {
      undergraduate: [
        "Minimum 50–55% in high school",
        "IELTS 5.5+",
        "Basic academic background",
      ],
      postgraduate: [
        "Bachelor degree with minimum 55%",
        "IELTS 6.0+",
        "Relevant discipline",
      ],
    },

    color: "from-orange-400 to-blue-500",
    bgColor: "bg-orange-50",
  },

  austria: {
    name: "Austria",
    ...countryImageSources.austria,
    tagline: "High-quality education in the heart of Europe",
    description:
      "Austria offers world-class education with strong research opportunities in a safe and culturally rich European environment. Enjoy programs in English and German, and explore a country known for its history, music, and innovation.",
    highlights: [
      "Free Education",
      "High Visa Success Rate",
      "Part Time Work Allowed"
    ],
    stats: {
      universities: "20+",
      cost: "€1,500–€4,000/year",
      duration: "3–4 years (UG), 1–2 years (PG)",
      scholarships: "Scholarship Available",
      students: "70,000+ International",
      language: "German/English",
    },
    topUniversities: [
      "University of Vienna",
      "Graz University of Technology",
      "Vienna University of Economics and Business",
      "University of Innsbruck",
    ],
    popularCourses: [
      "Business & Management",
      "Engineering",
      "Computer Science",
      "Tourism & Hospitality",
      "Arts & Music",
    ],
    requiredDocuments: [
      "Valid passport",
      "Academic transcripts",
      "Previous qualification certificates",
      "CV / Resume",
      "Statement of Purpose",
      "English or German proficiency certificate",
      "Bank statements",
      "Medical certificate",
    ],

    academicRequirements: {
      undergraduate: [
        "Minimum 50–60% in high school",
        "IELTS 6.0+ or equivalent / German B2 for German-taught programs",
        "Relevant academic background",
      ],
      postgraduate: [
        "Bachelor degree with minimum 55%",
        "IELTS 6.5+ or equivalent / German B2",
        "Relevant discipline",
      ],
    },

    color: "from-red-400 to-white-500",
    bgColor: "bg-red-50",
  },

};
