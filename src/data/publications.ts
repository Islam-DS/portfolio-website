export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: string;
  abstract?: string;
  tags: string[];
  /** Missing until the publisher assigns one (accepted, in press). */
  doi?: string;
  link?: string;
  /** Short status line shown when there is no abstract yet. */
  note?: string;
  /** Defaults to "Conference Paper" for existing entries if omitted. */
  type?: "Conference Paper" | "Preprint" | "Journal Article";
  /** Page range from the publisher's record (Crossref). */
  pages?: string;
  /** Key phrases to highlight — each must appear verbatim in the title or
   * abstract; anything that doesn't match is simply not highlighted. */
  highlights?: string[];
}

export const publications: Publication[] = [
  {
    title:
      "Conflict-Aware Adaptive Regularization for Federated Learning Under Data Heterogeneity: A Multi-Dataset Medical Study",
    authors: "Md. Mahbubul Islam, Nadezhda Kunicina",
    venue:
      "13th IEEE Workshop on Advances in Information, Electronic and Electrical Engineering (AIEEE'2026) · Riga, Latvia",
    year: "2026",
    tags: ["Federated Learning", "Medical AI", "Data Heterogeneity"],
    doi: "10.1109/AIEEE71113.2026.11576917",
    link: "https://doi.org/10.1109/AIEEE71113.2026.11576917",
    pages: "1–6",
    highlights: ["Federated Learning", "Data Heterogeneity", "Multi-Dataset Medical Study"],
  },
  {
    title:
      "A Hybrid Method for Detecting Falsified Telemetry in Traffic Digital Twins: Adversarial Evaluation and Low-Cost Hardware Validation",
    authors: "Al Jabid, Md. Mahbubul Islam, S. Makilenov, Nadezhda Kunicina",
    venue:
      "Inventions (MDPI) · Special Issue “Engineering a Secure Tomorrow: Advancements in Cybersecurity”",
    year: "In press",
    type: "Journal Article",
    note: "Accepted for publication. The online version is forthcoming. I am a co-corresponding author.",
    tags: ["Cybersecurity", "Digital Twins", "Adversarial Evaluation"],
    highlights: ["Detecting Falsified Telemetry", "Adversarial Evaluation", "Low-Cost Hardware Validation"],
  },
  {
    title:
      "Multimodal Ultrasound and Clinical Data for Pediatric Appendicitis: Evaluating Label-Construction Circularity in the Regensburg Benchmark",
    authors: "Md. Mahbubul Islam, Ainur Yerkos, Zholdas Buribayev",
    venue: "medRxiv · version 2, December 2026",
    year: "2026",
    abstract:
      // Verbatim abstract of medRxiv version 2 (20 Dec 2026).
      "Doctors rarely diagnose appendicitis in a child from a single source of evidence. We asked whether a computer model, too, does better when it weighs ultrasound images and clinical data together, and whether the near-perfect results already reported on the same public benchmark can be trusted. Using 1721 images from 578 children in the Regensburg Pediatric Appendicitis Dataset, we built a multimodal model that needs no radiologists’ findings. We removed the clinical scores that had helped to create the labels and erased the measurements printed on the images. In repeated cross-validation, our first model reached an area under the ROC curve (AUC) of 0.864. A stronger version, developed post hoc, reached 0.886, higher than clinical data (0.850, p = 4.0 × 10⁻⁵) or images alone (0.798, p = 4.0 × 10⁻⁹). On 116 held-out patients it reached 0.851, where the gain over clinical data was not significant. The higher scores in earlier work need a second look. For children managed without surgery, the label was itself derived from appendix diameter, which is then given to the model as an input: a form of label leakage. Without diameter, a model of radiologist findings fell from 0.928 to 0.784, and the loss was more than twice as large where the rule had made the label as where histology had. Images and clinical data are stronger together than apart, but confirmation in other hospitals is still needed.",
    tags: ["Multimodal AI", "Pediatric Ultrasound", "Benchmark Validity"],
    doi: "10.64898/2026.09.30.26364432",
    link: "https://doi.org/10.64898/2026.09.30.26364432",
    type: "Preprint",
    highlights: [
      "Label-Construction Circularity",
      "needs no radiologists’ findings",
      "reached 0.886",
      "a form of label leakage",
      "fell from 0.928 to 0.784",
    ],
  },
  {
    title:
      "Recent Advancements in Electronic Nose Systems and AI-Driven Diagnostics for Cancer Volatilomics: Current Status and Clinical Challenges",
    authors: "Md. Mahbubul Islam, Ainur Yerkos, Zholdas Buribayev",
    venue: "Preprints.org (MDPI)",
    year: "2026",
    abstract:
      "A review of Electronic Nose (E-nose) sensor technologies for non-invasive cancer detection via volatile organic compounds. It covers sensor types (metal oxide semiconductor, conducting polymer, quartz crystal microbalance, surface acoustic wave, colorimetric, electrochemical), the biological basis of VOC production, and how machine learning and deep learning are used for preprocessing, feature extraction, and classification, with case studies in lung, breast, and kidney cancer.",
    tags: ["Cancer Diagnostics", "Electronic Nose", "Review"],
    doi: "10.20944/preprints202609.1158.v1",
    link: "https://doi.org/10.20944/preprints202609.1158.v1",
    type: "Preprint",
    highlights: [
      "AI-Driven Diagnostics",
      "non-invasive cancer detection",
      "volatile organic compounds",
      "machine learning and deep learning",
      "lung, breast, and kidney cancer",
    ],
  },
];

/** Submitted manuscripts, kept apart from the publications above because
 * none has been accepted yet. Order and wording follow the CV. */
export const underReview: { title: string; authors: string; venue: string; status: string; code?: string }[] = [
  {
    title: "Stretching Limited Budgets for Safe Drinking Water: Adaptive Arsenic Testing of Tube Wells in Bangladesh",
    authors: "Md. Mahbubul Islam, Ainur Yerkos, Nadezhda Kunicina",
    venue: "Sustainability (MDPI)",
    status: "Under review · submitted 3 Dec 2026",
    code: "https://github.com/Islam-DS/arsenic-adaptive-testing",
  },
  {
    title: "Context-Matched Rotation-Equivariant Networks for Dense Gland-Orientation Estimation in Histopathology Images",
    authors: "Md. Mahbubul Islam",
    venue: "Machine Vision and Applications (Springer Nature)",
    status: "With the editor · submitted 9 Dec 2026",
    code: "https://github.com/Islam-DS/nematic-orientation-histopathology",
  },
  {
    title: "Can Machines Tell That a Paper Has Been Retracted? PubMed as a Test Case, and Why It Matters for AI Evidence Tools",
    authors: "Md. Mahbubul Islam",
    venue: "Insights: the UKSG journal",
    status: "Under review",
    code: "https://github.com/Islam-DS/retractionbench",
  },
];
