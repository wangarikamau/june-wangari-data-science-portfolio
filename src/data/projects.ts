export type CategoryId =
  | 'ml'
  | 'ml-engineering'
  | 'data-science'
  | 'analytics'
  | 'data-engineering';

export interface Metric {
  label: string;
  value: string;
  note: string;
}

export interface Table {
  headers: string[];
  rows: string[][];
}

export interface CaseSection {
  title: string;
  body: string;
  bullets?: string[];
  table?: Table;
  callout?: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  problem: string;
  approach: string;
  categories: CategoryId[];
  featured: boolean;
  visual: 'fraud' | 'diabetes' | 'dashboard' | 'analysis' | 'sql' | 'health';
  image?: string;
  imageAlt: string;
  technologies: string[];
  metrics?: Metric[];
  status: string;
  repository: string;
  liveUrl?: string;
  caseStudy: CaseSection[];
  evidence: string[];
}

export const categories: { id: CategoryId | 'all'; label: string; description: string }[] = [
  { id: 'all', label: 'All work', description: 'Every selected project' },
  { id: 'ml', label: 'Machine learning', description: 'Predictive modelling and evaluation' },
  { id: 'ml-engineering', label: 'ML engineering', description: 'Tracking, serving and packaging' },
  { id: 'data-science', label: 'Data science', description: 'Analysis, exploration and evidence' },
  { id: 'analytics', label: 'Analytics & BI', description: 'Reporting, dashboards and decisions' },
  { id: 'data-engineering', label: 'Data engineering', description: 'Pipelines, quality and structures' },
];

