// Edit this file to add or change projects. Everything on the page is generated from it.
// FLAGSHIP has its own section (screenshots in img/clickml). FEATURED and EARLIER become cards.
// status: "shipped" = finished project, "next" = planned (shown with a "Next up" badge).
// links: add { github: "https://...", live: "https://..." } only where they exist; buttons appear automatically.
// links.liveLabel changes the live button's text. media: optional phone screenshots shown at the top of the case study.
// The Tably friends' page demo is built from ./tably-demo-src (see its README.md); the built files are in ./tably.

// The flagship project: shown as its own section with a screenshot tour; #clickml opens its case study.
window.FLAGSHIP = {
  id: "clickml",
  status: "shipped",
  title: "ClickML: the easiest and fastest way to build a predictive model",
  tagline: "Pick your data, choose the column you want predicted and press Train. ClickML tries the algorithms for you, checks whether the model is only memorising, and gives you something you can use straight away. No code, no install, no account. The free demo runs on sample datasets, entirely in your browser.",
  metric: "From data to a tested model in three clicks",
  links: { live: "https://clickml.mazen-karim-20033.workers.dev", liveLabel: "Try the free demo" },
  steps: [
    { h: "Pick your data", t: "A CSV file. The online demo comes with sample datasets." },
    { h: "Pick what to predict", t: "A yes/no, a category or a number. ClickML works out which." },
    { h: "Press Train", t: "It compares algorithms, keeps the best and says how far to trust it." }
  ],
  tour: [
    { tab: "Visual flows", src: "flow", w: 2160, h: 1350, h3: "Build the whole pipeline by clicking", t: "Drag steps onto a canvas, or let ClickML suggest the next one. Steps connect themselves, every step shows its result, and only what changed runs again. Cleaned data becomes a dataset of its own." },
    { tab: "Auto ML", src: "leaderboard", w: 1395, h: 939, h3: "14 algorithms, one leaderboard", t: "Thorough mode compares XGBoost, LightGBM, SVM, a neural network with dropout and more, marks which ones are overfitting, and lets you switch to any of them or fine-tune it." },
    { tab: "Lab", src: "lab", w: 2160, h: 1350, h3: "Three clicks to a model", t: "The Lab is a guided page: data, target, train. It explains why it treats the problem as classification or regression and which columns it will learn from." },
    { tab: "Train vs test", src: "evaluate", w: 1395, h: 660, h3: "Know whether to believe it", t: "Evaluation puts training scores beside test scores and says in plain words whether the model fits well, overfits or underfits, with a confusion matrix and ROC curve." },
    { tab: "Learning curves", src: "curves", w: 2160, h: 1350, h3: "See the moment it starts memorising", t: "Curves replay how a model learned. When error on new rows turns upward, ClickML says so, names the round, and tries more cautious settings by itself." },
    { tab: "NN Studio", src: "nn", w: 1203, h: 986, h3: "Design a neural network and watch it learn", t: "Choose 1 to 20 layers and watch the connections settle epoch by epoch, with dropout and early stopping against overfitting. Train it further or send it to your flow." },
    { tab: "Use the model", src: "predict", w: 2160, h: 1269, h3: "Fill in a form, get a prediction", t: "Saved models are versioned, show how good they are, and come with a form that predicts a new case with the probability of each answer." },
    { tab: "Forecasting", src: "forecast", w: 1350, h: 863, h3: "Forecast the months ahead", t: "Several methods are tested on recent periods they never saw. The most accurate one forecasts, with a likely range around it." },
    { tab: "Patterns", src: "cluster", w: 810, h: 503, h3: "Find groups and unusual rows", t: "Clustering finds kinds of customer with nothing to predict; anomaly detection flags the rows that look least like the rest; PCA simplifies wide tables." },
    { tab: "Charts", src: "charts", w: 2160, h: 1350, h3: "Charts that explain themselves", t: "Click a column, or two. ClickML picks the chart and writes what it shows in a sentence." },
    { tab: "Datasets", src: "datasets", w: 2160, h: 1350, h3: "Know your data first", t: "Every dataset opens with completeness and a distribution for each column." },
    { tab: "Templates", src: "templates", w: 2160, h: 1350, h3: "Start from a working example", t: "Churn, house prices, customer groups, unusual transactions, sales forecasting and data cleaning, ready to run." }
  ],
  features: ["37 step types", "31 classification and regression algorithms", "Grid, random and halving search", "Feature importance", "Cross-validation", "Model registry with versions", "Run history and caching", "Runs fully in the browser", "Server edition: sign-in, teams, schedules", "Server edition: sandboxed Python steps", "Optional LLM help with a local model or your own key", "424 backend and 82 frontend tests"],
  tags: ["Python", "FastAPI", "scikit-learn", "XGBoost", "LightGBM", "pandas", "React + TypeScript", "React Flow", "Pyodide", "Cloudflare"],
  pipeline: ["Your CSV", "Clean and reshape", "Auto ML or your own network", "Train vs test check", "Save and predict"],
  sections: [
    { h: "Problem", t: "Building a predictive model usually means writing code, installing libraries and knowing which of dozens of algorithms to try, and the tools that hide all that often hide whether the result can be trusted. I wanted someone with a spreadsheet and a question to get an honest answer in minutes." },
    { h: "What it does", t: "You bring in a table, look at it, clean it, train and tune models, and use them, all by clicking. It covers classification, regression, forecasting, clustering, anomaly detection and dimensionality reduction. Everything can be done as a visual flow or through shorter guided pages (the Lab and NN Studio)." },
    { h: "Key decisions", t: "A flow is plain JSON and every step is one Python class in a registry, so adding a step needs no change to the runner, the API or the interface. Results are cached by what went into them, so only changed steps run again. The free edition runs the unchanged FastAPI backend inside the page with Pyodide: there is no server to pay for and no data to protect, because it never leaves the device and is cleared when the tab closes. Test rows are held back, and every model is graded by the gap between training and new rows." },
    { h: "Measured results", t: "On the 891-row Titanic sample, Thorough mode compared 14 algorithms in under a minute on my laptop. The one it kept scored 83% on rows it never trained on, against 85% on its training rows. 424 backend and 82 frontend tests pass." },
    { h: "What went wrong", t: "Models trained on the Titanic names and ticket numbers looked nearly perfect on training rows and about 84% on test rows: they were memorising. That led to the train-versus-test columns and the fit badge. Dropout needed PyTorch, which cannot run in a browser, so I wrote the dropout training loop in NumPy. An early browser version kept data after the tab closed; it now keeps nothing." },
    { h: "Limits", t: "The first visit downloads about 35 MB. The public demo works with sample datasets only; uploading your own is turned off there. It is held in the tab's memory and clears when you close it. Python steps, AI steps and schedules need the self-hosted server edition. The best-scoring model can still be one that overfits; the badge says so and the others are one click away. Easy and fast are what it is designed for: I have not run a user study or timed it against other tools." },
    { h: "Try it", t: "Open ClickML, go to the Lab, pick the Titanic sample, choose Survived and press Train. Then try NN Studio, or open a template from the Flow page." }
  ]
};

