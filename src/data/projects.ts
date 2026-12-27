export interface ProjectPipelineStep {
  icon: "scan" | "users" | "scale" | "eye";
  label: string;
  detail: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  github: string;
  demo?: string;
  stars?: number;
  language: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  /** A real headline number or finding pulled verbatim from the project's
   * own description (e.g. "0.894 AUC") — never a separate invented claim.
   * Used as the pull-quote/stat card in the Projects Bento composition. */
  stat?: string;
  codeDemo?: { command: string; output: string };
  /** Optional methodology diagram for the flagship card — a few real
   * pipeline stages pulled from the project's own description, not
   * fabricated. Only set where a project actually has a clear process
   * worth diagramming. */
  pipeline?: ProjectPipelineStep[];
}

/**
 * Used only if the live GitHub fetch fails (network issue, rate limit).
 * The real, current list is fetched from GitHub at request time — see
 * src/lib/github.ts. This is a frozen snapshot so the section never
 * renders empty.
 */
export const fallbackProjects: Project[] = [
  {
    id: "pediatric-appendicitis-multimodal-ai",
    title: "Pediatric Appendicitis: Multimodal AI and Label Leakage",
    description:
      "Ultrasound images and clinical data together for pediatric appendicitis (AUC 0.886 without the label-rule variables), and the label leakage behind earlier near-perfect scores on the Regensburg benchmark. With Ainur Yerkos and Zholdas Buribayev.",
    tags: ["Multimodal AI", "Label Leakage", "Pediatric Ultrasound"],
    github: "https://github.com/Islam-DS/pediatric-appendicitis-multimodal-ai",
    language: "Jupyter Notebook",
    featured: true,
    image: "/images/projects/pediatric-appendicitis-v2-auc.png",
    imageAlt: "Forest plot of AUC with 95% intervals for the multimodal, clinical-only, image-only and radiologist-findings models",
  },
  {
    id: "brca-singlecell-pam50",
    title: "Subtype or Patient? Auditing PAM50 Prediction from Single Cells",
    description:
      "A random split of cells gives 92% balanced accuracy for breast cancer subtype, yet 0.82 with shuffled labels, because the model recognises the patient. Split by patient, the score is 0.77 per tumour (39,070 cells, 110 patients).",
    tags: ["Data Leakage Audit", "Single-Cell", "Breast Cancer"],
    github: "https://github.com/Islam-DS/brca-singlecell-pam50",
    language: "Jupyter Notebook",
    stars: 1,
    image: "/images/projects/brca-pam50-shortcut-audit.png",
    imageAlt: "Bar and dot charts comparing a leaky cell-level split with a patient-level split, with real and shuffled labels",
  },
  {
    id: "EduMind-Sentinel",
    title: "EduMind Sentinel",
    description:
      "AI-powered student wellness platform that identifies emotional wellness risk patterns from behavioral, academic, and lifestyle indicators, with an explainable AI dashboard and crisis-support resources. Deployed as a live application.",
    tags: ["Explainable AI", "Wellness Tech", "Streamlit"],
    github: "https://github.com/Islam-DS/EduMind-Sentinel",
    demo: "https://edumind-sentinel-gvozxzoxwwxiujuyzrl3wk.streamlit.app/",
    language: "Python",
    image: "/images/projects/edumind-sentinel-homepage.png",
    imageAlt: "Homepage screenshot of the deployed EduMind Sentinel student wellness application",
  },
  {
    id: "GeneCpGFinder",
    title: "GeneCpGFinder",
    description:
      "An R package and web app that takes a human gene or a cancer type to a validated DNA-methylation assay: TCGA methylation in 33 cancers, biomarker search with liquid-biopsy filters, and primer design.",
    tags: ["R Package", "Bioinformatics", "Genomics"],
    github: "https://github.com/Islam-DS/GeneCpGFinder",
    language: "R",
    codeDemo: {
      command: 'promoter_methylation(c("GSTP1", "APC"), cancer = "PRAD")',
      output:
        "   gene cancer            call n_hyper best_auc\n1 GSTP1   PRAD hypermethylated       3    0.937\n2   APC   PRAD hypermethylated      15    0.922",
    },
  },
  {
    id: "Heart_Disease_Data",
    title: "Heart Disease Detection",
    description:
      "Classical machine learning on the UCI heart-disease dataset (303 patients, 13 clinical features). Logistic Regression and Random Forest compared on accuracy, precision, recall, and F1. Random Forest reached 82.0% accuracy and 0.853 F1 on the held-out test set.",
    tags: ["Classical ML", "Healthcare", "Classification"],
    github: "https://github.com/Islam-DS/Heart_Disease_Data",
    language: "Jupyter Notebook",
    image: "/images/projects/heart-disease-confusion-matrix.png",
    imageAlt: "Confusion matrix for the Random Forest heart disease classifier",
  },
  {
    id: "Parkinson_Disease",
    title: "Parkinson's Disease Detection",
    description:
      "Detects Parkinson's disease from biomedical voice measurements (UCI dataset, 195 samples). A linear SVM reached 94.9% accuracy and 0.967 F1 on the held-out test set, missing zero Parkinson's cases.",
    tags: ["Classical ML", "Healthcare", "Voice Analysis"],
    github: "https://github.com/Islam-DS/Parkinson_Disease",
    language: "Jupyter Notebook",
    image: "/images/projects/parkinson-confusion-matrix.png",
    imageAlt: "Confusion matrix for the linear SVM Parkinson's disease classifier",
  },
  {
    id: "Genotype_Data_Analysis",
    title: "Epigenetic Age Prediction from Breast Cancer DNA Methylation",
    description:
      "Predicts patient age at diagnosis from DNA methylation (CpG beta values) and clinical metadata in TCGA breast cancer samples, using regularized regression to reduce high-dimensional methylation data to a predictive subset (R² = 0.871). It is an epigenetic-clock approach relevant to aging and cancer research.",
    tags: ["Epigenetics", "DNA Methylation", "TCGA"],
    github: "https://github.com/Islam-DS/Genotype_Data_Analysis",
    language: "Jupyter Notebook",
    image: "/images/projects/epigenetic-age-prediction.png",
    imageAlt: "Scatter plot of actual versus predicted DNA methylation age with regression fit, R squared 0.871",
  },
];
