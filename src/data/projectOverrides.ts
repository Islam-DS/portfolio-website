import { Project } from "@/data/projects";

/**
 * Manual enrichment for specific GitHub repos, keyed by exact repo name.
 * Anything not listed here still shows up automatically (repo description,
 * language, stars) as long as it's tagged "portfolio" on GitHub — this map
 * only exists to layer curated descriptions/images/demos on top.
 */
export const projectOverrides: Record<string, Partial<Project>> = {
  retractionbench: {
    title: "RetractionBench: Superseded-Evidence Handling in Medical RAG",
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
      "Trained a ConvNeXt-Tiny multi-label classifier on NIH ChestX-ray14, then audited where it fails rather than stopping at overall accuracy. It found 14 reliable, statistically significant subgroup AUROC gaps across sex, age, and imaging view (e.g. Pneumothorax: 0.831 AUROC on PA view vs 0.680 on AP, p=0.002), with Equalized Odds fairness gaps, post-hoc calibration (temperature scaling), and Captum saliency maps explaining why. Archived on Zenodo (DOI 10.5281/zenodo.21753602).",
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
    title: "Pediatric Appendicitis: Multimodal AI and Label Circularity",
    description:
      "A model that fuses ultrasound images (BiomedCLIP embeddings) with clinical and laboratory data on the public Regensburg pediatric appendicitis dataset reached a pooled AUC of 0.894, significantly above image-only (0.789) and clinical-only (0.855) models. Radiologist-recorded findings looked even better (0.935), but the dataset labels some patients using appendix diameter, one of those same findings. Without it, that model dropped to 0.790 while the multimodal model held at 0.890. A second leak sits in the images: 137 of 578 patients have caliper measurements burned into their ultrasound. Preprint on medRxiv, with Ainur Yerkos and Zholdas Buribayev.",
    tags: ["Multimodal AI", "Benchmark Validity", "Pediatric Ultrasound"],
    language: "Jupyter Notebook",
    image: "/images/projects/pediatric-appendicitis-circularity.png",
    imageAlt:
      "Diagram of the label rule for conservatively managed patients: appendix diameter feeds the radiologist-findings model, whose AUC falls from 0.934 to 0.790 when it is removed, while removing the Alvarado and PAS scores moves the multimodal AUC only from 0.894 to 0.890",
    stat: "0.894 Pooled AUC, Multimodal",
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
    title: "GeneCpGFinder: From a Gene to a DNA-Methylation Assay",
    description:
      "An R package and web app that takes a human gene or a cancer type all the way to a validated DNA-methylation assay. It reports tumour-vs-normal methylation for every 450K probe in 33 TCGA cancers (8,562 tumour and 749 normal samples), searches the genome for biomarkers with filters for blood background (liquid biopsy) and cancer-type specificity, builds marker panels, and designs MSP, qMSP and bisulfite-sequencing primers checked for primer-dimers, common SNPs and genome-wide specificity. Top TCGA markers held up in independent GEO cohorts (median AUC 0.951 in colorectal, 0.928 in prostate), and 19 of 21 markers used in clinical assays were recovered.",
    tags: ["R Package", "DNA Methylation", "Liquid Biopsy"],
    language: "R",
    image: "/images/projects/genecpgfinder-geo-validation.png",
    imageAlt:
      "Box plot of AUC in an independent colorectal cohort (GSE48684): random promoter probes centre near 0.5, while the top 50 TCGA markers and markers for early lesions sit near 0.95",
    stat: "0.951 Median AUC in Independent Cohort",
    codeDemo: {
      command: 'promoter_methylation(c("GSTP1", "APC"), cancer = "PRAD")',
      output:
        "   gene cancer            call n_hyper best_auc\n1 GSTP1   PRAD hypermethylated       3    0.937\n2   APC   PRAD hypermethylated      15    0.922",
    },
  },
  "arsenic-adaptive-testing": {
    title: "Learning Where to Test: Adaptive Arsenic Testing of Tube Wells",
    description:
      "Arsenic-safe drinking water in Bangladesh depends on testing tube wells again and again, on limited budgets. This study replays testing campaigns, with walking time and field-kit error, on two surveys from Araihazar (6,595 and 46,976 wells). A policy that picks each next well by its expected gain per minute, updating a Gaussian-process arsenic map after every result, protected 61% and 53% more exposed households than door-to-door testing for the same effort, and cut the simulated cost per person protected from about US$0.6 to US$0.4. Under review at Sustainability (MDPI), with Ainur Yerkos and Nadezhda Kunicina.",
    tags: ["Public Health", "Gaussian Process", "Adaptive Sampling"],
    language: "Python",
    image: "/images/projects/arsenic-protected-households.png",
    imageAlt:
      "Line charts of exposed households protected over 20 field-team days: the Gaussian-process learning policy rises above the adaptive, static depth and door-to-door plans, close to the perfect-knowledge oracle",
    stat: "61% More Households Protected",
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
    title: "From Equivariance to Nematic Order in Histopathology",
    description:
      "A D8-equivariant network trained to predict glandular orientation in histopathology as a rank-2 nematic (Q-tensor) field, tested against a prospectively frozen evaluation protocol. Reports a negative/inconclusive result: the anatomical reference was not recovered, a finding that held up across five random seeds, a patient-disjoint split, five rotation-consistency metrics, and an external cross-dataset evaluation. A related manuscript has been submitted to Machine Vision and Applications (Springer Nature).",
    tags: ["Equivariant Networks", "Computational Pathology", "Negative Result"],
    language: "Python",
    image: "/images/projects/nematic-pipeline-figure1.png",
    imageAlt: "Pipeline diagram from H&E histology image through gland segmentation, principal orientation, rank-2 tensor target, and D8-equivariant CNN, to predicted tensor and validation",
    stat: "Negative Result, Held Across 5 Seeds",
  },
};
