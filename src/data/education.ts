export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  highlights: string[];
  badge?: string;
  image?: string;
}

export const education: EducationItem[] = [
  {
    institution: "Al-Farabi Kazakh National University",
    degree: "BSc in Data Science",
    period: "Sep 2023 – Jun 2027",
    location: "Almaty, Kazakhstan",
    highlights: [
      "GPA 3.85 / 4.00, Red Diploma candidate",
      "GPA 4.00 in the third year and in Fall 2026",
      "Kazakhstan Government Scholarship, fully funded",
      "216 of 240 ECTS completed · graduation expected June 2027",
    ],
    badge: "International Scholar",
    image: "/images/enhanced_university_images.gif",
  },
  {
    institution: "Government Laboratory High School",
    degree: "Secondary & Higher Secondary (SSC, HSC)",
    period: "2019 – 2021",
    location: "Dhaka, Bangladesh",
    highlights: [
      "SSC 2019: GPA 5.00 / 5.00",
      "HSC 2021: GPA 5.00 / 5.00",
      "Leadership in Red Crescent Society and English Club",
    ],
    image: "/images/enhanced_school_images.gif",
  },
];

/** Relevant coursework and the core text studied for each, as listed in the CV. */
export const coursework: { course: string; text: string; authors: string }[] = [
  { course: "Discrete Mathematics & Logic", text: "Mathematics for Computer Science", authors: "Lehman, Leighton & Meyer" },
  { course: "Algorithms & Data Structures", text: "Introduction to Algorithms", authors: "Cormen, Leiserson, Rivest & Stein" },
  { course: "Probability & Mathematical Statistics", text: "Introduction to Probability", authors: "Blitzstein & Hwang" },
  { course: "Applied Statistics", text: "Regression and Other Stories", authors: "Gelman, Hill & Vehtari" },
  { course: "Artificial Intelligence", text: "Artificial Intelligence: A Modern Approach", authors: "Russell & Norvig" },
  { course: "Data Mining", text: "Mining of Massive Datasets", authors: "Leskovec, Rajaraman & Ullman" },
  { course: "Data Engineering", text: "Designing Data-Intensive Applications", authors: "Kleppmann" },
  { course: "Classification & Clustering", text: "The Elements of Statistical Learning", authors: "Hastie, Tibshirani & Friedman" },
  { course: "Feature Engineering", text: "Feature Engineering and Selection", authors: "Kuhn & Johnson" },
  { course: "Programming in Python", text: "Python for Data Analysis", authors: "McKinney" },
  { course: "Predictive Analytics in R", text: "R for Data Science", authors: "Wickham, Çetinkaya-Rundel & Grolemund" },
  { course: "Machine Learning", text: "Pattern Recognition and Machine Learning", authors: "Bishop" },
  { course: "Deep Learning", text: "Deep Learning", authors: "Goodfellow, Bengio & Courville" },
  { course: "Natural Language Processing", text: "Speech and Language Processing", authors: "Jurafsky & Martin" },
  { course: "Introduction to Data Science", text: "An Introduction to Statistical Learning", authors: "James, Witten, Hastie & Tibshirani" },
  { course: "Database Theory", text: "Foundations of Databases", authors: "Abiteboul, Hull & Vianu" },
];

/** Courses finished last semester, from the CV and transcript. */
export const recentCourses = {
  term: "Fall 2026",
  note: "all grade A",
  courses: [
    "Computer Vision",
    "Deep Learning",
    "Recommendation Systems",
    "Business Analytics & Data Visualization",
    "Processing of Internet Data",
    "Data Security",
    "Applied Data Science Project",
  ],
};

/** Honours, transcribed from the CV's "Awards and international experience". */
export const honours = [
  {
    title: "Kazakhstan Government Scholarship",
    period: "Sep 2023 – Present",
    detail: "Fully funded scholarship for the BSc in Data Science at Al-Farabi Kazakh National University.",
  },
  {
    title: "ICCR Scholarship, Government of India",
    period: "Awarded 2023",
    detail: "Fully funded; declined in favour of the Kazakhstan Government Scholarship.",
  },
  {
    title: "Mediterranean Machine Learning Summer School",
    period: "8 – 12 Sep 2025",
    detail: "Selected to attend, University of Split, Croatia.",
  },
  {
    title: "Future Earth Forum 2025",
    period: "2025",
    detail: "Selected to attend, Istanbul, Türkiye.",
  },
];

/** Certificates from the CV, each with its public verification link. */
export const certifications = [
  {
    title: "Introduction to Genomic Technologies",
    issuer: "Johns Hopkins University",
    year: "2025",
    link: "https://www.coursera.org/account/accomplishments/verify/9K2YTX6R6QD6",
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI",
    year: "2025",
    link: "https://www.coursera.org/account/accomplishments/verify/JWS11PIACUN4",
  },
  {
    title: "Advanced Learning Algorithms",
    issuer: "DeepLearning.AI",
    year: "2025",
    link: "https://www.coursera.org/account/accomplishments/verify/0BWL31L20IAF",
  },
  {
    title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
    issuer: "DeepLearning.AI",
    year: "2025",
    link: "https://www.coursera.org/account/accomplishments/verify/DAIU56MX95XZ",
  },
  {
    title: "Time Series Mastery: Forecasting with ETS, ARIMA, Python",
    issuer: "Coursera",
    year: "2025",
    link: "https://www.coursera.org/account/accomplishments/verify/NEV32YYF6KR1",
  },
  {
    title: "Understanding Basic SQL Syntax",
    issuer: "Coursera",
    year: "2024",
    link: "https://www.coursera.org/account/accomplishments/verify/A9ECMWJ6QQWZ",
  },
];
