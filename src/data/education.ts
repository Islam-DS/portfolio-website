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
      "GPA 3.82 / 4.00, Red Diploma candidate",
      "Kazakhstan Government Scholarship, fully funded",
      "180 of 240 ECTS completed · graduation expected June 2027",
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
      "SSC 2019: GPA 5.00 / 5.00",
      "HSC 2021: GPA 5.00 / 5.00",
      "Leadership in Red Crescent Society and English Club",
    ],
    image: "/images/enhanced_school_images.gif",
  },
];

/** Relevant coursework, as listed in the CV. */
export const coursework = [
  "Machine Learning",
  "Deep Learning (in progress)",
  "Natural Language Processing",
  "Data Mining",
  "Feature Engineering",
  "Classification & Clustering",
  "Probability & Statistics",
  "Applied Statistics",
  "Artificial Intelligence",
  "Data Engineering",
  "Data Structures & Algorithms",
  "Discrete Mathematics",
  "Database Theory",
  "Python",
  "Predictive Analytics in R",
];

/** Courses being taken this semester, from the CV. */
export const currentCourses = {
  term: "Fall 2026",
  courses: [
    "Computer Vision",
    "Recommendation Systems",
    "Business Analytics & Data Visualization",
    "Internet Data Processing",
    "Data Security",
    "Applied Data Science Project",
  ],
};

/** Honours, transcribed from the CV's "International achievements". */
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
];