export const projects: Project[] = [
  {
    slug: 'digital-payment-fraud-detection',
    title: 'Digital Payment Fraud Detection',
    shortDescription:
      'An end-to-end fraud detection workflow built on PaySim, XGBoost, MLflow, FastAPI, Streamlit and Docker.',
    description:
      'A complete ML deployment case study: an XGBoost model is trained on a chronologically split PaySim dataset, tracked and registered in MLflow, served by FastAPI, and exposed through a Streamlit review interface inside Docker Compose.',
    problem:
      'Digital payment platforms process large volumes of transactions, and fraudulent activity is rare relative to legitimate activity. A useful system needs to prioritise review efficiently without treating every alert as proof of fraud.',
    approach:
      'Use four pre-transaction transaction features, compare a logistic-regression baseline with XGBoost, evaluate with precision, recall, F1 and PR-AUC, then serve the selected model through an API and a practical review UI.',
    categories: ['ml', 'ml-engineering'],
    featured: true,
    visual: 'fraud',
    imageAlt:
      'Fraud detection project visual showing a transaction payload, XGBoost model and confusion matrix',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'XGBoost',
      'MLflow',
      'FastAPI',
      'Pydantic',
      'Streamlit',
      'Docker',
      'Docker Compose',
      'Pytest',
    ],
    metrics: [
      { label: 'PR-AUC', value: '0.9278', note: 'Held-out test set' },
      { label: 'Precision', value: '0.9101', note: 'At the 0.95 threshold' },
      { label: 'Recall', value: '0.7564', note: 'Fraud cases captured' },
      { label: 'F1-score', value: '0.8262', note: 'Balance of precision and recall' },
    ],
    status: 'Containerised locally; no public demo URL',
    repository: 'https://github.com/wangarikamau/digital-payment-fraud-detection',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'Fraud detection in digital payments is an imbalanced classification problem. The business need is a review signal that can be applied quickly to a transaction, with a clear threshold and an auditable decision.',
        bullets: [
          'Fraud is rare, so accuracy alone can hide poor detection of the minority class.',
          'The system needs a probability-like score, a review decision and enough context for a human to act.',
          'The project focuses on the full path from training to serving, not only a notebook prediction.',
        ],
      },
      {
        title: 'Dataset and data source',
        body: 'The project uses the PaySim synthetic mobile-money transaction dataset. PaySim simulates transactions based on a real dataset; it is not a live banking feed.',
        bullets: [
          'Synthetic data is appropriate for demonstrating the workflow, but it should not be read as expected performance in a real financial institution.',
          'The repository includes a trained model bundle and application code, not the raw PaySim files.',
          'The model uses four features: transaction type, amount, origin balance before the transaction and destination balance before the transaction.',
        ],
      },
      {
        title: 'Data preparation',
        body: 'The dataset is split chronologically by transaction time step rather than randomly. This is important because a random split can let the model see later transactions while training on earlier ones.',
        bullets: [
          'Training: steps 1–520.',
          'Validation: steps 521–632, used to select the decision threshold.',
          'Test: steps 633–743, held out for final evaluation.',
          'Post-transaction balance features and transaction identifiers are excluded to reduce leakage risk.',
        ],
        callout: 'The public repository does not include the training notebook. This case study documents the deployment code, model bundle and README evidence that are present.',
      },
      {
        title: 'Exploratory analysis',
        body: 'The repository is organised around model development, experiment tracking and deployment rather than a standalone EDA notebook. The README explains the imbalanced-classification problem and the chosen evaluation set.',
        bullets: [
          'The dominant practical challenge is the severe imbalance between legitimate and fraudulent transactions.',
          'The evaluation therefore prioritises PR-AUC, precision and recall over accuracy alone.',
          'No EDA figures are claimed here because the underlying analysis notebook is not part of the public repository.',
        ],
      },
      {
        title: 'Feature engineering',
        body: 'The final feature set is deliberately small: transaction type, amount, origin balance before the transaction and destination balance before the transaction.',
        bullets: [
          'Transaction type is categorical and is passed through as a feature.',
          'Amount and the two pre-transaction balances are numeric features.',
          'The model does not receive post-transaction balances or row identifiers, which avoids using information that would not be available at decision time.',
        ],
      },
      {
        title: 'Model development',
        body: 'Logistic Regression was used as a baseline and XGBoost was selected as the final classifier. MLflow was used for experiment tracking and model registration; the public repository contains a registered model bundle under registered_model/.',
        bullets: [
          'XGBoost is the deployed model type in the API and Streamlit interface.',
          'The decision threshold is 0.95, chosen using validation data before the final test evaluation.',
          'The API loads the registered model from the local project bundle at startup.',
        ],
        table: {
          headers: ['Stage', 'Evidence in the repository'],
          rows: [
            ['Experiment tracking', 'MLflow integration and registered model artifacts'],
            ['Model registration', 'registered_model/MLmodel, conda environment and model files'],
            ['Serving', 'FastAPI /predict endpoint and Pydantic input validation'],
            ['Interface', 'Streamlit transaction form and assessment result'],
            ['Packaging', 'Dockerfile, frontend Dockerfile and docker-compose.yml'],
          ],
        },
      },
      {
        title: 'Model evaluation',
        body: 'The README reports the following held-out test results at a 0.95 threshold. These are the results to cite; they should not be extrapolated to live production traffic.',
        table: {
          headers: ['Metric', 'Result', 'What it means'],
          rows: [
            ['PR-AUC / Average Precision', '0.9278', 'Ranking quality across thresholds in the imbalanced test set'],
            ['Precision', '0.9101', 'Share of flagged transactions that were actually fraudulent'],
            ['Recall', '0.7564', 'Share of actual fraud cases that were flagged'],
            ['F1-score', '0.8262', 'Harmonic balance of precision and recall'],
          ],
        },
      },
      {
        title: 'Confusion matrix',
        body: 'The README reports the following 2 × 2 confusion matrix on the test set. The model catches 941 of 1,244 fraud cases while flagging 1,034 transactions in total.',
        table: {
          headers: ['', 'Predicted legitimate', 'Predicted fraud'],
          rows: [
            ['Actual legitimate', '88,121', '93'],
            ['Actual fraud', '303', '941'],
          ],
        },
        callout: 'The high false-positive count is a deliberate trade-off at a conservative 0.95 threshold: the model is precise among alerts, but it misses 303 fraud cases. In production, the threshold would need to be set against review capacity and fraud cost.',
      },
      {
        title: 'Technical implementation',
        body: 'FastAPI exposes /, /health and /predict. The request model enforces allowed transaction types and non-negative balances. The response returns the fraud prediction, risk score, decision and threshold.',
        bullets: [
          'The Streamlit app collects transaction details, calls the API and presents the score and review outcome.',
          'The UI explicitly states that the score is not a calibrated probability.',
          'Docker Compose runs the API and frontend as separate services, with the frontend pointing at the internal API hostname.',
          'The API documentation is available at /docs when the service is running.',
        ],
      },
      {
        title: 'Deployment',
        body: 'The project is containerised with Docker and orchestrated with Docker Compose. It is intended to run locally on a machine with Docker Desktop.',
        bullets: [
          'Build and start: docker compose up --build.',
          'Frontend: http://localhost:8501.',
          'API: http://localhost:8000.',
          'API docs: http://localhost:8000/docs.',
          'There is no public hosted URL because the repository documents a local container workflow.',
        ],
        callout: 'The model is not claimed to be deployed to a live public endpoint. This site only claims what the repository supports: a containerised local application.',
      },
      {
        title: 'Testing and audit note',
        body: 'The README documents seven pytest cases for health, valid prediction, invalid amount/type, missing fields and negative balances, and reports 7/7 passing.',
        callout: 'During the repository audit, the checked test file expects the decision string "No flag", while app.py returns "Not flagged by model". I have therefore not repeated the 7/7 claim as a current, independently verified result. The test expectation and API contract should be reconciled before citing that result.',
        bullets: [
          'The API contract, input validation and prediction path are present and readable.',
          'The test suite would need a contract-alignment fix or a test update before a clean green run can be asserted.',
          'The site links to the repository so the discrepancy is visible rather than hidden.',
        ],
      },
      {
        title: 'Limitations and next steps',
        body: 'This is a synthetic-data demonstration with a deliberately simple feature set and a conservative threshold. It is not a production fraud-system evaluation.',
        bullets: [
          'PaySim is synthetic; live fraud patterns, label delays and adversarial behaviour differ.',
          'The model score is not calibrated; a probability threshold is not the same as a well-calibrated risk estimate.',
          'There is no public monitoring, drift detection or retraining workflow in the repository.',
          'A production design would add cost-sensitive threshold tuning, calibration, feature monitoring, drift checks, audit logs and CI regression tests.',
          'A public demo would require hosted API and frontend services, plus secret/config management.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'app.py',
      'frontend/streamlit_app.py',
      'Dockerfile and frontend/Dockerfile',
      'docker-compose.yml',
      'registered_model/ MLflow model bundle',
      'tests/test_api.py',
    ],
  },
  {
    slug: 'british-airways-data-science',
    title: 'British Airways Booking Prediction',
    shortDescription:
      'A Forage data-science simulation using a balanced Random Forest to predict flight booking completion.',
    description:
      'An end-to-end predictive modelling case study built for the British Airways Data Science Job Simulation. The notebook covers exploratory analysis, class-imbalance handling, encoding and feature engineering, stratified cross-validation and a held-out evaluation.',
    problem:
      'Predict whether a customer will complete a flight booking, while handling a strongly imbalanced outcome and explaining which features influence the decision.',
    approach:
      'Explore the booking data, encode and engineer features, train a balanced Random Forest with stratified cross-validation, evaluate minority-class performance and inspect feature importance.',
    categories: ['ml'],
    featured: true,
    visual: 'analysis',
    image: '/images/ba-feature-importance.webp',
    imageAlt: 'Feature importance chart from the British Airways booking prediction notebook',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'RandomForestClassifier',
      'StratifiedKFold',
      'Cross-validation',
    ],
    metrics: [
      { label: 'Test ROC-AUC', value: '0.767', note: 'Held-out test set' },
      { label: 'Mean CV ROC-AUC', value: '0.758', note: '± 0.005 across 5 folds' },
      { label: 'Accuracy', value: '0.74', note: 'Test set' },
      { label: 'Minority recall', value: '0.63', note: 'Completed bookings' },
    ],
    status: 'Notebook and simulation deliverables; no deployment',
    repository: 'https://github.com/wangarikamau/british-airways-data-science',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'The Forage simulation asks a data scientist to build a model predicting customer booking behaviour for a flight. The target is binary: whether the customer completes the booking.',
        bullets: [
          'Completed bookings are the minority class.',
          'A model that simply predicts the majority class can look accurate while being useless for booking prediction.',
          'The evaluation therefore needs ROC-AUC plus precision, recall and F1 for the minority class.',
        ],
      },
      {
        title: 'Dataset and data source',
        body: 'The project uses the customer-booking dataset supplied by the British Airways simulation. The raw data is part of the repository, and the notebook documents the analysis.',
        bullets: [
          'The dataset is a simulation exercise, not an airline production extract.',
          'The README describes an approximate 15% completed-booking rate and 85% non-booking rate.',
          'The exact supplied-data schema and row count are best read from the notebook and dataset rather than summarised here.',
        ],
      },
      {
        title: 'Data preparation',
        body: 'The workflow includes data inspection, type handling, exploratory analysis and preparation of features for modelling.',
        bullets: [
          'The notebook handles missing values and data types as part of the simulation workflow.',
          'The target is separated before the train/test split.',
          'A stratified 80/20 train/test split preserves the class balance in both sets.',
        ],
        callout: 'The public notebook is the primary implementation evidence; the README is a summary. This site does not assert a cleaning recipe that the notebook does not show.',
      },
      {
        title: 'Exploratory analysis',
        body: 'The notebook includes EDA before modelling, including distributions and relationships relevant to booking behaviour. The README notes class imbalance as a key consideration.',
        bullets: [
          'The analysis examines the distribution of the target and the features available for prediction.',
          'The simulation’s 15% positive-rate framing is used to motivate class-weight handling.',
          'No additional results are claimed beyond the notebook and README.',
        ],
      },
      {
        title: 'Feature engineering',
        body: 'The project uses flight-day mapping, one-hot encoding and frequency/target encoding, plus feature engineering for the predictive task.',
        bullets: [
          'Categorical variables are encoded for the tree-based model.',
          'The final model uses a balanced Random Forest with 100 trees and a maximum depth of 12.',
          'class_weight="balanced" gives more influence to the minority class during training.',
        ],
      },
      {
        title: 'Model development',
        body: 'A RandomForestClassifier is trained on the training split and evaluated with five-fold stratified cross-validation using ROC-AUC.',
        bullets: [
          'The model is deliberately interpretable relative to more complex ensembles, while still non-linear.',
          'Cross-validation is performed on the training set only.',
          'The held-out test set is used once for the reported final evaluation.',
        ],
        table: {
          headers: ['Setting', 'Value'],
          rows: [
            ['Model', 'RandomForestClassifier'],
            ['Trees', '100'],
            ['Max depth', '12'],
            ['Class weights', 'balanced'],
            ['CV', 'StratifiedKFold, 5 folds'],
            ['Scoring', 'ROC-AUC'],
            ['Random state', '42'],
          ],
        },
      },
      {
        title: 'Model evaluation',
        body: 'The reported results show a useful ranking signal but a minority-class precision problem. This is expected for imbalanced booking data and is why the full classification report matters more than accuracy.',
        table: {
          headers: ['Metric / class', 'Result', 'Interpretation'],
          rows: [
            ['Mean CV ROC-AUC', '0.758 ± 0.005', 'Consistent ranking performance across folds'],
            ['Test ROC-AUC', '0.767', 'Held-out ranking performance'],
            ['Accuracy', '0.74', 'Overall correctness, inflated by the majority class'],
            ['Class 0 precision / recall / F1', '0.92 / 0.76 / 0.83', 'Stronger performance for non-bookings'],
            ['Class 1 precision / recall / F1', '0.32 / 0.63 / 0.42', 'Minority-class detection is the challenge'],
            ['Macro avg F1', '0.63', 'Unweighted class performance'],
          ],
        },
        callout: 'The model is not claimed to be production-ready. The result demonstrates a defensible simulation workflow, not a booking-system deployment.',
      },
      {
        title: 'Technical implementation',
        body: 'The implementation is a Jupyter Notebook with data loading, EDA, preprocessing, model training, cross-validation, classification reporting and feature-importance visualisation.',
        bullets: [
          'The notebook exports a feature-importance chart.',
          'The README identifies the deliverable as the notebook, a feature-importance visualisation and a single-slide executive summary.',
          'The public repository contains the notebook, dataset and a presentation file; the referenced task2 folder is not present in the checkout.',
        ],
      },
      {
        title: 'Deployment',
        body: 'There is no API, container or hosted application for this project. It is an analysis and simulation deliverable.',
        bullets: [
          'No live URL is claimed.',
          'The work is best reviewed through the notebook, its outputs and the presentation file.',
          'A deployment would require a separate serving layer, data-contract checks and monitoring.',
        ],
      },
      {
        title: 'Limitations and next steps',
        body: 'This is a simulated dataset with a single train/test split and a moderately deep tree ensemble. The README leaves the top-three feature drivers as a placeholder, so this site does not assert a specific top-three list.',
        bullets: [
          'The simulation may not reflect real airline booking behaviour or seasonality.',
          'The minority-class precision is low; a production use case would need threshold and cost analysis.',
          'Next steps would include feature-selection review, hyperparameter tuning, calibration, subgroup evaluation and a documented business decision threshold.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'analysis/british_airways_data_science.ipynb',
      'data/customer_booking.csv',
      'visualization/booking analysis.pptx',
    ],
  },
  {
    slug: 'health-data-quality-monitor',
    title: 'Health Data Quality Monitor',
    shortDescription:
      'A Python pipeline that detects missing values, duplicates, negative values, missing reports and historical anomalies in synthetic facility reports.',
    description:
      'A reproducible data-quality and monitoring workflow for 100 synthetic healthcare facilities. The pipeline validates submitted reports, calculates completeness and reporting status, flags exceptions and writes separate audit-ready CSV outputs.',
    problem:
      'Routine facility reporting can contain missing, duplicated, negative or implausible values. Programme teams need a repeatable way to find those issues and understand whether reporting gaps are systemic or local.',
    approach:
      'Load facility, expected-report and submitted-report data; apply explicit validation rules; calculate completeness and reporting rates; detect historical anomalies using a facility’s prior observations; export each finding for review.',
    categories: ['data-engineering'],
    featured: true,
    visual: 'health',
    image: '/images/health-data-quality.webp',
    imageAlt:
      'Data quality evidence chart showing a 99.50 percent reporting rate and anomaly counts by indicator',
    technologies: [
      'Python',
      'Pandas',
      'Data validation',
      'Anomaly detection',
      'CSV outputs',
      'Jupyter',
      'Healthcare reporting',
    ],
    metrics: [
      { label: 'Reporting rate', value: '99.50%', note: 'Distinct submitted facility-period pairs' },
      { label: 'Anomaly flags', value: '157', note: 'Across eight indicators' },
      { label: 'Missing values', value: '7', note: 'Rows with at least one missing indicator' },
      { label: 'Missing reports', value: '6', note: 'Expected facility-periods not submitted' },
    ],
    status: 'CLI pipeline and documented outputs; no public demo',
    repository: 'https://github.com/wangarikamau/Health-Data-Quality-Monitor',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'Health facility data is only useful for decisions if it is complete, consistent and plausible. This project addresses routine reporting problems before they become analysis problems.',
        bullets: [
          'Missing indicators make report-level completeness uneven.',
          'Duplicate facility-period submissions can double-count activity.',
          'Negative values and sudden historical shifts are signals that need review.',
          'Missing reports can represent a systemic reporting gap rather than a single bad row.',
        ],
      },
      {
        title: 'Dataset and data source',
        body: 'The dataset is synthetic and intentionally imperfect. It contains 100 facilities and expected monthly reports for 2025, with controlled issues added for testing.',
        bullets: [
          'Facilities include facility ID, name, district and facility type.',
          'Reports include eight indicators: outpatient visits, antenatal visits, deliveries, immunization doses, malaria cases, under-5 visits, family-planning visits and maternal referrals.',
          'expected_reports.csv defines the facility-period combinations that should exist.',
          'known_issues_for_testing.csv provides ground truth for evaluation and is not used by the detection logic.',
        ],
      },
      {
        title: 'Data preparation and validation',
        body: 'The pipeline loads the three datasets and applies explicit, auditable checks. It does not silently clean the submitted data away; it produces findings.',
        bullets: [
          'Missing indicator values are returned as report rows.',
          'Duplicate facility-period combinations are returned in full.',
          'Negative values are returned in a long format with the indicator name and value.',
          'Missing reports are derived by comparing expected facility-periods with submitted ones.',
        ],
        table: {
          headers: ['Check', 'Output file', 'Purpose'],
          rows: [
            ['Missing values', 'missing_values.csv', 'Identify incomplete reports'],
            ['Duplicate facility-periods', 'duplicates.csv', 'Prevent double counting'],
            ['Negative values', 'negative_values.csv', 'Flag implausible values'],
            ['Missing reports', 'missing_reports.csv', 'Identify reporting gaps'],
            ['Anomalies', 'anomalies.csv', 'Flag unusual historical values'],
            ['Processed reports', 'processed_reports.csv', 'Retain completeness and quality status'],
          ],
        },
      },
      {
        title: 'Exploratory analysis',
        body: 'The notebook demonstrates loading the data, checking missingness, duplicates, negative values, reporting coverage and historical anomalies. The pipeline prints a summary and writes the findings to CSV.',
        bullets: [
          'Completeness is calculated per report from the eight indicators.',
          'Quality status uses 90% and 70% completeness thresholds: Good, Warning or Critical.',
          'The reporting rate uses distinct submitted facility-period pairs.',
          'The known-issues file is reserved for evaluation rather than driving the application.',
        ],
      },
      {
        title: 'Anomaly detection',
        body: 'Anomalies are detected separately for each facility and indicator. Current values are compared only with previous observations for that facility, requiring at least three prior observations.',
        bullets: [
          'The baseline is a shifting historical mean and population standard deviation.',
          'The threshold is historical mean ± 4 standard deviations.',
          'The wide threshold is intentional to focus on strong deviations and avoid alert overload.',
          'The output includes the facility, period, indicator, value and historical average.',
        ],
        callout: 'The current implementation uses a population standard deviation (ddof=0). With limited history, the baseline can be sensitive; the README flags this as a known limitation.',
      },
      {
        title: 'Results and outputs',
        body: 'Running the pipeline against the included synthetic data produces the following summary. These are repository outputs, not a claim about a real health system.',
        table: {
          headers: ['Check', 'Result'],
          rows: [
            ['Reporting rate', '99.50%'],
            ['Rows with missing values', '7'],
            ['Duplicate rows', '2'],
            ['Negative values', '1'],
            ['Missing reports', '6'],
            ['Anomalies detected', '157'],
          ],
        },
        bullets: [
          'The anomaly file contains 157 rows across the eight indicators.',
          'The most frequent anomaly indicators in the current output are antenatal visits, maternal referrals, outpatient visits, immunization doses, malaria cases, under-5 visits, deliveries and family-planning visits.',
          'The processed report file adds completeness and quality status fields for downstream review.',
        ],
      },
      {
        title: 'Technical implementation',
        body: 'The code is split into data loading, validation, reporting, anomaly detection and a runnable pipeline. A notebook documents the exploratory analysis.',
        bullets: [
          'main.py orchestrates loading, validation, metrics, anomaly detection and CSV exports.',
          'src/validation.py implements missing, duplicate and negative checks.',
          'src/anomalies.py implements the facility-specific historical baseline.',
          'src/reporting.py implements completeness, quality status and facility summaries.',
          'app.py is reserved for a future dashboard and is currently empty.',
        ],
      },
      {
        title: 'Deployment',
        body: 'This is a local Python pipeline, not a deployed service. It runs from the project root with Python and pandas.',
        bullets: [
          'No public demo URL is claimed.',
          'The pipeline writes outputs to the outputs/ directory.',
          'A production deployment would add scheduling, alerting, access control, data-quality SLAs and a dashboard surface.',
        ],
      },
      {
        title: 'Limitations and next steps',
        body: 'The project is deliberately focused on data quality rather than predictive modelling. Several improvements are documented or obvious from the code.',
        bullets: [
          'There is no automated test suite in the repository, although the controlled baseline and known-issues files support one.',
          'facility_summary is calculated but not currently written to CSV.',
          'app.py is reserved for a future dashboard and is empty.',
          'The reporting rate measures whether a facility-period report exists, not whether every indicator is complete.',
          'The anomaly baseline needs careful handling for facilities with little history.',
          'Next steps: add tests and a golden-file evaluation, persist the facility summary, add alerting and build a review dashboard.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'main.py',
      'src/validation.py',
      'src/anomalies.py',
      'src/reporting.py',
      'notebook/analysis.ipynb',
      'outputs/anomalies.csv',
      'known_issues_for_testing.csv',
    ],
  },
  {
    slug: 'diabetes-prediction',
    title: 'Diabetes Prediction',
    shortDescription:
      'A large tabular health dataset processed with an XGBoost pipeline. The case study is deliberately candid about a modest, untuned result.',
    description:
      'An exploratory and modelling exercise on a 700,000-row synthetic-style health dataset. The notebook covers cleaning, preprocessing, an XGBoost classifier and validation metrics; the documented result is modest and below what a tuned production model should assume.',
    problem:
      'Explore whether routinely collected lifestyle and clinical variables can discriminate diabetes status in a large tabular dataset, and establish an honest baseline before claiming predictive value.',
    approach:
      'Inspect and clean the data, remove the identifier, split the data, build a preprocessing pipeline with scaling and one-hot encoding, fit an XGBoost classifier, and evaluate accuracy and ROC-AUC on a validation set.',
    categories: ['ml'],
    featured: true,
    visual: 'diabetes',
    imageAlt: 'Diabetes validation confusion matrix showing true negatives, false positives, false negatives and true positives',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'XGBoost',
      'ColumnTransformer',
      'Pipeline',
      'Train/test split',
    ],
    metrics: [
      { label: 'Validation accuracy', value: '0.6818', note: 'XGBoost on the validation split' },
      { label: 'Validation ROC-AUC', value: '0.6295', note: 'Ranking performance' },
      { label: 'Training rows', value: '700,000', note: '26 columns before ID removal' },
      { label: 'Positive rate', value: '62.33%', note: 'Training target prevalence' },
    ],
    status: 'Notebook only; no deployment',
    repository: 'https://github.com/wangarikamau/Diabetes_Prediction',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'The project asks whether a set of lifestyle, clinical and demographic features can discriminate diagnosed diabetes in a large tabular dataset. The point is not only to fit a model, but to evaluate it honestly.',
        bullets: [
          'The training data is imbalanced, with about 62.33% positive examples.',
          'Accuracy can look respectable while ROC-AUC shows weaker discrimination.',
          'The work is an exercise in baseline evaluation, not a clinical prediction system.',
        ],
      },
      {
        title: 'Dataset and data source',
        body: 'The notebook loads train.csv and test.csv. The training set has 700,000 rows and 26 columns, including the target; the test set has 300,000 rows and 25 columns. The target prevalence is 62.33%.',
        bullets: [
          'The data is large and tabular, with numeric clinical/lifestyle fields and categorical gender, ethnicity, education, income and employment fields.',
          'The identifier column is present in both sets and is removed before modelling.',
          'The dataset is used as provided in the repository; this site does not claim a specific external data source.',
        ],
      },
      {
        title: 'Data preparation',
        body: 'The notebook checks missing values, removes the ID and splits the data. It fills remaining missing values with the first mode from the training data before modelling.',
        bullets: [
          'The training data has no missing values in the checked output.',
          'The code applies a mode-based fill, which is simplistic for mixed numeric and categorical data.',
          'The ID is dropped from both training and test data.',
          'An 80/20 train/validation split is used with random_state=42.',
        ],
        callout: 'The mode fill is applied with train_df.fillna(train_df.mode().iloc[0]). Because the checked training data had no missing values, the practical effect on this run is limited; it is still not a production-grade imputation strategy.',
      },
      {
        title: 'Exploratory analysis',
        body: 'The notebook includes dataset inspection, shape and missingness checks, value counts and descriptive statistics, followed by EDA and modelling.',
        bullets: [
          'The data is large enough that row-level inspection is impractical; summary statistics and missingness are the useful checks.',
          'The target imbalance is moderate rather than extreme.',
          'The notebook does not claim a detailed causal or subgroup analysis.',
        ],
      },
      {
        title: 'Feature engineering and preprocessing',
        body: 'The model uses a ColumnTransformer with StandardScaler for numeric columns and OneHotEncoder for categorical columns, wrapped in a Pipeline with XGBoost.',
        bullets: [
          'Numeric features are standardised.',
          'Categorical variables are one-hot encoded with unknown categories ignored.',
          'No explicit domain feature engineering is documented beyond ID removal and imputation.',
          'XGBoost is configured with default hyperparameters inside the pipeline.',
        ],
      },
      {
        title: 'Model development',
        body: 'An XGBClassifier is fit on the training split and used to predict the validation set. The notebook reports accuracy, ROC-AUC and a confusion matrix.',
        bullets: [
          'The pipeline keeps preprocessing and modelling together.',
          'The model is evaluated on a single 80/20 split.',
          'No cross-validation, hyperparameter search or class-weighting is documented in the notebook.',
        ],
        table: {
          headers: ['Step', 'Setting'],
          rows: [
            ['Split', '80% train / 20% validation'],
            ['Preprocessor', 'StandardScaler + OneHotEncoder'],
            ['Classifier', 'XGBClassifier with defaults'],
            ['Target', 'diagnosed_diabetes'],
            ['Dropped feature', 'id'],
          ],
        },
      },
      {
        title: 'Model evaluation',
        body: 'The documented validation results are modest: 0.6818 accuracy and 0.6295 ROC-AUC. The confusion matrix shows substantial false-positive and false-negative counts.',
        table: {
          headers: ['Metric', 'Result', 'Reading'],
          rows: [
            ['Accuracy', '0.6818', 'Overall correctness on the validation split'],
            ['ROC-AUC', '0.6295', 'Weak-to-moderate discrimination'],
            ['Confusion matrix', '[[22,057, 30,572], [13,982, 73,389]]', 'Rows: actual 0 / actual 1; columns: predicted 0 / predicted 1'],
          ],
        },
        callout: 'The majority-class baseline on the validation matrix is about 0.6241. The model’s 0.6818 accuracy is roughly 5.8 percentage points above that baseline, which is better than a majority-class guess but still modest for a classification claim. The ROC-AUC result reinforces that the model is not a reliable standalone classifier without tuning and validation.',
      },
      {
        title: 'Technical implementation',
        body: 'The implementation is a Jupyter Notebook with data loading, inspection, cleaning, preprocessing, model training and evaluation.',
        bullets: [
          'The notebook uses Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn and XGBoost.',
          'The public repository contains the notebook and train/test/submission CSV files.',
          'There is no API, model artifact or deployment in the repository.',
        ],
      },
      {
        title: 'Deployment',
        body: 'No deployment is claimed. There is no served model, API or interface in the repository.',
        bullets: [
          'The work is notebook-only.',
          'A deployment would require a serialized pipeline, a schema, an inference endpoint and monitoring.',
          'The submission CSV is an output artifact, not evidence of a deployed service.',
        ],
      },
      {
        title: 'Limitations and next steps',
        body: 'The main limitation is that the model is untuned and evaluated once on a single split. The mode imputation is simplistic for mixed data, and there is no calibration or subgroup analysis.',
        bullets: [
          'Try class weighting, threshold tuning and stratified cross-validation.',
          'Use a proper imputation pipeline for numeric and categorical columns.',
          'Tune XGBoost with a validation strategy and report precision/recall at a chosen threshold.',
          'Check leakage, data quality and subgroup performance before any real-world use.',
          'This project is strongest as an honest baseline and learning exercise, not as a claimed clinical model.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'DIABETES PREDICTION DATA/Diabetes_Prediction.ipynb',
      'DIABETES PREDICTION DATA/train.csv',
      'DIABETES PREDICTION DATA/test.csv',
      'DIABETES PREDICTION DATA/submission.csv',
    ],
  },
  {
    slug: 'sierra-leone-health-reporting',
    title: 'Sierra Leone Health Reporting',
    shortDescription:
      'A DHIS2-based reporting analysis for completeness, timeliness and district performance, built with Power Query, DAX and Power BI.',
    description:
      'An analytics and M&E case study using DHIS2-exported health facility reporting data. The project transforms wide-format exports, calculates reporting completeness and timeliness, and builds an interactive district/period dashboard.',
    problem:
      'National and district reporting performance can hide uneven facility capacity, batch entry and declining submissions. M&E teams need visible completeness, timeliness and district-level gaps to target supervision and training.',
    approach:
      'Export DHIS2 data, unpivot and clean it in Power Query, model reporting completeness and timeliness with DAX, and build an interactive Power BI dashboard with filters, trend, district ranking and a matrix audit view.',
    categories: ['analytics', 'data-engineering'],
    featured: false,
    visual: 'dashboard',
    image: '/images/sierra-dashboard.webp',
    imageAlt:
      'Power BI health facility reporting dashboard with trend, district ranking, matrix audit and observations',
    technologies: [
      'Power BI',
      'Power Query',
      'DAX',
      'DHIS2',
      'Excel',
      'Data modelling',
      'M&E',
    ],
    metrics: [
      { label: 'Average completeness', value: '81.82', note: 'Dashboard draft view' },
      { label: 'Average timeliness', value: '81.82', note: 'Dashboard draft view' },
      { label: 'Reporting gap', value: '18.18', note: 'Completeness minus timeliness' },
      { label: 'Districts', value: '13', note: 'District ranking in dashboard' },
    ],
    status: 'Power BI dashboard draft; no public URL',
    repository: 'https://github.com/wangarikamau/Sierra-Leone-Health-Reporting-Analysis',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'DHIS2 is a common national health information platform, but raw exports can be wide, inconsistent and hard to use for supervision. This project asks whether reporting completeness and timeliness can be made visible at district and facility level.',
        bullets: [
          'Completeness answers whether expected reports/indicators are present.',
          'Timeliness answers whether reports arrive when expected.',
          'The gap between the two can reveal whether the issue is data entry, submission timing or both.',
        ],
      },
      {
        title: 'Dataset and data source',
        body: 'The project uses DHIS2-exported health facility reporting data. The README identifies district, facility, reporting period, reporting status, completeness rate and timeliness rate as key variables.',
        bullets: [
          'The data is presented as DHIS2-exported data for a child health programme review.',
          'The repository includes a Power BI workbook, a transformed CSV and screenshots.',
          'The dashboard draft includes a date range and organisation-unit filter.',
        ],
      },
      {
        title: 'Data cleaning and transformation',
        body: 'The transformation workflow uses Power Query to convert wide-format DHIS2 exports into a long analytical table, standardise district/date fields and prepare reporting metrics.',
        bullets: [
          'Unpivoting is used to turn wide-format measures into analysable rows.',
          'District and date fields are standardised for time-series and ranking analysis.',
          'DAX measures are created for completeness, timeliness, reporting gap and national/district views.',
        ],
      },
      {
        title: 'Exploratory analysis',
        body: 'The dashboard examines national reporting over time, district performance, completeness/timeliness alignment and a matrix audit view.',
        bullets: [
          'The draft shows a national trend, a district bar chart and a monthly matrix.',
          'The observations panel discusses a national peak, a Q4 decline and below-target districts.',
          'The published dashboard has presentation and data-consistency issues; those are documented below rather than smoothed over.',
        ],
      },
      {
        title: 'Dashboard and findings',
        body: 'The interactive view is designed for M&E workflows: filters for period and organisation unit, KPI cards, a trend line, a district ranking, a matrix and an observations panel.',
        table: {
          headers: ['View', 'Purpose'],
          rows: [
            ['KPI cards', 'Summarise average completeness, timeliness and reporting gap'],
            ['Trend line', 'Show reporting performance over time'],
            ['District ranking', 'Compare district performance and flag low performers'],
            ['Matrix audit', 'Review monthly/district detail'],
            ['Observations', 'Translate patterns into supervision and training actions'],
          ],
        },
        callout: 'The dashboard draft states a 97% August peak and a 40% Q4 decline, while the visible line chart peaks at 90 and falls to 63 in December. The draft also names only Kono and Bonthe below 70%, while Pujehun and Koinadugu are also below 70 in the chart/table. These inconsistencies are in the source artifact; they should be corrected before the dashboard is used for decisions.',
      },
      {
        title: 'Technical implementation',
        body: 'The project combines Power Query, DAX and Power BI with DHIS2 as the source system.',
        bullets: [
          'The .pbix workbook contains the dashboard report.',
          'The transformed CSV provides the analytical table.',
          'The repository includes screenshots of the DHIS2 export and dashboard.',
          'The README recommends supervision, reminders/validation, training, audits and early-warning monitoring.',
        ],
      },
      {
        title: 'Deployment',
        body: 'The deliverable is a Power BI workbook and dashboard artifact, not a hosted web application.',
        bullets: [
          'No public URL is claimed.',
          'The workbook is intended to be opened in Power BI and filtered by period/district/facility.',
          'A production rollout would need a governed semantic model, refresh schedule, data-quality checks and access controls.',
        ],
      },
      {
        title: 'Limitations and next steps',
        body: 'The main limitation is the draft-state of the dashboard: some narrative numbers conflict with the visible chart/table, and the data model needs validation before operational use.',
        bullets: [
          'Reconcile the KPI/line/table values and the below-70 district list.',
          'Remove or separate duplicate/complementary trend series.',
          'Add a data-quality check for date coverage, organisation-unit completeness and metric definitions.',
          'Add target lines, trend indicators and an explicit audit trail for figures.',
          'Next steps: facility-level anomaly detection, GIS mapping, delay prediction and multi-country comparison, as noted in the README.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'dashboard/Health Facility Reporting.pbix',
      'outputs/processed/facility_reporting_clean.csv',
      'screenshots/Dashboard_Screenshot.png',
      'screenshots/DHIS Data.png',
      'src/extract.py, transform.py, run.py',
    ],
  },
  {
    slug: 'kenya-immunization-retention',
    title: 'Kenya Immunization Retention',
    shortDescription:
      'A 2000–2024 Power BI analysis of DTP1-to-DTP3 retention against the WHO 10% dropout threshold.',
    description:
      'An M&E analytics case study using WHO/UNICEF WUENIC data to examine immunization dropout and retention trends in Kenya, with a time-series view, retention gap and a performance gauge.',
    problem:
      'Immunization programmes need to distinguish high first-dose coverage from strong completion. Dropout between doses can signal access, continuity or data issues that overall coverage hides.',
    approach:
      'Use WHO/UNICEF WUENIC coverage estimates, calculate DTP1-to-DTP3 retention/dropout, compare against the 10% WHO threshold, and build an interactive Power BI view with trend and gap analysis.',
    categories: ['analytics'],
    featured: false,
    visual: 'dashboard',
    image: '/images/kenya-dashboard.webp',
    imageAlt:
      'Power BI Kenya immunization dashboard with dropout trend, retention gap and performance gauge',
    technologies: [
      'Power BI',
      'DAX',
      'Power Query',
      'WHO/UNICEF WUENIC',
      'M&E',
      'Immunization analytics',
    ],
    metrics: [
      { label: 'Coverage period', value: '2000–2024', note: 'Analysis window' },
      { label: 'WHO threshold', value: '10%', note: 'Dropout reference line' },
      { label: 'Doses compared', value: 'DTP1 → DTP3', note: 'Retention/dropout pair' },
      { label: 'Dashboard status', value: 'Draft', note: 'No public URL' },
    ],
    status: 'Power BI dashboard draft; no public URL',
    repository: 'https://github.com/wangarikamau/Kenya-Immunization-Retention-Analysis-2000-2024-',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'Immunization programmes often report first-dose and third-dose coverage separately. Retention asks whether children who start a series complete it, which is a different and more actionable question than a single coverage number.',
        bullets: [
          'High DTP1 coverage with a large drop by DTP3 can indicate access, continuity or data-capture issues.',
          'The WHO 10% dropout threshold provides a reference point, not a universal target for every context.',
          'The analysis should separate real programme changes from data/averaging artefacts.',
        ],
      },
      {
        title: 'Dataset and data source',
        body: 'The project uses WHO/UNICEF Estimates of National Immunization Coverage (WUENIC), 2025 Revision, for Kenya. The dashboard covers 2000–2024 and compares DTP1 and DTP3 coverage.',
        bullets: [
          'The source is a standardised immunization coverage estimate, not a facility-level line list.',
          'The dashboard includes a dropout trend, a retention-gap area view and a current-performance gauge.',
          'The published workbook is a draft and contains inconsistent current-value displays; those are documented below.',
        ],
      },
      {
        title: 'Data cleaning and transformation',
        body: 'The analysis prepares annual coverage estimates and calculates dropout/retention measures. Power BI handles the data model, DAX measures and visualisation.',
        bullets: [
          'The focus is on year-over-year trend and the DTP1-to-DTP3 gap.',
          'The 10% threshold is represented as a reference line.',
          'The dashboard uses a time axis and a performance gauge for current status.',
        ],
        callout: 'The README describes the analytical question; the detailed transformation steps are not fully documented in the repository. This site does not invent a field-level ETL specification.',
      },
      {
        title: 'Exploratory analysis',
        body: 'The dashboard shows a long-run dropout trend with a sharp 2003–2005 volatility period, stabilization below the 10% threshold in later years, and a retention-gap view between DTP1 and DTP3.',
        bullets: [
          'The trend view includes data labels and a threshold line.',
          'The retention-gap view compares DTP1 and DTP3 coverage.',
          'The narrative notes high early volatility and later stabilization.',
        ],
      },
      {
        title: 'Findings and dashboard',
        body: 'The intended message is that Kenya’s dropout trend improved over the long run and that retention is a useful complement to coverage. The draft dashboard uses a KPI, a line chart, a stacked area chart and a gauge.',
        table: {
          headers: ['Visual', 'Role'],
          rows: [
            ['Dropout trend', 'Show the 2000–2024 trajectory against the 10% threshold'],
            ['Retention gap', 'Compare DTP1 and DTP3 coverage over time'],
            ['Performance gauge', 'Show a current retention reading'],
            ['Narrative panel', 'Summarize the trend, volatility and current status'],
          ],
        },
        callout: 'The published draft displays 0.06 in the KPI card, 0.02 in the gauge and “4–5%” for 2023 in the narrative. These do not reconcile. The line chart endpoint is also ambiguous. This site therefore treats the dashboard as a draft artifact and does not crown any one number as the verified current dropout rate.',
      },
      {
        title: 'Technical implementation',
        body: 'The project is a Power BI workbook plus a preview image. The analysis uses DAX measures, Power Query/data preparation and standard time-series visuals.',
        bullets: [
          'The .pbix workbook contains the report.',
          'The dashboard preview shows the KPI, trend, retention gap and gauge.',
          'The README identifies WHO/UNICEF WUENIC as the source and 2000–2024 as the analysis window.',
        ],
      },
      {
        title: 'Deployment',
        body: 'There is no public web deployment. The deliverable is a Power BI dashboard.',
        bullets: [
          'No live URL is claimed.',
          'The workbook should be opened in Power BI to inspect the model and filters.',
          'A production rollout would need a governed data refresh, metric definitions and data-quality validation.',
        ],
      },
      {
        title: 'Limitations and next steps',
        body: 'The dashboard is a draft with inconsistent current values, a stacked area chart that can imply a misleading sum, and no filter controls. These limits matter for an M&E audience.',
        bullets: [
          'Reconcile the KPI, gauge and narrative values.',
          'Replace the stacked area chart with a clearer gap/clustered view.',
          'Add filters for year, district/subnational unit (if available) and data vintage.',
          'Document the calculation and source vintage for each measure.',
          'Next steps could include subnational analysis, equity breakdowns and prediction of dropout risk, with appropriate causal caution.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'Kenya Immunization Retention Analysis (2000-2024).pbix',
      'dashboard_preview.png',
    ],
  },
  {
    slug: 'olist-ecommerce-analysis',
    title: 'Olist Ecommerce Analysis',
    shortDescription:
      'A SQL and Power BI analysis of Olist’s Brazilian e-commerce orders, including PostgreSQL load and analytical queries.',
    description:
      'A data-analytics case study using the Olist marketplace dataset: load orders, analyse relationships across tables, and build a Power BI performance dashboard from the analytical model.',
    problem:
      'E-commerce operations generate linked orders, payments, reviews and delivery events. The business needs a reliable relational view to answer sales, delivery and customer-experience questions.',
    approach:
      'Load the Olist tables into PostgreSQL, define relationships and analytical queries, then use the results in a Power BI dashboard.',
    categories: ['analytics', 'data-engineering'],
    featured: false,
    visual: 'sql',
    imageAlt:
      'Olist ecommerce SQL and Power BI project visual showing relational tables and analytical queries',
    technologies: [
      'SQL',
      'PostgreSQL',
      'Python',
      'Pandas',
      'Power BI',
      'Data modelling',
      'E-commerce analytics',
    ],
    status: 'Analysis and dashboard; no public URL',
    repository: 'https://github.com/wangarikamau/olist_ecommerce_analysis',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'The Olist dataset is a multi-table e-commerce snapshot. The project asks how relational querying and a BI layer can turn raw order/payment/review data into operational performance insight.',
        bullets: [
          'Orders connect to customers, items, payments, reviews and delivery events.',
          'Analysis needs clear table relationships and join logic.',
          'A dashboard makes the results usable for commercial and operational questions.',
        ],
      },
      {
        title: 'Dataset and data source',
        body: 'The project uses the public Olist Brazilian ecommerce dataset. The repository includes a loader script, SQL analysis and a Power BI workbook.',
        bullets: [
          'The dataset is a public marketplace dataset, not a live company feed.',
          'The loader prepares/loads data for analysis; the SQL file contains analytical queries.',
          'The Power BI workbook is the reporting artifact.',
        ],
      },
      {
        title: 'Data preparation and analysis',
        body: 'The workflow loads the data into PostgreSQL, runs SQL analysis and builds a Power BI dashboard. The repository provides load_olist.py, analysis.sql and the .pbix file.',
        bullets: [
          'The analysis is relational rather than a single flat CSV.',
          'The SQL layer keeps transformations inspectable and repeatable.',
          'Power BI is used for the presentation layer.',
        ],
        callout: 'The public README is a high-level summary. This site does not assert specific revenue, delivery or review metrics that the repository does not document.',
      },
      {
        title: 'Technical implementation',
        body: 'The implementation combines Python loading, PostgreSQL/SQL analysis and Power BI reporting.',
        bullets: [
          'load_olist.py handles data loading.',
          'analysis.sql contains the analytical queries.',
          'The .pbix workbook contains the dashboard.',
          'The project demonstrates data modelling plus BI presentation.',
        ],
      },
      {
        title: 'Deployment and limitations',
        body: 'There is no hosted application. The main limitations are the public snapshot nature of the data and the need to validate business definitions before operational use.',
        bullets: [
          'No public URL is claimed.',
          'Add data-quality checks, documented grain/definitions and refresh automation for a production use case.',
          'Next steps: cohort analysis, delivery-time drivers, review-sentiment linkage and a governed semantic model.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'load_olist.py',
      'analysis.sql',
      'Olist_Ecommerce_Performance_Dashboard.pbix',
      '.gitignore/.env',
    ],
  },
  {
    slug: 'qvi-retail-customer-segmentation',
    title: 'QVI Retail Customer Segmentation',
    shortDescription:
      'A retail analytics notebook combining transaction, loyalty and product data to identify customer segments and sales drivers.',
    description:
      'An end-to-end retail analytics exercise using Quantium transaction and loyalty data. The notebook merges datasets, engineers pack-size/brand fields, analyses customer segments and connects findings to commercial recommendations.',
    problem:
      'Retail teams need to understand which customer segments and product packs drive sales, not just aggregate revenue. Segmentation and pack/brand analysis can inform assortment and promotion decisions.',
    approach:
      'Load and merge transaction/loyalty/product data, clean and enrich pack-size/brand fields, explore sales by lifestage, premium status, brand and pack size, and derive recommendations.',
    categories: ['data-science'],
    featured: false,
    visual: 'analysis',
    imageAlt:
      'QVI retail customer segmentation notebook visual showing sales and customer analysis',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Customer segmentation',
      'Retail analytics',
    ],
    status: 'Notebook analysis; no deployment',
    repository: 'https://github.com/wangarikamau/QVI-Retail-Customer-Segmentation-Analysis',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'The project explores retail customer behaviour using transaction, loyalty and product data. The goal is to identify meaningful segments and product characteristics associated with sales.',
        bullets: [
          'Customer value is not one number; lifestage and premium status matter.',
          'Product pack size and brand can change the sales story.',
          'Recommendations should follow from the data, not only from a segmentation label.',
        ],
      },
      {
        title: 'Dataset and data source',
        body: 'The project uses Quantium retail transaction and loyalty data. The notebook contains the analysis and visualisations.',
        bullets: [
          'The analysis merges multiple datasets into an analytical view.',
          'The notebook extracts PACK_SIZE and Brand fields from product data.',
          'The repository is notebook-centric; no deployed dashboard or API is included.',
        ],
      },
      {
        title: 'Analysis and findings',
        body: 'The notebook explores customer segments, sales by lifestage/premium status, brand and pack size, and translates patterns into recommendations.',
        bullets: [
          'The analysis looks at total sales, customer counts and segment comparisons.',
          'Pack-size and brand fields are used to interpret product performance.',
          'The README identifies mainstream customers, Kettle brand and 175g packs as key drivers in the summary.',
          'The notebook’s findings and recommendations are the primary evidence; this site does not invent additional market figures.',
        ],
      },
      {
        title: 'Technical implementation and limitations',
        body: 'The implementation is a Python notebook using Pandas, NumPy, Matplotlib and Seaborn. There is no production pipeline or dashboard.',
        bullets: [
          'No public deployment is claimed.',
          'The analysis is exploratory; segment definitions and causal claims should be validated with business data.',
          'Next steps: a repeatable data pipeline, a customer-level model, and a dashboard tied to a decision cadence.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'Quantium_retail_analytics.ipynb',
    ],
  },
  {
    slug: 'patient-admissions-billing-analysis',
    title: 'Patient Admissions & Billing Analysis',
    shortDescription:
      'An Excel-based healthcare operations and financial analysis of admissions, billing, demographics and service patterns.',
    description:
      'A healthcare analytics project using Power Query, PivotTables and interactive slicers on a 47,000+ patient-record dataset. The dashboard supports operational and financial pattern discovery.',
    problem:
      'Healthcare administrators need a readable view of admissions, billing and service patterns to spot operational and financial issues without manually filtering raw rows.',
    approach:
      'Load and clean the healthcare dataset, model admissions/billing measures with Power Query and PivotTables, add interactive slicers/KPIs, and interpret operational and financial patterns.',
    categories: ['analytics'],
    featured: false,
    visual: 'dashboard',
    image: '/images/excel-dashboard.webp',
    imageAlt:
      'Excel patient admissions and billing dashboard with KPI and chart views',
    technologies: [
      'Excel',
      'Power Query',
      'PivotTables',
      'Slicers',
      'KPI design',
      'Healthcare analytics',
    ],
    metrics: [
      { label: 'Records analysed', value: '47,000+', note: 'Healthcare dataset' },
      { label: 'Core techniques', value: 'Power Query', note: 'PivotTables and slicers' },
      { label: 'Deliverable', value: 'Dashboard', note: 'Excel workbook' },
    ],
    status: 'Excel workbook and screenshots; no deployment',
    repository: 'https://github.com/wangarikamau/Healthcare-Patient-Admissions-Billing-Analysis-Dashboard-Excel-',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'Healthcare operations and finance teams need a practical view of admissions, billing and service use. This project demonstrates a dashboard-led analysis in a spreadsheet environment.',
        bullets: [
          'The analysis is about pattern discovery and communication, not clinical decision support.',
          'Interactive views help users test questions without rebuilding a report each time.',
          'Data quality and business definitions still matter.',
        ],
      },
      {
        title: 'Dataset and data preparation',
        body: 'The repository includes a healthcare dataset and an Excel dashboard. The README describes an interactive analysis of 47,000+ patient records using Power Query, PivotTables and slicers.',
        bullets: [
          'Power Query is used for data preparation/loading.',
          'PivotTables summarise admissions, billing and demographics.',
          'Slicers provide interactive filtering.',
        ],
        callout: 'The public README is brief and the workbook is the primary artifact. This site does not claim specific clinical, cost or outcome findings that are not documented.',
      },
      {
        title: 'Dashboard and limitations',
        body: 'The workbook is designed as an operations/finance dashboard. The repository includes screenshots of the dashboard.',
        bullets: [
          'No public deployment is claimed.',
          'The analysis depends on the data dictionary and refresh process; those are not fully documented in the public README.',
          'Next steps: document KPIs/definitions, add refresh automation, and validate the workbook against source data.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'dashboard/Patient Healthcare Admissions and Billing Analysis.xlsx',
      'data/healthcare_dataset.csv',
      'screenshots/',
    ],
  },
  {
    slug: 'truck-fleet-operations',
    title: 'Truck Fleet Operations',
    shortDescription:
      'A fleet analytics project integrating finance, maintenance, utilization and resale data into a keep/sell/inspect decision view.',
    description:
      'A data-analysis and decision-support case study combining six operational datasets into a truck-level master table, with engineered cost/utilization/equity metrics and rule-based recommendations.',
    problem:
      'Fleet managers need to decide whether a truck should be kept, sold or inspected. The decision depends on maintenance cost, utilization, revenue, remaining finance and resale value.',
    approach:
      'Clean Excel data, load it into SQLite, aggregate to one row per truck, engineer cost-per-mile/equity/utilization metrics, apply transparent decision rules and export a recommendation table.',
    categories: ['data-science'],
    featured: false,
    visual: 'analysis',
    imageAlt:
      'Truck fleet operations visual showing operational data, metrics and keep/sell/inspect decision logic',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'SQLite',
      'SQL',
      'Excel',
      'Decision support',
    ],
    status: 'Notebook and analysis workbook; no deployment',
    repository: 'https://github.com/wangarikamau/Truck_Fleet_Operations',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'A truck can generate value and cost at the same time. Poor maintenance, low utilization or negative equity can make an asset a liability. The project frames a keep/sell/inspect decision.',
        bullets: [
          'The decision should combine financial and operational evidence.',
          'Rules need to be transparent so reviewers can challenge them.',
          'The output should be a working table, not only a narrative.',
        ],
      },
      {
        title: 'Data and integration',
        body: 'The project combines truck finance, maintenance purchase orders, distance traveled, weekly odometer, stub/revenue and paper/resale data.',
        bullets: [
          'Six datasets are cleaned and integrated.',
          'SQLite is used for aggregation.',
          'The master table is one row per truck.',
        ],
        callout: 'The README documents the integration and decision logic. The notebook contains the implementation and a RandomForest component; this site does not claim a validated production model.',
      },
      {
        title: 'Metrics and decision logic',
        body: 'Engineered metrics include total maintenance cost, repair frequency, miles driven, maintenance cost per mile, revenue per truck, equity and utilization.',
        bullets: [
          'Sell logic considers high maintenance cost, low utilization and positive equity.',
          'Keep logic considers moderate costs, active usage and negative equity.',
          'Inspect logic handles borderline or unexplained cases.',
        ],
      },
      {
        title: 'Limitations and next steps',
        body: 'This is an analysis/decision-support project, not a deployed fleet-management system.',
        bullets: [
          'The rule thresholds and data quality need validation with real fleet data.',
          'The RandomForest component is not presented as a deployed or externally validated model.',
          'Next steps: backtesting, sensitivity analysis, a review workflow and integration with maintenance/finance systems.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'truckrecommendations (1).ipynb',
      'Truck_Recommendations_Final_Report (2).xlsx',
      'Data/',
    ],
  },
  {
    slug: 'job-market-analysis',
    title: 'Job Market Analysis',
    shortDescription:
      'An API-driven analysis of remote job listings, skills, salary patterns and hiring geography using the Remote OK API.',
    description:
      'A data-science exploration that calls the Remote OK API, cleans noisy listing data, and analyses in-demand skills, salary signals, location patterns and company concentration.',
    problem:
      'Remote-work claims can be broad. This project asks what job-listing data actually shows about skills, pay, location and hiring concentration.',
    approach:
      'Call the Remote OK API, clean/filter records and missing values, analyse skills and salaries, compare locations and companies, and summarize strategic takeaways.',
    categories: ['data-science'],
    featured: false,
    visual: 'analysis',
    imageAlt:
      'Job market analysis visual showing skills, salaries, locations and hiring companies',
    technologies: [
      'Python',
      'Requests',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'REST API',
      'EDA',
    ],
    status: 'Notebook analysis; no deployment',
    repository: 'https://github.com/wangarikamau/job_market_analysis',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'The project explores remote job listings to understand demand, pay and geography. It is an API-based EDA exercise rather than a live labour-market data product.',
        bullets: [
          'API data can be noisy, incomplete and subject to sampling.',
          'Salary fields may be missing or formatted inconsistently.',
          'Findings should be read as listings observed, not total employment.',
        ],
      },
      {
        title: 'Data collection and cleaning',
        body: 'The notebook calls the Remote OK API and cleans the response before analysis. The README notes noise such as non-skill tags and missing salaries.',
        bullets: [
          'Records are filtered and cleaned before aggregation.',
          'Skills are parsed from listing data.',
          'Missing salary values are handled before salary analysis.',
        ],
        callout: 'The repository contains the notebook and summary visualisations. The exact API query, pagination and sampling method are best read from the notebook; this site does not assert a representative sample claim.',
      },
      {
        title: 'Analysis and findings',
        body: 'The analysis examines frequent skills, average salary by skill, job locations, top hiring companies and strategic takeaways.',
        bullets: [
          'The README highlights Python/SQL demand, niche/high-value skills and a regional remote pattern.',
          'A small group of companies accounts for a large share of listings in the analysis.',
          'The findings are descriptive and data-vintage dependent.',
        ],
      },
      {
        title: 'Technical implementation and limitations',
        body: 'The implementation is a Python notebook using Requests, Pandas, Matplotlib, Seaborn and Plotly. There is no deployed application.',
        bullets: [
          'No public deployment is claimed.',
          'API data changes over time; reproducibility requires a saved snapshot or documented query.',
          'Next steps: save raw responses, add data-quality checks, normalize salary bands and publish a reproducible report.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'Notebook/Job_Market_Analysis.ipynb',
      'visualizations/',
    ],
  },
  {
    slug: 'jumia-operations-analysis',
    title: 'Jumia Operations Analysis',
    shortDescription:
      'A Jumia operations analysis covering order cleaning, total-sale feature engineering, EDA and a Tableau dashboard.',
    description:
      'An analytics case study using a 400-order Jumia dataset: clean and impute missing values, filter delivered orders, create a total-sale feature, explore operations and present an interactive Tableau dashboard.',
    problem:
      'Operations teams need to understand delivery, sales, customer experience and marketing performance from a single operational view, and turn it into actionable priorities.',
    approach:
      'Clean and impute the dataset, create a total-sale feature, filter to delivered orders, run EDA, generate recommendations and build an interactive Tableau dashboard.',
    categories: ['analytics'],
    featured: false,
    visual: 'analysis',
    imageAlt:
      'Jumia operations analysis visual showing data cleaning, insights and a Tableau dashboard',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Tableau',
      'Operations analytics',
    ],
    status: 'Analysis and Tableau dashboard; no public URL',
    repository: 'https://github.com/wangarikamau/jumia-operation-analysis',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'The project evaluates Jumia operations across delivery, sales, customer experience and marketing to identify opportunities for growth, cost reduction and retention.',
        bullets: [
          'The analysis is business-driven rather than a generic dashboard exercise.',
          'Cleaning decisions affect revenue and delivery metrics.',
          'Recommendations should follow from patterns in the data.',
        ],
      },
      {
        title: 'Data and cleaning',
        body: 'The repository includes a cleaned Jumia dataset and a notebook. The README describes 400 order records and 22 features, with median/mode imputation, deduplication, filtering to delivered orders and a total-sale calculation.',
        bullets: [
          'total_sale = (product_price − discount) × quantity.',
          'Missing numeric values are median-imputed; categorical missing values are mode-imputed.',
          'Rows missing critical IDs are dropped and duplicates are removed.',
        ],
        callout: 'The README is the primary summary. This site does not assert specific sales, delivery or campaign-conversion figures that are not documented in the repository.',
      },
      {
        title: 'Analysis, dashboard and limitations',
        body: 'The notebook explores categories, cities, delivery time, discounts and campaigns. The README points to an interactive Tableau dashboard with KPIs and filters.',
        bullets: [
          'The dashboard includes total revenue, average delivery time, delivery success rate, top cities/categories and filters.',
          'Business recommendations cover warehouse capacity, beauty promotions, distant-city fulfilment, flash sales and digital payments.',
          'There is no public deployment claimed; the Tableau dashboard link is in the repository.',
          'Next steps: validate the 400-record sample, document data definitions, and add refresh/governance for operational use.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'DATA/clean_jumia_dataset.csv',
      'NOTEBOOKS/cleaned_jumia_dataset.ipynb',
      'DASHBOARD/Tableau_Dashboard_Link.md',
    ],
  },
  {
    slug: 'restaurant-order-analysis',
    title: 'Restaurant Order Analysis',
    shortDescription:
      'A relational SQL project designing a restaurant database and analysing menu, order and customer patterns.',
    description:
      'A data-engineering and SQL exercise creating a restaurant schema, populating menu/order tables, and running joins and aggregations to analyse pricing, order volume and top-performing items.',
    problem:
      'A restaurant’s menu and order data live in related tables. SQL can answer commercial questions about popular items, order patterns and high-value transactions when the schema is designed well.',
    approach:
      'Design a relational schema with primary keys and data types, populate tables, run exploratory checks and advanced joins/aggregations for menu, order and customer questions.',
    categories: ['data-engineering'],
    featured: false,
    visual: 'sql',
    imageAlt:
      'Restaurant order analysis visual showing a relational schema and SQL query patterns',
    technologies: [
      'SQL',
      'MySQL',
      'Relational modelling',
      'DDL/DML',
      'Joins',
      'GROUP BY/HAVING',
    ],
    status: 'SQL scripts; no deployment',
    repository: 'https://github.com/wangarikamau/Restaurant_Order_Analysis',
    caseStudy: [
      {
        title: 'Problem statement',
        body: 'The project uses a restaurant menu/order dataset to explore product performance, ordering patterns and recommendations. The emphasis is on relational data modelling and SQL analysis.',
        bullets: [
          'Menu and order data need a clean schema before analysis.',
          'Joins connect menu items to order details.',
          'Aggregations answer commercial questions such as top items and large orders.',
        ],
      },
      {
        title: 'Schema, analysis and limitations',
        body: 'The repository includes SQL scripts for schema creation/population, exploratory queries and advanced join/aggregation queries.',
        bullets: [
          'The schema design includes primary keys and appropriate data types.',
          'Queries cover menu pricing, category distributions, order volume, unique orders and top items.',
          'The README notes the analysis period and large-order examples.',
          'There is no deployed application; the deliverable is SQL and documentation.',
          'Next steps: add data-quality constraints, indexes, a tested seed process and a reproducible query library.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'create_restaurant_db.sql',
      'order and menu.sql',
      'aggregate table.sql',
    ],
  },
  {
    slug: 'healthcare-dataset-cleaning',
    title: 'Healthcare Dataset Cleaning & Visualization',
    shortDescription:
      'A healthcare data cleaning and EDA notebook covering missing values, text-to-number conversion and visual patterns in income, insurance and checkups.',
    description:
      'An introductory healthcare data-science project that cleans a real-world dataset, converts text-based entries to numeric format, checks distributions and visualizes patterns related to income, insurance and health checkups.',
    problem:
      'Healthcare data often arrives with text-coded fields, missing values and inconsistent types. Cleaning and EDA establish a usable analytical view before any modelling question is asked.',
    approach:
      'Load the dataset, inspect and rename columns, handle missing values, convert text-based entries, summarize distributions and create exploratory visualisations.',
    categories: ['data-science'],
    featured: false,
    visual: 'analysis',
    imageAlt:
      'Healthcare dataset cleaning and visualization notebook with charts and data summaries',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Data cleaning',
      'EDA',
    ],
    status: 'Notebook analysis; no deployment',
    repository: 'https://github.com/wangarikamau/Healthcare-dataset-cleaning-and-visualization',
    caseStudy: [
      {
        title: 'Problem statement and approach',
        body: 'This project demonstrates a practical healthcare data-cleaning and EDA workflow. It focuses on making a messy real-world dataset usable and communicating patterns clearly.',
        bullets: [
          'The work covers missing-value handling and type conversion.',
          'EDA examines income, insurance and health-checkup patterns.',
          'No model or deployment is claimed.',
        ],
      },
      {
        title: 'Notebook and limitations',
        body: 'The repository contains a cleaned CSV and a Jupyter notebook with cleaning, statistics and visualization cells.',
        bullets: [
          'No public deployment is claimed.',
          'The analysis is exploratory; causal or clinical conclusions are not supported.',
          'Next steps: document data provenance, add validation checks and extend the analysis to a clearly defined question.',
        ],
      },
    ],
    evidence: [
      'README.md',
      'healthcare.ipynb',
      'cleaned_healthcare.csv',
    ],
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);

export const featuredProjects = projects.filter((project) => project.featured);

export const categoryLabel = (id: CategoryId): string =>
  categories.find((category) => category.id === id)?.label ?? id;
