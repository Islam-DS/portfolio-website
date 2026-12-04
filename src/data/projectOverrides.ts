import { Project } from "@/data/projects";

/**
 * Manual enrichment for specific GitHub repos, keyed by exact repo name.
 * Anything not listed here still shows up automatically (repo description,
 * language, stars) as long as it's tagged "portfolio" on GitHub — this map
 * only exists to layer curated descriptions/images/demos on top.
 */
export const projectOverrides: Record<string, Partial<Project>> = {
  retractionbench: {
    title: "RetractionBench: Retracted Evidence in Medical RAG",
    description:
      "Tests whether retrieval-augmented LLMs handle retracted medical evidence: 28 items screened from 71,540 records, 900 responses (3 models × 4 conditions × 3 seeds), blind hand labels, and pre-registered analyses. Even with the retraction notice in context, answers cited the retracted source in 166 of 209 responses (79%), and only 40 of 100 hand-labelled answers were correct.",
    tags: ["LLM Evaluation", "RAG", "Research Integrity"],
    language: "Python",
    image: "/images/projects/retractionbench-failure-cascade.png",
    imageAlt:
      "Forest plot of RetractionBench results with 95% intervals: retraction tagging gaps in PubMed, retrieval of notices and replacement evidence, and how often models cited the retracted source or answered correctly",
    stat: "79% Still Cited the Retraction",
  },
  "Med_AI-bias-audit": {
    title: "Subgroup Bias & Failure-Mode Audit of a Chest X-ray Classifier",
    description:
      "Trained a ConvNeXt-Tiny multi-label classifier on NIH ChestX-ray14, then audited where it fails rather than stopping at overall accuracy. It found 14 statistically significant subgroup AUROC gaps found across sex, age, and imaging view (e.g. Pneumothorax: 0.831 AUROC on PA view vs 0.680 on AP, p=0.002), with Equalized Odds fairness gaps, post-hoc calibration (temperature scaling), and Captum saliency maps explaining why. Archived on Zenodo (DOI 10.5281/zenodo.21753602).",
    tags: ["Fairness Audit", "Explainable AI", "Chest X-ray"],
    language: "Python",
    featured: true,
    image: "/images/projects/bias-audit-auroc-view-position.png",
    imageAlt:
      "Bar chart of AUROC by imaging view position (PA vs AP) across five chest X-ray findings, showing significant subgroup performance gaps",
    stat: "14 Subgroup AUROC Gaps Found",
    pipeline: [
      { icon: "scan", label: "Train Classifier", detail: "ConvNeXt-Tiny on NIH ChestX-ray14, 14 findings" },
      { icon: "users", label: "Audit Subgroups", detail: "14 significant AUROC gaps by sex, age, view" },
      { icon: "scale", label: "Fairness + Calibration", detail: "Equalized Odds gaps, temperature scaling" },
      { icon: "eye", label: "Explain", detail: "Captum saliency maps for each failure mode" },
    ],
  },
  "pediatric-appendicitis-multimodal-ai": {
    title: "Pediatric Appendicitis Multimodal AI",
    description:
      "Leakage-aware multimodal machine learning framework integrating clinical assessment, laboratory biomarkers, and ultrasound imaging for pediatric appendicitis diagnosis. The multimodal fusion model reached AUC 0.896, outperforming clinical-only (0.849) and image-only (0.756) baselines, with patient-level leakage prevention, calibration analysis, and decision curve analysis. Co-authored with Ainur Yerkos and Zhandos Buribayev.",
    tags: ["Multimodal AI", "Medical AI", "Clinical ML"],
    language: "Jupyter Notebook",
    image: "/images/projects/pediatric-appendicitis-roc.png",
    imageAlt:
      "ROC and precision-recall curves comparing clinical, image-only, and multimodal models for pediatric appendicitis diagnosis",
    stat: "0.896 AUC, Multimodal Fusion",
  },
  "brca-singlecell-pam50": {
    title: "Single-Cell Breast Cancer PAM50 Subtype Classifier",
    description:
      "Predicts clinically important breast cancer molecular subtypes (Luminal A/B, HER2-enriched, Basal-like) from single-cell gene expression using a public epithelial cell atlas and an interpretable multiclass logistic regression model.",
    tags: ["Oncology AI", "Single-Cell", "Interpretable ML"],
    language: "Jupyter Notebook",
    image: "/images/projects/brca-pam50-umap.png",
    imageAlt: "UMAP projection of single-cell breast cancer data colored by predicted PAM50 molecular subtype",
    stat: "4 Molecular Subtypes Classified",
  },
  "EduMind-Sentinel": {
    title: "EduMind Sentinel",
    description:
      "AI-powered student wellness platform that identifies emotional wellness risk patterns from behavioral, academic, and lifestyle indicators, with an explainable AI dashboard and crisis-support resources. Deployed as a live application.",
    tags: ["Explainable AI", "Wellness Tech", "Streamlit"],
    demo: "https://edumind-sentinel-gvozxzoxwwxiujuyzrl3wk.streamlit.app/",
    language: "Python",
    image: "/images/projects/edumind-sentinel-homepage.png",
    imageAlt: "Homepage screenshot of the deployed EduMind Sentinel student wellness application",
  },
  GeneCpGFinder: {
    title: "GeneCpGFinder",
    description:
      "An R package for instant lookup across 78,656 human genes from a local ENSEMBL BioMart database, with a pre-curated cancer-gene list. No internet connection is needed after install.",
    tags: ["R Package", "Bioinformatics", "Genomics"],
    language: "R",
    codeDemo: {
      command: 'fast_gene_search("TP53")',
      output:
        "FAST: Found in DATABASE - TP53\nhgnc_symbol  chromosome_name  start_position  end_position\nTP53         chr17            7661779         7687546",
    },
  },
  Heart_Disease_Data: {
    title: "Heart Disease Detection",
    description:
      "Classical machine learning on the UCI heart-disease dataset (303 patients, 13 clinical features). Logistic Regression and Random Forest compared on accuracy, precision, recall, and F1. Random Forest reached 82.0% accuracy and 0.853 F1 on the held-out test set.",
    tags: ["Classical ML", "Healthcare", "Classification"],
    language: "Jupyter Notebook",
    image: "/images/projects/heart-disease-confusion-matrix.png",
    imageAlt: "Confusion matrix for the Random Forest heart disease classifier",
  },
  Parkinson_Disease: {
    title: "Parkinson's Disease Detection",
    description:
      "Detects Parkinson's disease from biomedical voice measurements (UCI dataset, 195 samples). A linear SVM reached 94.9% accuracy and 0.967 F1 on the held-out test set, missing zero Parkinson's cases.",
    tags: ["Classical ML", "Healthcare", "Voice Analysis"],
    language: "Jupyter Notebook",
    image: "/images/projects/parkinson-confusion-matrix.png",
    imageAlt: "Confusion matrix for the linear SVM Parkinson's disease classifier",
  },
  Genotype_Data_Analysis: {
    title: "Epigenetic Age Prediction from Breast Cancer DNA Methylation",
    description:
      "Predicts patient age at diagnosis from DNA methylation (CpG beta values) and clinical metadata in TCGA breast cancer samples, using regularized regression to reduce high-dimensional methylation data to a predictive subset (R² = 0.871). It is an epigenetic-clock approach relevant to aging and cancer research.",
    tags: ["Epigenetics", "DNA Methylation", "TCGA"],
    language: "Jupyter Notebook",
    image: "/images/projects/epigenetic-age-prediction.png",
    imageAlt: "Scatter plot of actual versus predicted DNA methylation age with regression fit, R squared 0.871",
  },
  OpenClock: {
    title: "OpenClock",
    description:
      "An open-source biological age estimator that shows its work: computes DNA-methylation age three published ways (Horvath, Hannum, DNAmPhenoAge), cross-checked through two independent open-source libraries (pyaging and biolearn), with each clock's own measured bias reported against two public validation cohorts (1,388 people total) instead of a single black-box number.",
    tags: ["Epigenetics", "DNA Methylation", "Open Source"],
    language: "Python",
    image: "/images/projects/openclock-result-ui.png",
    imageAlt: "OpenClock results screen showing Horvath, Hannum, and DNAmPhenoAge age estimates cross-checked between two independent libraries, each with its own known bias noted",
    stat: "2 Validation Cohorts, 1,388 People",
  },
  "Deconvolution-review": {
    title: "Cell-Type Deconvolution: A Bibliometric Review",
    description:
      "A reproducible bibliometric review of methods that estimate cell-type proportions from bulk RNA and DNA-methylation data. 1,465 Scopus records were screened with written rules and checked by a blind audit, leaving 960 studies from 2010 to 2026. Publications grew about 29% a year from 2015 to 2025, but only 118 of the 960 propose new methods and 18 are benchmarks. RNA and DNA-methylation research form two largely separate keyword communities. Every reference is checked against Crossref before it is cited.",
    tags: ["Bibliometrics", "DNA Methylation", "Transcriptomics"],
    language: "Python",
    image: "/images/projects/deconvolution-review-annual.png",
    imageAlt:
      "Stacked bar chart of deconvolution studies per year from 2010 to 2026, split into RNA, DNA methylation, both, and unclassified, rising to about 160 records a year",
    stat: "960 Studies Reviewed",
  },
  "topognn-tnbc-recurrence": {
    title: "Topology-Augmented Graph Learning of TME Niches for TNBC Recurrence",
    description:
      "A pre-registered, externally-validated study testing whether the spatial and topological organization of the tumor microenvironment improves triple-negative breast cancer recurrence prediction beyond cellular niche composition alone, benchmarked against the QUICHE spatial-niche baseline under a leakage-controlled protocol. Across 313 + 142 patients, topology added no gain over QUICHE niches (C-index 0.535 vs 0.511, p = 0.436), reported as a pre-registered null result.",
    tags: ["Spatial Biology", "Graph Learning", "Oncology"],
    language: "Python",
    image: "/images/projects/topognn-spatial-organization.png",
    imageAlt: "Two tumor microenvironments with the same cell types and numbers but different spatial organization, illustrating the project's central question of whether spatial arrangement carries independent prognostic signal",
    stat: "Pre-Registered Null Result",
  },
  "nematic-orientation-histopathology": {
    title: "Anatomically Supervised Orientation-Tensor Learning in Histopathology",
    description:
      "A D8-equivariant network trained to predict glandular orientation in histopathology as a rank-2 nematic (Q-tensor) field, tested against a prospectively frozen evaluation protocol. Reports a negative/inconclusive result: the anatomical reference was not recovered, a finding that held up across five random seeds, a patient-disjoint split, five rotation-consistency metrics, and an external cross-dataset evaluation. Submitted to Symmetry (MDPI).",
    tags: ["Equivariant Networks", "Computational Pathology", "Negative Result"],
    language: "Python",
    image: "/images/projects/nematic-pipeline-figure1.png",
    imageAlt: "Pipeline diagram from H&E histology image through gland segmentation, principal orientation, rank-2 tensor target, and D8-equivariant CNN, to predicted tensor and validation",
    stat: "Negative Result, Held Across 5 Seeds",
  },
};
