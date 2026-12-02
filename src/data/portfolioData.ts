import { FeaturedProject, BootcampCategory, MoMAEraData, MovementDeviation, LostPotentialArtist } from '../types';

export const PERSONAL_INFO = {
  name: 'Didem Arslan Yenihayat',
  tagline: 'I look for the pattern before I look for the proof — then I build the thing that makes it visible.',
  aboutParagraphs: [
    'That curiosity started early — in books, long before I had a name for it. Later, as a chemical engineer, I found it again in the lab: small moments that were always saying something.',
    'Eventually I carried that same instinct into a richer field — numbers and data. I believe numbers tell a story, if you\'re paying attention — and revealing it is the part I actually love.',
  ],
  contactEmail: 'didemmrsln@gmail.com',
  profilePhotoUrl: '/profile_photo_optimized.jpg',
  links: {
    email: 'didemmrsln@gmail.com',
    github: 'https://github.com/didemmrsln',
    githubProject: 'https://github.com/didemmrsln/moma_capstone',
    linkedin: 'https://www.linkedin.com/in/didem-arslan-yenihayat-24303688',
  },
};

export const MOMA_OVERVIEW = {
  title: 'The Recognition Lag',
  subtitle: 'Who Gets Recognized, and When?',
  author: 'Didem Arslan Yenihayat',
  bootcamp: 'Workintech Data Science Bootcamp — Capstone Project',
  totalArtworks: 160699,
  totalArtists: 15932,
  medianAcquisitionLag: 21,
  bulkGiftYears: '1960s: large bulk gift years (1964, 1968)',
  methodologyStack: 'BigQuery + dbt + Python + Wikidata (SPARQL, CC0)',
  tests: 'Mann-Whitney U (α=0.05), Pearson correlation, lag-1 autocorrelation (r=0.855), Log-linear regression',
};

export const MOMA_DECADE_ACQUISITIONS: { decade: string; works: number | string; note: string }[] = [
  { decade: '1920s', works: 9, note: 'Founding decade — earliest catalogued acquisitions' },
  { decade: '1930s', works: 1799, note: 'Early institutional collection' },
  { decade: '1940s', works: 7418, note: 'Wartime acquisitions' },
  { decade: '1950s', works: 6315, note: 'Post-war expansion' },
  { decade: '1960s', works: 43107, note: 'Bulk gift peaks (1964, 1968: ~43,107 works)' },
  { decade: '1970s', works: 13459, note: 'Canon consolidation' },
  { decade: '1980s', works: 10157, note: 'Institutional stabilization' },
  { decade: '1990s', works: 11547, note: 'Contemporary pivot' },
  { decade: '2000s', works: 23959, note: 'Second major expansion wave' },
  { decade: '2010s', works: 25034, note: 'Global & pluralist acquisitions' },
  { decade: '2020s', works: 8348, note: 'Current ongoing cataloging' },
];

export const MOMA_ERA_DATA: MoMAEraData[] = [
  {
    era: '1950 — 1970 (Post-War Canon)',
    period: '1950-1970',
    totalWorks: 49100,
    femaleLag: 39,
    maleLag: 11,
    nonWesternLag: 39,
    westernLag: 11,
    lagGapClosed: false,
    pValueText: 'p < 0.001',
    notableInsight: 'Extreme institutional delay for female and non-Western artists (median 39-year wait vs. 11 years for Western males).',
  },
  {
    era: '1970 — 1990 (Institutional Pivot)',
    period: '1970-1990',
    totalWorks: 23250,
    femaleLag: 27,
    maleLag: 18,
    nonWesternLag: 33,
    westernLag: 15,
    lagGapClosed: false,
    pValueText: 'p < 0.001',
    notableInsight: 'Lag gap began narrowing as contemporary collecting accelerated, but geographic and gender disparities remained statistically significant.',
  },
  {
    era: '1990 — 2010 (Modern Contemporary Era)',
    period: '1990-2010',
    totalWorks: 40100,
    femaleLag: 5,
    maleLag: 5,
    nonWesternLag: 9,
    westernLag: 4,
    lagGapClosed: true,
    pValueText: 'p = 0.418 (Gender Closed) / p < 0.001 (Geography Persists)',
    notableInsight: 'The gender lag gap completely closed (p=0.418), though geographic delay persisted (p<0.001). Artwork-count parity remains ~80 years away.',
  },
];