window.FEATURED = [
  {
    id: "procura",
    status: "shipped",
    title: "Procura AI: procurement review where the AI never decides",
    tagline: "An assistant that checks purchase requests against company policy and hands a reviewer an evidence-backed assessment. A person always makes the decision, and the database enforces it.",
    metric: "0 false approvals across 40 test scenarios",
    tags: ["FastAPI", "Postgres + pgvector", "RAG", "LLM evaluation", "React + TypeScript"],
    pipeline: ["Documents", "Rules + policy retrieval", "LLM reasoning, schema-checked", "Evidence verifier", "Human decision"],
    sections: [
      { h: "Problem", t: "Reviewing purchase requests against long policy documents is slow and inconsistent, which makes it tempting to let an AI approve them. That is the wrong product: a wrong approval spends real money, and a language model can state a violation that does not exist or miss one that does. So the rule came first: the AI advises, a person decides, and the system must make the opposite impossible, not just unlikely." },
      { h: "What it does", t: "It reads quotations and requests, retrieves the policy clauses that apply, runs deterministic checks, and asks a language model only about judgement calls. Every finding quotes the clause it relies on. Only deterministic rules may mark a confirmed violation; the model can at most raise a potential or inconclusive finding. The reviewer sees the assessment and, separately, their own decision panel." },
      { h: "Key decisions", t: "Rules first, model second. Database triggers keep the audit log append-only, make assessments and decisions immutable, and refuse to mark a request approved without a matching human decision. An evidence verifier drops any model claim that does not quote a clause it was shown or that introduces numbers the evidence does not contain. Retrieval, thresholds and prompts were chosen from benchmarks on frozen, labelled data, not by intuition." },
      { h: "Measured results", t: "On synthetic data: plain vector search beat keyword search and hybrid fusion (MRR 0.790 against 0.585 and 0.670 on 35 held-out questions). The deterministic rules found all 35 expected findings in 40 scenarios with no false alarms. No gold violation was approved (0 of 12; with a sample that small, the 95% interval still allows up to 24%). With a real model (gpt-oss-120b on Groq) three repeat runs had zero failed calls and zero false approvals, but the model's own potential-violation findings varied from run to run (4, 3, 2)." },
      { h: "What went wrong", t: "My first prompt made the model raise 29 speculative violations; the revised prompt cut that to between 1 and 4, and I corrected my own earlier claim after repeating the runs. A smaller model invented figures in 3 of 49 claims and the verifier caught all three. My first duplicate detector flagged every legitimate reorder. A test assertion I had written could never fail. A benchmark document cited a figure that the report file contradicted. Each is documented and fixed." },
      { h: "Limits", t: "All data is synthetic and the rules share an author with the test scenarios, so results show behaviour on this corpus, not on real documents. The live demo is a recorded, read-only snapshot with the keyword-based mock AI, not a running backend. Sign-in is a demo persona picker, not real authentication. Not load-tested, no scanned documents, no browser end-to-end tests." },
      { h: "Try it", t: "Open the live demo to browse the review queue, an AI assessment with its evidence, the separate human decision panel, vendors, analytics and the audit log. The full app, with creating requests, live policy search and recording decisions, runs locally (setup is in the README). The repository includes a full write-up with every figure traced to a report file." }
    ],
    links: { github: "https://github.com/mazenkarim20033-arch/procura-ai", live: "https://mazenkarim20033-arch.github.io/procura-ai/" }
  },
  {
    id: "hindsight",
    status: "shipped",
    title: "Hindsight: forecasts you can check, and order decisions you can review",
    tagline: "A forecasting and ordering tool where every claim carries a measurement. It replays the past so each earlier forecast only sees what was known then, turns the forecast into order advice from your own costs and stock, checks whether the forecast still holds, and keeps a tamper-evident record of each decision. English and right-to-left Arabic.",
    metric: "On 100 real items: 32.9% average miss against 33.9% for a simple weekday rule, a small edge with a 95% interval above zero",
    tags: ["Python", "LightGBM", "Conformal prediction", "SHAP", "FastAPI", "React + TypeScript", "Inventory optimisation", "Arabic / RTL"],
    pipeline: ["Sales file (CSV or Excel): columns found, quality checks", "Rolling replay: past dates only", "LightGBM vs simple rules, conformal ranges", "Order advice and what-if changes", "Health monitor and tamper-evident decision log"],
    sections: [
      { h: "Problem", t: "Forecasting tools show one number and a label that says AI, and a shop owner cannot tell whether to trust it. Nothing connects that number to a decision (how much to order), or the decision to what happened afterwards. I wanted to answer a narrower question honestly: if I had used this forecast over the last two years, how often would it have been right, would a simple rule have done as well, and what would the orders it suggested have cost? The idea started from SENTINEL, which needs sensor data most factories do not record. Sales history is something almost every business has." },
      { h: "What it does", t: "A dashboard forecasts the next days per item with a range, a plain-language reason and alerts for unusual days. The Orders page asks one question (how many days a delivery takes) and answers in one sentence how much to order for each item, with every assumption labelled; four what-if buttons (sales up or down 20%, delivery 5 days late, 30% less stock) answer in plain sentences. A Reliability page says Healthy, Watch or Action needed from recent error and range coverage, and can test a retrained model without ever switching to it. A Decision log keeps an append-only record of each decision and, later, what actually happened. The importer reads messy files: Arabic or English headers, items named by several columns, duplicate rows, price, cost and stock columns, data-quality findings, and saved column mappings. A replay lab, holiday effects and a scorecard against a simple rule remain." },
      { h: "Key decisions", t: "Every replay date hands the forecaster a copy of the history up to that date and nothing else, with tests that change later data and check earlier forecasts, alerts and health statuses do not move. A simple weekday rule is always compared, and if it wins the scorecard says so. Order advice uses the newsvendor result (the cost-optimal stock is a demand quantile), checked against brute force; missing costs are never silently zero, defaults are reported, and without costs no money figures are shown. What-if scenarios are pure functions on copies of the inputs and are always labelled hypothetical; a price elasticity must be typed in, never inferred. The health status comes only from error-based signals, because demand drift fired on 64% of item-days while the forecast was fine on most of them. The server recomputes every recommendation before it is logged, and the log is append-only with a hash chain, so edits are detectable (tamper-evident, not tamper-proof)." },
      { h: "Measured results", t: "On 100 real Walmart items from the public M5 data (each added up over 10 stores, picked by a fixed rule written before any forecast was run), scored over the last 730 days with nothing tuned: the learning model's average miss was 32.9% of sales against 33.9% for the best simple rule (gain 1.0 point, 95% interval 0.2 to 1.6, ahead on 88% of replay dates, lower error on 87 of 100 items). At store level the edge is larger (7.5% against 9.8%). The 80% ranges held on 79.9% of days and the 90% ranges on 89.7%. A stated 95% order service level held 94.1% at a 3-day cover and 92.4% at 28 days: slightly under target, and the app shows that table. On synthetic data an injected 50% rise or 30% fall took a median of 3 and 6 days to leave Healthy." },
      { h: "What went wrong", t: "My first demo used 10 store series, where everything looks easy. Switching to real items showed errors of about a third of sales, a learning-model edge of about 1 point instead of 2 to 3, and, on a 10-item sample, a tie with the simple rule; it needed 100 items to have enough to learn from. I reported all of it. My first health monitor flagged half of all item-days because single-item sales are noisy, so each signal now must also be unusual for that item's own history; the fixed-limit result stays in the report. Earlier: a replay on every 7th day made every origin a Sunday, a baseline bug on short histories, store names like CA_1 read as numbers, and a first interface that looked like a template. The decision-log page showed a failure box in the public demo until an integration sweep caught it." },
      { h: "Limits", t: "The data is US retail, so nothing here is evidence about Egyptian shops; the Egyptian calendar is tested only on a labelled synthetic dataset. No real business has used it, so the money figures use costs a user types in, and the sample has no prices or stock. Sales are not demand: a stock-out hides demand. What-if results are arithmetic on assumptions, not forecasts. The learning model ran with default settings and its edge on single items is small. Health limits are conventions, not validated on real shops. The Arabic text has not been reviewed by a native speaker. The public demo plays back recorded results and cannot load files or keep a log." },
      { h: "Try it", t: "Open the live demo and start on Orders: press a what-if button, then open Reliability and the Dashboard. The repository has a project overview, model card, data dictionary, evaluation plan (what is proven and what studies are still needed), an interview guide, 211 Python and 44 front-end tests, and an accessibility audit of every screen in light and dark." }
    ],
    links: { github: "https://github.com/mazenkarim20033-arch/hindsight-forecast-monitoring", live: "https://mazenkarim20033-arch.github.io/hindsight-forecast-monitoring/" }
  },
  {
    id: "sentinel",
    status: "shipped",
    title: "SENTINEL: predictive maintenance with an evaluation you can check",
    tagline: "Estimates how many cycles a machine has left, warns early, says how uncertain it is, and explains itself. Built on NASA's simulated turbofan data, with a replay screen in which the model never sees the future.",
    metric: "Test RMSE 13.8 cycles against 43.1 for a constant guess (FD001)",
    tags: ["Python", "LightGBM", "PyTorch", "SHAP", "Conformal prediction", "FastAPI", "React + TypeScript"],
    pipeline: ["Engine sensor histories", "Per-regime normalisation, causal windows", "LightGBM, GRU, LSTM", "Conformal intervals + SHAP", "Replay UI that hides the future"],
    sections: [
      { h: "Problem", t: "Servicing a machine too early wastes useful life; too late risks failure. Most predictive-maintenance demos report one accuracy number, often inflated by leakage between training and test data. I wanted the opposite: a system where every claim can be checked, including the claims about what it does not do." },
      { h: "What it does", t: "On NASA's simulated C-MAPSS engines it estimates remaining cycles, raises warning levels, flags unusual sensor behaviour, gives 80% and 90% intervals, and explains each prediction with SHAP. A web app shows the whole fleet on one remaining-life axis, and a replay lab steps through an engine cycle by cycle: the server cuts the history before the model runs, and a blind mode hides the true answer. Every figure is labelled as a prediction, ground truth, dataset signal or recorded benchmark." },
      { h: "Key decisions", t: "Engines are split by engine, never by row. Preprocessing is fitted on training engines only and normalised per operating regime. Windows are causal, with tests that change later rows and check earlier predictions do not move. Official test sets were evaluated once per final configuration and nothing was tuned on them. LightGBM is the default because it matches the deeper models within error at a fraction of the cost, not because they were shown to be worse. The pipeline is config-driven, so the same code ran on a second, non-engine dataset (batteries)." },
      { h: "Measured results", t: "On the official test sets, LightGBM reaches RMSE 13.75 cycles on FD001 (95% interval 11.6 to 15.6; a constant guess scores 43.1) and 25.65 on the hardest subset FD004 (22.8 to 28.2). LightGBM, Random Forest, GRU and LSTM are statistically indistinguishable on these test sets. In development, warnings at 30 cycles reached precision 0.97 and recall 0.83 with a median of 25 cycles of notice. Raw quantile intervals covered only 50 to 62% of cases when 80% was promised; conformal calibration fixed the average but stayed weak in mid-life, and the interface says so." },
      { h: "What went wrong", t: "A large gap between development and test error first looked like leakage. Diagnosing it showed my development metric had understated the test error, because the test set holds more engines with long remaining life, which a model trained on a 125-cycle cap cannot reach. Testing the whole stack found that an extreme sensor value crashed the API and that the first dashboard load took up to 25 seconds; a real-browser audit found contrast and labelling failures. All were fixed, and several of my own tests turned out to be wrong, including an assertion that could never fail." },
      { h: "Limits", t: "All data is simulated, so nothing here shows the methods work on real engines. A model trained on single-condition data failed on six-condition data (RMSE 56 to 61, worse than a constant guess), so models do not transfer without retraining. Deep models were tried on one dataset and not tuned. The battery result is four cells with no test set. Anomaly accuracy is known only for injected faults. There is no authentication or monitoring, and the public demo plays back recorded model output rather than running live." },
      { h: "Try it", t: "Open the live demo and use the Simulation lab: pick Evaluation mode to see the prediction, its interval and the ground truth side by side, or Blind mode to see only what an operator would. The repository has the case study, model card, dataset card, limitations, an interview guide, 200 automated tests and a generated report with every number traced to a run record." }
    ],
    links: { github: "https://github.com/mazenkarim20033-arch/sentinel-predictive-maintenance", live: "https://mazenkarim20033-arch.github.io/sentinel-predictive-maintenance/" }
  },
  {
    id: "tably",
    status: "shipped",
    title: "Tably: scan a receipt, share a link, friends pick what they ordered",
    tagline: "A phone app for splitting restaurant bills in Egypt. It reads a receipt on the phone, checks that the numbers add up, and gives friends a link where each person claims their items without installing anything or making an account. English and right-to-left Arabic.",
    metric: "Exact receipt reads: 38% to 85.8% on a synthetic test set",
    media: [
      { src: "img/tably-claim.jpg", w: 488, h: 975, alt: "The friends' page on a phone: a list of receipt items with who claimed each one, and a bar at the bottom showing what you owe and a Pay button.", caption: "Friends tap what they ordered; the total updates." },
      { src: "img/tably-pay.jpg", w: 488, h: 975, alt: "A pay sheet listing three ways to pay the host: InstaPay, Telda and cash.", caption: "Pick how to pay the host." },
      { src: "img/tably-arabic.jpg", w: 488, h: 975, alt: "The same page in Arabic, laid out right to left.", caption: "Arabic, right to left." }
    ],
    tags: ["TypeScript", "Expo / React Native", "Swift (Apple Vision)", "Cloudflare Workers + D1", "FastAPI (earlier backend)", "Receipt OCR", "Arabic / RTL"],
    pipeline: ["Photo, read on the phone", "Layout rebuilt from word positions", "Several readings, the one that adds up wins", "Doubtful amounts shown for one-tap review", "Share link: friends claim items, creator confirms payments"],
    sections: [
      { h: "Problem", t: "Splitting a restaurant bill in Egypt means someone does the arithmetic by hand, then chases friends for money. Receipts are hard to read automatically: Arabic and English mixed, prices before names, weighed items, service charge and VAT lines, and scanners that misread a digit. A wrong total is worse than no total, because it is someone's money." },
      { h: "What it does", t: "You photograph the receipt and the phone reads it with its own text recogniser. A reading engine rebuilds the table from word positions and tries several interpretations, and the one whose items add up to the printed totals wins. Amounts it is unsure about are marked with one-tap alternatives instead of being silently guessed. You share a link or QR code; friends open a web page, tap what they ordered, and see their total with tax, service and tip. They pay you by InstaPay, Telda, a wallet or cash, and you confirm what you see in your own bank." },
      { h: "Key decisions", t: "All money is integer piastres, and splits use largest-remainder so the parts always sum exactly. Only the server computes totals. Two people cannot claim the same item: the first version of the backend (FastAPI) locks the item row, and a test with 12 simultaneous claims has exactly one winner. The current backend is a Cloudflare Worker with a D1 database that follows the same rules. Payments are manual on purpose: a payment counts as paid only when the creator confirms it, and nothing locks until someone taps I've paid. Share links carry 192-bit random tokens and the creator's key is a separate 256-bit token stored hashed. An optional AI check sends only thin strips of the doubtful rows, never the whole photo, accepts only answers that match a candidate the engine already had, and applies one only if it makes the items add up. It is off by default, capped per install and per month, and has an Undo." },
      { h: "Measured results", t: "On a synthetic receipt set built from nine layout families, exact reads went from 38% with the first reader to 85.8% with the new engine. Layout rebuilding recovered 100% of 3,638 printed rows. The engine reads 11 hand-transcribed real Egyptian receipt layouts exactly when given clean text, and the median reading time was about 1 millisecond per receipt at the third milestone. Figures are from the repository's test documents." },
      { h: "What went wrong", t: "The same person wrote the synthetic generator and the engine's rules, so the synthetic set flatters the engine, and the docs say so. A first round on four receipts scanned on my phone found a comma read as a dot, a name in an unexpected script that dropped a whole row, and blank quantity cells on weighed items. Three of the five problems were engine bugs, not misreads, and were fixed as general rules. A small open vision model I tried as a verifier copied whichever candidate it was shown instead of reading, so the verifier only accepts answers that pass the arithmetic." },
      { h: "Limits", t: "Accuracy on real Apple Vision output is not yet measured: three of the four receipts in the first baseline were used while developing the engine, so they are not a held-out test, and the project's own plan asks for 30 or more unseen receipts. Android text reading (Google ML Kit) cannot read Arabic script. There are no user accounts, so losing the phone loses control of existing bills. Rate limits are per process. Automatic payments through a payment company are researched but not built. No penetration test or independent security review has been done, and it is not a certified financial product." },
      { h: "Try it", t: "The scanning happens in the phone app, which needs an iPhone or Android phone, so it cannot run in a browser. The demo link opens the part that does: the friends' page, running on an invented bill with three friends already on it. Join with a name, tap items, watch your total change, open the pay menu, tap I've paid and undo it, and switch to Arabic. It uses the project's own page code and its own total-splitting code, with the server replaced by a small stand-in inside the page, so nothing leaves your browser and it resets on reload. The repository has the receipt-engine write-up, security notes, a payments page that separates what works from what does not, and the plan for a model-assisted scan." }
    ],
    links: { github: "https://github.com/mazenkarim20033-arch/tably", live: "https://mazenkarim20033-arch.github.io/tably/", liveLabel: "Try the friends' page" }
  }

];