export const MOMA_MOVEMENT_DEVIATIONS: MovementDeviation[] = [
  // Fast-tracked (negative deviation in years)
  { name: 'Expressionism', deviationYears: -19.3, category: 'fast-tracked' },
  { name: 'Neues Bauen', deviationYears: -15.8, category: 'fast-tracked' },
  { name: 'Symbolism', deviationYears: -14.0, category: 'fast-tracked' },
  { name: 'Orientalism', deviationYears: -12.2, category: 'fast-tracked' },
  { name: 'Modernism', deviationYears: -10.7, category: 'fast-tracked' },
  { name: 'Surrealism', deviationYears: -3.2, category: 'fast-tracked' },

  // Overlooked / Catch-up (positive deviation in years)
  { name: 'Art Nouveau', deviationYears: 1.8, category: 'overlooked-catchup' },
  { name: 'Abstract Expressionism', deviationYears: 2.1, category: 'overlooked-catchup' },
  { name: 'Romanticism', deviationYears: 2.3, category: 'overlooked-catchup' },
  { name: 'Rococo', deviationYears: 5.7, category: 'overlooked-catchup' },
  { name: 'Contemporary Art', deviationYears: 7.8, category: 'overlooked-catchup' },
  { name: 'Abstract Art', deviationYears: 11.6, category: 'overlooked-catchup' },
  { name: 'Feminist Art', deviationYears: 11.8, category: 'overlooked-catchup' },
  { name: 'Literary Realism', deviationYears: 13.5, category: 'overlooked-catchup' },
  { name: 'Minimalism', deviationYears: 18.5, category: 'overlooked-catchup' },
];

export const MOMA_CORRELATION_WEIGHTS = [
  { era: '1940-1970', r: -0.64, direction: 'neg', label: 'Favored own contemporaries; negative correlation with historical weight' },
  { era: '1970-2000', r: 0.14, direction: 'pos', label: 'Transitional rebalancing period' },
  { era: '2000-2030', r: 0.73, direction: 'pos', label: 'Active institutional catch-up on previously overlooked movements' },
];

export const MOMA_LOST_POTENTIAL_REGRESSION = {
  model: 'Log-linear regression on first 8 career years',
  rSquared: 0.705,
  sampleSize: 5656,
  pacePredictabilityR: 0.855,
  caseStudies: [
    {
      name: 'Keith Haring',
      actual: 49,
      predicted: 48.8,
      delta: -0.2,
      evaluation: 'Near-perfect match with log-linear model projection',
    },
    {
      name: 'Jean-Michel Basquiat',
      actual: 12,
      predicted: 17.0,
      delta: 5.0,
      evaluation: 'Lost potential: career cut short at model threshold (+5 predicted works)',
    },
  ],
};

export const MOMA_LOST_POTENTIAL_TOP10: LostPotentialArtist[] = [
  { name: 'Gordon Matta-Clark', lostPotential: 42.3, lifespan: '1943–1978 (Age 35)' },
  { name: 'Rudolf Schwarzkogler', lostPotential: 34.3, lifespan: '1940–1969 (Age 28)' },
  { name: 'Alberto Greco', lostPotential: 30.1, lifespan: '1931–1965 (Age 34)' },
  { name: 'Robert Smithson', lostPotential: 24.3, lifespan: '1938–1973 (Age 35)' },
  { name: 'Alfred Jarry', lostPotential: 20.8, lifespan: '1873–1907 (Age 34)' },
  { name: 'Robert Adamson', lostPotential: 18.6, lifespan: '1821–1848 (Age 27)' },
  { name: 'John B. Greene', lostPotential: 18.1, lifespan: '1832–1856 (Age 24)' },
  { name: 'Blinky Palermo', lostPotential: 17.0, lifespan: '1943–1977 (Age 33)' },
  { name: 'Wilhelm Lehmbruck', lostPotential: 16.5, lifespan: '1881–1919 (Age 38)' },
  { name: 'Felix Gonzalez-Torres', lostPotential: 16.0, lifespan: '1957–1996 (Age 38)' },
];