window.EARLIER = [
  {
    id: "cairo",
    status: "shipped",
    title: "Cairo House Price Predictor",
    tagline: "Regression model that estimates property prices from location, size and features, deployed as a web app.",
    metric: "Random Forest beat the linear baseline",
    tags: ["scikit-learn", "Pandas", "Streamlit"],
    pipeline: ["Property data", "Preprocessing", "Linear baseline", "Random Forest", "Streamlit app"],
    sections: [
      { h: "Problem", t: "Real estate prices in Cairo vary widely with location, size and property characteristics. The goal was a model that estimates price from structured property data." },
      { h: "Approach", t: "Full pipeline from data preparation to deployment. I started with Linear Regression as a baseline, then tried a Random Forest Regressor, which captured non-linear relationships far better." },
      { h: "Key decisions", t: "Start simple to set a baseline, identify where it fails on non-linear feature interactions, switch to an ensemble, and choose the final model by empirical comparison rather than preference." },
      { h: "Evaluation", t: "Compared both models on RMSE, MAE and R². Random Forest achieved significantly better predictive accuracy." },
      { h: "Deployment", t: "Shipped as a Streamlit app where users enter property details and get a price estimate in real time." },
      { h: "What I learned", t: "Why a baseline comes first, how ensembles help on non-linear data, the trade-off between simplicity and accuracy, and the end-to-end workflow of shipping an ML system." }
    ]
  },
  {
    id: "faces",
    status: "shipped",
    title: "Celebrity Face Recognition",
    tagline: "Deep learning image classifier that recognizes 18 celebrities, served through a web interface.",
    metric: "18 classes",
    tags: ["TensorFlow / Keras", "OpenCV", "Streamlit"],
    pipeline: ["Image dataset", "Preprocessing + augmentation", "CNN features", "Classifier", "Streamlit app"],
    sections: [
      { h: "Problem", t: "Identify and classify images of celebrities across multiple classes." },
      { h: "Approach", t: "Trained a computer vision classifier on a dataset of 18 celebrities. Applied image preprocessing and data augmentation to generalize better, and used a deep learning approach for feature extraction and classification." },
      { h: "Result", t: "A working image classification system that recognizes multiple identities, with a deployed interactive interface." }
    ]
  },
  {
    id: "chatbot",
    status: "shipped",
    title: "AI Chatbot",
    tagline: "Real-time conversational app built on the Groq API with LLaMA 3 models and session memory.",
    metric: "Groq + LLaMA 3",
    tags: ["Groq API", "LLaMA 3", "Streamlit"],
    pipeline: ["User message", "Session memory", "Groq API", "LLaMA 3", "Streamlit chat UI"],
    sections: [
      { h: "Overview", t: "An interactive chatbot web app in Python and Streamlit that holds real-time conversations and keeps chat history through session-based memory." },
      { h: "Features", t: "Fast inference on Groq-hosted LLaMA models, a clean chat UI, conversation memory, and API keys kept in environment secrets rather than in code." },
      { h: "What I learned", t: "Integrating LLMs into applications, working with APIs and authentication, managing conversational state in web apps, and handling secure configuration." }
    ]
  },
  {
    id: "salary",
    status: "shipped",
    title: "Tech Salary Predictor",
    tagline: "Regression model that estimates tech salaries from job features.",
    metric: "Regression on job listings",
    tags: ["scikit-learn", "Pandas", "Streamlit"],
    pipeline: ["Job listings", "Cleaning", "Preprocessing", "Regression", "Streamlit app"],
    sections: [
      { h: "Problem", t: "Predict salaries in the tech industry from job-related features." },
      { h: "Approach", t: "Cleaned and analyzed a dataset of tech job listings, applied preprocessing, trained regression models to estimate salary ranges, and evaluated them with standard regression metrics." },
      { h: "Result", t: "A model that estimates tech salaries with reasonable accuracy from input job features." }
    ]
  },
  {
    id: "social",
    status: "shipped",
    title: "Social Media Impact Analysis",
    tagline: "Text classifier predicting whether social media use affects students' academic life positively, neutrally or negatively.",
    metric: "3-class NLP classifier",
    tags: ["scikit-learn", "NLP", "Streamlit"],
    pipeline: ["Survey text", "Cleaning + preprocessing", "Feature extraction", "Classifier", "Streamlit app"],
    sections: [
      { h: "Problem", t: "Predict whether social media usage has a positive, neutral or negative impact on students' academic life." },
      { h: "Approach", t: "Built a supervised model on text features: data cleaning, text preprocessing and feature extraction before training classification models." },
      { h: "Result", t: "A reliable classifier that categorizes social media impact from user input." }
    ]
  }
];