export const WORKINTECH_CERTIFICATE = {
  label: 'Workintech Data Analyst Certificate',
  issuer: 'Workintech',
  verificationUrl: 'https://certopus.com/c/4be71fb9ea2947689d58a3730ab895e4',
};

export const CERTIFICATES = [
  {
    title: 'Data Scientist AI (960-hour program)',
    issuer: 'Workintech',
    pdfUrl: '/Certificate_Workintech_Data_Scientist_AI.pdf',
    verifyUrl: 'https://certopus.com/c/a0c43d2c27ef444c9b0a3d3c0a9831a2',
  },
  {
    title: 'Data Analyst (432-hour program)',
    issuer: 'Workintech',
    pdfUrl: '/Certificate_Workintech_Data_Analyst.pdf',
    verifyUrl: 'https://certopus.com/c/4be71fb9ea2947689d58a3730ab895e4',
  },
  {
    title: 'Claude 101',
    issuer: 'Anthropic',
    pdfUrl: '/Certificate_Claude_101.pdf',
    verifyUrl: 'https://verify.skilljar.com/c/rsr7ykg4ain8',
  },
  {
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    pdfUrl: '/Certificate_Claude_Code_101.pdf',
    verifyUrl: 'https://verify.skilljar.com/c/a6xeexg3v74u',
  },
  {
    title: 'AI for Research and Insights',
    issuer: 'Google, via Coursera',
    pdfUrl: '/Certificate_Google_AI_for_Research_and_Insights.pdf',
    verifyUrl: 'https://coursera.org/verify/FMK3KZP10AH7',
  },
  {
    title: 'Google AI Essentials',
    issuer: 'Google, via Coursera — 5-course Specialization',
    pdfUrl: '/Certificate_Google_AI_Essentials.pdf',
    verifyUrl: 'https://coursera.org/verify/specialization/POHW1O79N1L4',
  },
  {
    title: 'Intro to Generative AI Course',
    issuer: 'Codecademy',
    pdfUrl: '/Certificate_Codecademy_Intro_to_Generative_AI.pdf',
    verifyUrl: 'https://www.codecademy.com/profiles/didemmrsln/certificates/28ccb695c353465a8785a036ad32d3b9',
  },
  {
    title: 'Learn SQL Course',
    issuer: 'Codecademy',
    pdfUrl: '/Certificate_Codecademy_Learn_SQL.pdf',
    verifyUrl: 'https://www.codecademy.com/profiles/didemmrsln/certificates/042a4e5884e3eb6ea1f2a12be6abb851',
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'recognition-lag',
    catalogNo: 'No. 01 / CAPSTONE STUDY',
    title: 'The Recognition Lag',
    subtitle: 'Who Gets Recognized, and When?',
    status: 'Complete',
    description:
      "A data study of MoMA's acquisition patterns across 160,699 cataloged artworks and 15,932 artists. This capstone investigation explores \"acquisition lag\" (the time elapsed between artwork creation and collection entry), testing gender (H1), geography (H2), artistic movements (H3), and collection pace predictability (H4) against rigorous statistical significance (Mann-Whitney U, Pearson correlation, and log-linear regression).",
    tags: ['BigQuery', 'dbt', 'Python', 'Wikidata SPARQL', 'Statistical Testing', 'Log-Linear Regression'],
    links: [
      { 
        label: 'Methodology Report (PDF)', 
        url: '/MoMA_Capstone_Report_EN.pdf', 
        type: 'report', 
        format: 'PDF',
        description: 'Complete capstone report with methodology, formulas, hypothesis tests & robustness checks',
        isPlaceholder: false 
      },
      { 
        label: 'Presentation Slides (PDF)', 
        url: '/MoMA_Capstone_Presentation_EN.pdf', 
        type: 'presentation', 
        format: 'PDF',
        description: 'English presentation slide deck detailing the research questions, findings & models',
        isPlaceholder: false 
      },
      { 
        label: 'View Dashboard (Looker Studio)', 
        url: 'https://datastudio.google.com/reporting/a1599e07-6755-49e3-8e67-4b60500d3114', 
        type: 'dashboard', 
        format: 'WEB',
        description: 'Interactive Google Looker Studio dashboard with public viewer access',
        isPlaceholder: false 
      },
      { 
        label: 'Watch Video Summary (AI-narrated, NotebookLM)', 
        url: 'https://drive.google.com/file/d/1ajOTI4usEU5237Vu3-4RtvExgalb5sj_/view?usp=share_link', 
        type: 'video', 
        format: 'VIDEO',
        description: 'AI-narrated video summary generated by Google NotebookLM from source research documents',
        isPlaceholder: false 
      },
      { 
        label: 'View Code (GitHub)', 
        url: 'https://github.com/didemmrsln/moma_capstone', 
        type: 'github', 
        format: 'CODE',
        description: 'SQL staging models, layered dbt transformation models, and Python statistical notebooks',
        isPlaceholder: false 
      },
    ],
    layoutSpan: 'hero-gallery',
    visualType: 'moma-topology',
    interactiveAvailable: true,
    keyFindings: [
      {
        label: 'Collection Scope',
        value: '160,699',
        subtext: 'Cataloged artworks & 15,932 artists analyzed',
      },
      {
        label: 'Acquisition Lag',
        value: '21 Years',
        subtext: 'Overall median delay from creation to accession',
      },
      {
        label: 'Gender Lag Gap',
        value: 'Closed (p=0.418)',
        subtext: 'Eliminated by 1990–2010 (count parity ~2097)',
      },
      {
        label: 'Lost Potential Model',
        value: 'R² = 0.705',
        subtext: 'Log-linear regression on 8-year early career',
      },
    ],
  },
  {
    id: 'dose-of-reality',
    catalogNo: 'No. 02 / CAPSTONE STUDY',
    title: 'Dose of Reality',
    subtitle: 'Overlap Deceives, Exceedance Is Real',
    status: 'Complete',
    description:
      "A population-level study of U.S. dietary supplement use, 1999–2023. When people take several supplements at once, the same ingredient can appear in more than one product. Using CDC NHANES (63,537 adults, 10 survey blocks) and NIH Tolerable Upper Intake Levels (UL), it measures how often that overlap happens and how often labelled daily doses add up past the UL for five ingredients: vitamin D, iron, magnesium, niacin and zinc. It describes behaviour and trends; it is not health advice.",
    tags: ['NHANES', 'BigQuery', 'dbt', 'Python', 'Survey-Weighted Statistics', 'Public Health Data'],
    links: [
      {
        label: 'Live Dashboard',
        url: 'https://didemmrsln.github.io/dose-of-reality/research_dashboard.html',
        type: 'dashboard',
        format: 'WEB',
        description: 'Interactive dashboard: trends, overlap and UL exceedance by ingredient and group',
        isPlaceholder: false,
      },
      {
        label: 'Interactive Presentation',
        url: 'https://didemmrsln.github.io/dose-of-reality/Dose_of_Reality_Presentation_Interactive.html',
        type: 'presentation',
        format: 'WEB',
        description: 'Interactive web presentation walking through the study data and findings',
        isPlaceholder: false,
      },
      {
        label: 'Watch Short Video Summary',
        url: 'https://drive.google.com/file/d/1LqJfdmkwRhOHz_c-tnKxHPVQXlkRjdu1/view?usp=sharing',
        type: 'video',
        format: 'VIDEO',
        description: 'Short video summary of the study',
        isPlaceholder: false,
      },
      {
        label: 'Watch Full Video Walkthrough',
        url: 'https://drive.google.com/file/d/1Z5HWV5hL4EWjhWQmNzli-MpTeW8JHVD-/view?usp=sharing',
        type: 'video',
        format: 'VIDEO',
        description: 'Full walkthrough with captions',
        isPlaceholder: false,
      },
      {
        label: 'Methodology Report (PDF)',
        url: '/Dose_of_Reality_Report_EN.pdf',
        type: 'report',
        format: 'PDF',
        description: 'Complete capstone report with methodology, survey weighting, and limitations',
        isPlaceholder: false,
      },
      {
        label: 'View Code (GitHub)',
        url: 'https://github.com/didemmrsln/dose-of-reality',
        type: 'github',
        format: 'CODE',
        description: 'BigQuery/dbt ELT pipeline and Python survey-weighted analysis notebooks',
        isPlaceholder: false,
      },
    ],
    layoutSpan: 'hero-gallery',
    visualType: 'dose-reality',
    interactiveAvailable: true,
    keyFindings: [
      {
        label: 'Adults studied',
        value: '63,537',
        subtext: 'Across 10 CDC NHANES survey blocks (1999–2023)',
      },
      {
        label: 'Any supplement use, 2021–23',
        value: '60.2%',
        subtext: 'Up from 52.0% of U.S. adults in 1999–2002',
      },
      {
        label: 'Above a UL (users)',
        value: '31.7%',
        subtext: 'Supplement users above a UL for at least one of the five ingredients',
      },
      {
        label: 'Above a UL: 1 product vs several',
        value: '11.2% → 46%',
        subtext: 'Single-product users vs. multi-product users (2021–23)',
      },
    ],
  },
  {
    id: 'reading-the-green-line',
    catalogNo: 'No. 03 / IN PROGRESS',
    title: 'Reading the Green Line',
    subtitle: 'Tracking Climate Pledges vs. Empirical Trajectories',
    status: 'In Progress',
    description:
      'Tracking national and EU sustainability pledges against actual emissions progress, projecting whether 2030 net-zero targets will be met on current industrial trajectories.',
    tags: ['Python', 'BigQuery', 'Predictive Modeling', 'Climate Analytics'],
    links: [
      { label: 'Methodology Framework', url: '#', type: 'report', format: 'PDF', isPlaceholder: true },
    ],
    layoutSpan: 'wide-landscape',
    visualType: 'green-line',
    interactiveAvailable: false,
  },
  {
    id: 'brick-by-brick',
    catalogNo: 'No. 04 / IN PROGRESS',
    title: 'Brick by Brick',
    subtitle: 'LEGO Set Complexity, Color & Commercial Lifespan',
    status: 'In Progress',
    description: 'A data investigation into how LEGO set complexity, color palettes, and commercial lifespan have evolved over time — and how these factors predict pricing and set success. Built on the Rebrickable dataset, enriched with Google Trends demand signals and secondary-market price data (BrickEconomy / BrickLink) for retired sets.',
    tags: ['Python', 'Regression', 'Google Trends API', 'Rebrickable'],
    links: [
      { label: 'Research Scope & Hypotheses', url: '#', type: 'report', format: 'PDF', isPlaceholder: true },
    ],
    layoutSpan: 'salon-portrait',
    visualType: 'abstract-topology',
    interactiveAvailable: false,
  },
  {
    id: 'multiverses-character-survival-analysis',
    catalogNo: 'No. 05 / IN PROGRESS',
    title: 'Multiverses',
    subtitle: 'Character Survival Analysis Across Five Fictional Universes',
    status: 'In Progress',
    description: 'A survival-analysis study of character longevity across Game of Thrones, The Lord of the Rings, Marvel, Harry Potter, and Star Wars — applying Kaplan-Meier estimation and Cox regression within a shared methodology, universe by universe, with a final cross-universe comparison.',
    tags: ['Python', 'Kaplan-Meier', 'Cox Regression', 'Survival Analysis'],
    links: [
      { label: 'Research Scope & Hypotheses', url: '#', type: 'report', format: 'PDF', isPlaceholder: true },
    ],
    layoutSpan: 'wide-landscape',
    visualType: 'abstract-topology',
    interactiveAvailable: false,
  },
];

// Backward compatibility alias for any component referencing PROJECTS
export const PROJECTS = FEATURED_PROJECTS;

export const BOOTCAMP_PROJECTS: BootcampCategory[] = [
  {
    id: 'machine-learning',
    categoryNumber: 'TRACK // 01',
    categoryTitle: 'Machine Learning',
    tags: ['Python', 'Scikit-learn', 'PyCaret'],
    description: 'Supervised and unsupervised learning exercises covering classification, regression, and clustering on real-world datasets.',
    completedProjects: [
      'First Regression Experiment',
      'First Classification Experiment',
      'Instagram Like Prediction',
      'Complex Linear Regression',
      'Troll User Detection',
      'Greenweez Customer Clustering',
      'PCA Face Recognition (LFW Dataset)',
      'ECG Heartbeat Risk Classification',
    ],
    featuredProjects: [
      {
        title: 'Troll User Detection — Automated Classification Pipeline',
        description: 'An end-to-end classification pipeline for detecting troll accounts in a social-media moderation dataset — starting with a baseline Logistic Regression model (~72% accuracy) on a stratified train/test split (correcting for a 9:1 class imbalance), then using PyCaret\'s compare_models to benchmark multiple model families, with a Gradient Boosting Classifier emerging as the top performer, refined further via tune_model and evaluated with confusion-matrix and feature-importance plots.',
        links: [
          {
            label: 'View Notebook (Colab)',
            url: 'https://colab.research.google.com/drive/1xxUV4zltCN4VJaTBrQTae_emJOf0AEkY?usp=drive_link',
            type: 'notebook',
            format: 'CODE',
            description: 'PyCaret classification workflow — compare_models, tune_model, and plot_model',
            isPlaceholder: false,
          },
        ],
      },
      {
        title: 'PCA Face Recognition — Dimensionality Reduction as Feature Engineering',
        description: 'An unsupervised-to-supervised PCA pipeline on the scikit-learn LFW face dataset (1,288 images, 1,850 pixel features) — compressing each image to 150 principal components (a ~12x reduction, preserving the majority of variance) and using the compressed representation as engineered features for an SVC classifier. A StandardScaler → PCA → SVC pipeline was grid-searched over component counts and hyperparameters, with class-imbalance handling (the largest class made up 41% of images, the smallest 5.5%) via SVC\'s class-weight parameter, improving accuracy by roughly 10 points over the unscaled, untuned baseline.',
        methods: ['Python', 'Scikit-learn', 'PCA', 'SVC', 'GridSearchCV'],
        links: [
          {
            label: 'View Code (GitHub)',
            url: 'https://github.com/didemmrsln/bootcamp-projects/tree/main/machine-learning/face-recognition-pca',
            type: 'repo',
            format: 'CODE',
            description: 'PCA compression, pipeline construction, and grid search notebook',
            isPlaceholder: false,
          },
        ],
      },
      {
        title: 'ECG Heartbeat Risk Classification — Recall Over Accuracy',
        description: 'A cardiovascular-risk classification task on ECG heartbeat data, comparing Logistic Regression against a KNN classifier under real-world class imbalance (most patients are healthy). Logistic Regression scored well on raw accuracy but had poor recall — missing many at-risk patients — so KNN was selected instead for materially higher recall on the minority (at-risk) class, evaluated via confusion matrix and classification report before generating a prediction for a new patient.',
        methods: ['Python', 'Scikit-learn', 'Logistic Regression', 'KNN', 'Confusion Matrix'],
        links: [
          {
            label: 'View Code (GitHub)',
            url: 'https://github.com/didemmrsln/bootcamp-projects/tree/main/machine-learning/electrocardiograms',
            type: 'repo',
            format: 'CODE',
            description: 'Model comparison, confusion matrix, and classification report notebook',
            isPlaceholder: false,
          },
        ],
      },
    ],
  },
  {
    id: 'statistical-analysis',
    categoryNumber: 'TRACK // 02',
    categoryTitle: 'Statistical Analysis',
    tags: ['Python', 'Pandas', 'SciPy'],
    description: 'Data wrangling, exploratory analysis, and hypothesis testing across structured business datasets.',
    completedProjects: [
      'Data Structures',
      'Travel Agency Project',
      'Load & Save Different Formats',
      'Querying Databases',
      '1 - Shapr Marketing Analysis',
      '2 - Sumup Order Analysis',
      'Visualization with Plotly',
      'Financial Data Analysis',
      'Olist Data Analysis Project',
      'Olist Customer Value & Retention Analysis',
    ],
    featuredProjects: [
      {
        title: 'Statistical Hypothesis Testing on E-Commerce Behavior (Olist)',
        description: 'Four hypothesis tests across product, payment, and seller axes on the Olist Brazilian e-commerce dataset — Pearson correlation and one-way ANOVA. Delivery time showed the strongest relationship with customer satisfaction (r=–0.30, p<0.001); payment method showed statistical but not practical significance, illustrating the distinction between the two.',
        methods: ['Python', 'Pandas', 'SciPy', 'Pearson Correlation', 'One-Way ANOVA'],
        links: [
          {
            label: 'Presentation Slides (PDF)',
            url: '/Olist_Analysis_EN.pdf',
            type: 'presentation',
            format: 'PDF',
            description: 'Slide deck covering methodology, hypothesis tests, and key findings from the Olist analysis',
            isPlaceholder: false,
          },
          {
            label: 'View Code (GitHub)',
            url: 'https://github.com/didemmrsln/bootcamp-projects/tree/main/statistical-analysis',
            type: 'repo',
            format: 'CODE',
            description: 'Notebook and presentation source files',
            isPlaceholder: false,
          },
        ],
      },
      {
        title: 'Sales Without Customers — Olist Customer Value & Retention Analysis',
        description: 'A customer-analytics study of the Olist marketplace built around a single thesis: with a 3.1% repeat-purchase rate and 1.03 orders per customer, customer lifetime value collapses to average order value — there is no "lifetime" to speak of. Cohort analysis confirms it (0.2% month-1 retention, non-monotonic), and RFM segmentation shows even the "Champion" segment only repeats at 6.4% — the problem is structural, not confined to one segment or product category. A regional delivery-time gap (2.7x between the fastest and slowest states) correlates with a 2x difference in customer loss, flagged explicitly as correlation, not causation.',
        methods: ['BigQuery', 'RFM Segmentation', 'Cohort Analysis', 'Customer Lifetime Value'],
        links: [
          {
            label: 'Presentation Slides (PDF)',
            url: '/Olist_Customer_Analysis_EN.pdf',
            type: 'presentation',
            format: 'PDF',
            description: 'Slide deck covering customer value, cohort retention, RFM segmentation, and regional delivery-loss analysis',
            isPlaceholder: false,
          },
        ],
      },
    ],
  },
  {
    id: 'data-engineering',
    categoryNumber: 'TRACK // 03',
    categoryTitle: 'Data Engineering & Pipelines',
    tags: ['dbt', 'BigQuery', 'Fivetran', 'REST APIs'],
    description: 'Building automated data pipelines and layered warehouse architectures — from raw ingestion to analysis-ready models.',
    completedProjects: [
      'Greenweez Finance – Data Lineage & Orchestration',
      'BigQuery: Query Cost Analysis & Optimization',
      'dbt Setup',
      'Connecting BigQuery Sources with dbt',
      'Building Staging Models with dbt',
      'Intermediate Models with dbt',
      'Building Mart Models',
      'dbt Cloud: Production Job Scheduling',
      'Ad Campaign Analysis with dbt',
      'Intro to Stock Market APIs',
      'News API: GET Requests, Query Parameters & Authentication',
      'Mapbox Geocoding & API Integration',
      'Fivetran: Google Sheets to BigQuery Integration',
      'Fivetran: Schema Management & Synchronization',
    ],
    featuredProjects: [
      {
        title: 'Layered dbt Pipeline on E-Commerce Data (Olist)',
        description: 'A staging → intermediate → mart dbt architecture built on the Olist e-commerce dataset, connected to BigQuery — covering model materialization strategy and scheduled production jobs.',
      },
      {
        title: 'Automated ELT Pipeline: Google Sheets to BigQuery',
        description: 'A Fivetran-managed bridge between Google Sheets/Drive and BigQuery, syncing finance data into the warehouse with automated scheduling.',
      },
      {
        title: 'REST API Integration — Insomnia, Mapbox, NewsAPI & Massive',
        description: 'REST API integration work using Insomnia across Mapbox, NewsAPI, and Massive — covering geocoding, authenticated queries, and parameterized requests.',
      },
    ],
  },
  {
    id: 'bi-visualization',
    categoryNumber: 'TRACK // 04',
    categoryTitle: 'BI & Visualization',
    tags: ['Power BI', 'DAX', 'Looker Studio'],
    description: 'Building interactive dashboards and data models for business intelligence reporting.',
    completedProjects: [
      'Power BI Setup & Virtual Machine Access',
      'Data Cleaning & Merging with Power BI',
      'Power BI: Cleaning & Visualizing Website Rankings',
      'Power BI: Tallest Buildings — Data Cleaning & Visualization',
      'Regional Population Visualization with Donut Chart in Power BI',
      'DAX: Core Functions & Best Practices',
      'Power BI: Movie Data Modeling & Visualization with DAX',
      'Power BI Sales Analysis with DAX Time Intelligence',
      'Returns & Sales Analysis with Looker Studio',
      'TechShop Analysis with Drill-down & Breakdown (Looker Studio)',
      'Airbnb Listing Analytics — Looker Studio Dashboard',
    ],
    featuredProjects: [
      {
        title: '1 - Power BI ile E-ticaret Veri Analizi ve İçgörü Çıkarma',
        description: 'An advanced Power BI project combining data modeling, DAX measures, and interactive dashboards to extract e-commerce business insights.',
      },
      {
        title: 'Airbnb Listing Analytics — Price, Availability & Host Response Dashboard',
        description: 'A Looker Studio dashboard (bootcamp group project, built on BigQuery) analyzing Airbnb listing data across three linked questions: how price and availability move together over time, how availability relates to average host response time, and how both connect to average review scores — surfacing where slower host responsiveness and tighter availability windows line up with guest satisfaction.',
        methods: ['BigQuery', 'Looker Studio'],
        links: [
          {
            label: 'View Dashboard (Looker Studio)',
            url: 'https://datastudio.google.com/reporting/a991f11e-8802-49df-96db-6228a288256f/page/p_2m1ou5xq5d',
            type: 'dashboard',
            format: 'WEB',
            description: 'Interactive dashboard — price/availability trends, host response time, and review score analysis',
            isPlaceholder: false,
          },
        ],
      },
    ],
  },
  {
    id: 'automation-git',
    categoryNumber: 'TRACK // 05',
    categoryTitle: 'Automation & Version Control',
    tags: ['Git', 'GitHub', 'Zapier'],
    description: 'No-code automation workflows and collaborative version control practices.',
    completedProjects: [
      'Getting Started with Git: VS Code & GitHub Desktop Setup',
      'Git Fundamentals: VS Code, BigQuery SQL & First Commit',
      'Creating Your First Pull Request',
      'Working with Branches',
      'No-Code Automation & Advanced Workflows with Zapier',
    ],
    featuredProjects: [
      {
        title: 'Feature Branch Workflow: Creation & Remote Push',
        description: 'A standard collaborative Git workflow in VS Code — creating a feature branch, committing changes, and pushing to a remote repository ahead of a pull request.',
      },
      {
        title: 'No-Code Delivery Tracking Automation (Zapier)',
        description: 'A multi-step Zapier automation chain — a Google Forms submission triggers downstream updates in Google Sheets (with formula logic), culminating in an automated email notification.',
      },
    ],
  },
];

