/* =========================================================
   ALL TEXT FOR THE DATA SIDE LIVES HERE.
   Edit words, numbers and links in this file only.
   - Sections render in this order, top (surface) to bottom (seabed).
   - `id` becomes the URL hash (#about, #projects ...). Keep ids lowercase.
   - `depth` is what the side meter shows (metres).
   - **double stars** make text bold.
   ========================================================= */
window.PORTFOLIO = {
  sections: [
    /* ---------------- 0 m : ABOUT ---------------- */
    {
      id: "about",
      title: "About",
      depth: 0,
      kicker: "Raw streams in, clarity out.",
      heading: "I build data platforms end to end, then design how people see them.",
      paragraphs: [
        "Final-year **B.Tech CSE (HCI & Gaming Technology)** student at **IIIT Nagpur**, graduating **2027** with an **8.2 CGPA**.",
        "I take data from raw files and event streams to tested, modelled tables and the ML or AI layer on top: **AWS, Databricks, dbt, PySpark, Kafka, PostgreSQL**. On the other side of the river I lead design teams for college fests with 20,000+ visitors.",
        "Open to **data engineering, data + AI engineering and data analyst internships**, remote or onsite."
      ],
      stats: [
        { value: "5.97M", label: "real NYC taxi trips through an AWS pipeline" },
        { value: "20.3M", label: "banking transactions in a Databricks lakehouse" },
        { value: "8x", label: "Databricks accreditations" },
        { value: "20,000+", label: "footfall at the fest I design-directed" }
      ],
      location: "Greater Hyderabad, Telangana · India",
      photo: { src: "images/web/me-data.webp", alt: "Tarun Challa, smiling, in a red tee", tag: "that's me" }
    },

    /* ---------------- 10 m : PROJECTS ---------------- */
    {
      id: "projects",
      title: "Projects",
      depth: 10,
      intro: "Six things I built end to end. Open a card for the details.",
      moreLink: { label: "All repos on GitHub", url: "https://github.com/FasterFlash" },
      projects: [
        {
          name: "NYC Taxi Data Lakehouse",
          platform: "AWS",
          year: "2026",
          pitch: "A batch lakehouse over **5,972,150 real NYC TLC trips**, from S3 landing to a Redshift star schema and QuickSight dashboards, for **under $1**.",
          stats: [
            { value: "5.97M", label: "real trips (Jan–Feb 2024)" },
            { value: "5.35%", label: "rows quarantined" },
            { value: "< $1", label: "total cloud spend" }
          ],
          stack: ["S3", "Glue (PySpark)", "Step Functions", "Redshift Serverless", "IAM", "QuickSight"],
          details: [
            "Built an AWS batch pipeline over **5,972,150 real NYC TLC trips** (Jan–Feb 2024): **S3** landing, **Glue PySpark ETL** run by **Step Functions** (crawler → ETL), per-service **IAM** roles; total spend **under $1**.",
            "Routed **319,758 rows (5.35%)** to a **quarantine table** via **5 first-match-wins rules** (negative amounts, time order, distance, passengers, rate code), keeping full auditability.",
            "Modelled a **Redshift Serverless star schema** (**5,651,178** fact rows) with **DISTKEY / SORTKEY** design, powering zone-level revenue dashboards in **QuickSight**."
          ],
          links: [],
          image: "" // add a screenshot path here later, e.g. "images/web/taxi-architecture.webp"
        },
        {
          name: "Credit Risk & Fraud Intelligence Lakehouse",
          platform: "Databricks + dbt",
          year: "2026",
          pitch: "A Medallion lakehouse over **20.3M simulated banking transactions**, with default and fraud models and an AI agent that answers risk questions through governed SQL.",
          stats: [
            { value: "20.3M", label: "transactions, 10,000 customers" },
            { value: "2–3 min", label: "dbt runtime, down from ~45 min" },
            { value: "0.80", label: "ROC-AUC, default model" }
          ],
          stack: ["Databricks", "Delta Lake", "dbt Cloud", "PySpark", "Unity Catalog", "MLflow", "LightGBM", "XGBoost", "LangGraph"],
          details: [
            "Built a **behavioural simulator** producing **20.3M synthetic banking transactions** (10,000 customers, 730 days) via **3 coordinated state machines** (NACH bounce → DPD → NPA).",
            "Designed a **Medallion lakehouse**: **Auto Loader** ingestion with rescued-data repair, **32 dbt models** (17 staging, 3 intermediate, 8 silver, 4 gold KPI) and **SCD Type 2** history via dbt snapshots.",
            "Cut transformation runtime from **~45 min to 2–3 min** by re-platforming PySpark jobs to **dbt on a SQL warehouse**; a **Databricks Workflows DAG** runs ML only after a green dbt build.",
            "Trained a **LightGBM default model** on **point-in-time-correct** features (**ROC-AUC 0.80, KS 0.47**) and XGBoost fraud models tracked in **MLflow**.",
            "Built a **LangGraph AI agent** that answers risk queries through **5 governed Unity Catalog SQL functions**."
          ],
          links: [{ label: "GitHub", url: "https://github.com/FasterFlash/credit-risk-fraud-detection" }]
        },
        {
          name: "StreamFlow 2.0",
          platform: "SaaS data platform + ML",
          year: "2026",
          pitch: "An **event-sourced warehouse** for a simulated SaaS business: every MRR, customer and cash number is rebuilt from raw events and reconciled to the source ledger.",
          stats: [
            { value: "8/8", label: "injected corruptions caught" },
            { value: "449K", label: "customer-weeks for churn models" },
            { value: "2.8x", label: "top-decile churn lift" }
          ],
          stack: ["Python", "PostgreSQL", "dbt", "SQL", "scikit-learn", "pytest", "Streamlit"],
          details: [
            "Engineered an **event-sourced pipeline**: Python engine with **deterministic counter-based (splitmix64) randomness** feeding an **append-only PostgreSQL bronze log**.",
            "Modelled **dbt silver/gold** layers (**SCD2 subscription state history**, **MRR bridge**) that rebuild MRR, customers and cash from raw events and **reconcile to the engine's own ledger**.",
            "Enforced data quality with **15 dbt data tests** and **50 pytest tests**; **mutation testing** caught **8/8** injected corruptions and a **leakage guard** caught **23,703** future-dated rows.",
            "Trained **gradient-boosted churn models** on **449K customer-weeks** with **time-split validation** (AUC **0.684**, **2.8x top-decile lift**) and a **champion/challenger** promotion rule.",
            "Shipped **MLOps monitoring** (**PSI** + outcome drift), a **T-learner uplift** model for retention targeting, and a trend forecast with **2.9% error** vs 20.6% for a flat baseline."
          ],
          links: [{ label: "GitHub", url: "https://github.com/FasterFlash/streamflow-2.0" }]
        },
        {
          name: "Binge Intelligence",
          platform: "Agentic analytics",
          year: "2026",
          pitch: "An **auditable AI analyst** for a streaming catalogue: a ReAct agent answers questions over simulated viewing data, with every tool scoped to the signed-in user and every answer logged.",
          stats: [
            { value: "20+", label: "agent tools" },
            { value: "4", label: "authorization scopes" },
            { value: "2,896", label: "titles in the catalogue" }
          ],
          stack: ["Python", "PostgreSQL + pgvector", "MinIO", "Docker", "Streamlit", "Groq / Gemini", "SSE"],
          details: [
            "Built a **framework-free ReAct agent** (~200 lines, **20+ tools**) over **2,896 titles**; each tool is bound to one of **4 authorization scopes**, with user IDs injected server-side.",
            "Added a **SQL-fallback validator** (single SELECT, blocklist, user filter, timeout, row cap) and **policy RAG** on **pgvector**.",
            "Logged **LLM-as-judge** verdicts, a **3-tier LLM fallback** streamed over **SSE**, and an **audit layer** rotated nightly to **MinIO**."
          ],
          links: [{ label: "GitHub", url: "https://github.com/FasterFlash/Binge-Intelligence" }]
        },
        {
          name: "Real-Time E-Commerce Observability",
          platform: "Streaming",
          year: "2026",
          pitch: "A **streaming platform** that watches a simulated online store live: events flow through Kafka, bad ones are caught, fixed and replayed, and anomalies raise alerts.",
          stats: [
            { value: "14", label: "Kafka topics" },
            { value: "10,550", label: "sessions streamed" },
            { value: "6", label: "anomaly detectors" }
          ],
          stack: ["Apache Kafka", "Airflow", "PostgreSQL", "MinIO", "Prometheus", "Grafana", "Streamlit", "Docker"],
          details: [
            "Streamed **10,550 simulated sessions** through **14 Kafka topics**; catalog validation routed **~3% bad events** to a **dead-letter queue** with correction and replay.",
            "Landed raw events in **MinIO**, Silver/Gold in **PostgreSQL** via idempotent **ON CONFLICT** inserts (**at-least-once**).",
            "Ran **6 anomaly detectors**, **Prometheus + Grafana**, **4 Airflow DAGs** (5-min alerting, daily reports) and **3 Streamlit dashboards** on **10+ Docker services**."
          ],
          links: [{ label: "GitHub", url: "https://github.com/FasterFlash/realtime_ecommerce_observability_platform" }]
        },
        {
          name: "Reflex",
          platform: "Live web app",
          year: "2026",
          pitch: "A live, **privacy-first** app that turns your **real Google Takeout** into a personal YouTube watch-history report. Try it with your own data.",
          stats: [
            { value: "Live", label: "public web app" },
            { value: "Real", label: "Google Takeout data" }
          ],
          stack: ["Python", "polars", "FastAPI", "SQLite", "Docker"],
          details: [
            "Live **privacy-first** app turning a user's **real Google Takeout** into a personal analytics report.",
            "Shows watch time as a **floor / estimate / ceiling** range, because Takeout records what you opened, not how long you watched."
          ],
          links: [
            { label: "Live demo", url: "https://reflex-k8nt.onrender.com/" },
            { label: "GitHub", url: "https://github.com/FasterFlash/reflex" }
          ]
        }
      ]
    },

    /* ---------------- 20 m : SKILLS ---------------- */
    {
      id: "skills",
      title: "Skills",
      depth: 20,
      intro: "What I reach for, layer by layer.",
      groups: [
        { name: "Data Engineering", items: ["SQL", "Python", "PySpark", "dbt", "Kafka", "Airflow", "Databricks (Delta, Auto Loader, Unity Catalog)"] },
        { name: "Modelling & Quality", items: ["Medallion", "Star Schema", "SCD Type 2", "Event Sourcing", "Reconciliation", "dbt tests", "pytest"] },
        { name: "Cloud & Storage", items: ["AWS S3", "Glue", "Redshift Serverless", "Step Functions", "IAM", "QuickSight", "PostgreSQL", "MinIO"] },
        { name: "AI / ML", items: ["ReAct Agents", "LangGraph", "RAG (pgvector)", "LLM-as-Judge", "LightGBM", "XGBoost", "scikit-learn", "MLflow"] },
        { name: "ML Ops", items: ["Time-Split Validation", "Leakage Tests", "Champion / Challenger", "PSI Drift", "Uplift (T-learner)"] },
        { name: "Tools", items: ["Docker", "Prometheus", "Grafana", "Streamlit", "Git", "Power BI"] }
      ],
      certsTitle: "Certifications",
      certs: [
        { name: "Databricks Accreditations (8x)", url: "https://credentials.databricks.com/profile/tarunchalla879474/wallet" },
        { name: "AWS Cloud Practitioner Essentials", url: "https://www.credly.com/users/fasterflash/badges/credly" },
        { name: "IBM Machine Learning Professional Certificate", url: "https://www.coursera.org/account/accomplishments/specialization/0KH88ZIZWCIR" },
        { name: "Microsoft Power BI Data Analyst Professional Certificate", url: "https://www.coursera.org/account/accomplishments/specialization/WKKILEXKXWWV" }
      ]
    },

    /* ---------------- 30 m : EXPERIENCE / LEADERSHIP ---------------- */
    {
      id: "experience",
      title: "Leadership",
      depth: 30,
      intro: "Where I learned to lead people, deadlines and a 70-ft banner.",
      roles: [
        {
          role: "Design Director",
          org: "TantraFiesta 2025",
          orgNote: "national-level tech fest, Nagpur",
          when: "Aug – Oct 2025",
          stats: [
            { value: "20,000+", label: "footfall" },
            { value: "30+", label: "events" },
            { value: "8+", label: "teams" }
          ],
          text: "Directed branding for **30+ events**: **20+ assets** for **8+ teams**, from creatives to merchandise and the entry arch. Gathered requirements from team leads and delegated to junior designers."
        },
        {
          role: "Design Lead & Mentor",
          org: "Kshitij",
          orgNote: "IIIT Nagpur sports fest",
          when: "Lead 2024–25 · Mentor 2025–26",
          stats: [
            { value: "1,000+", label: "footfall" },
            { value: "16 + 4", label: "physical + esports events" },
            { value: "70 ft", label: "banner" }
          ],
          text: "Led design for **16+ physical and 4 esports events** across **6+ teams**, including a **70-ft banner**. Returned as mentor to coach design leads on delegation, deadlines and review."
        }
      ],
      education: {
        school: "Indian Institute of Information Technology, Nagpur",
        degree: "B.Tech, Computer Science (HCI & Gaming Technology)",
        when: "2027",
        score: "CGPA 8.2 / 10"
      }
    },

    /* ---------------- 40 m : CONTACT (seabed) ---------------- */
    {
      id: "contact",
      title: "Contact",
      depth: 40,
      heading: "You reached the seabed. Let's talk.",
      text: "Hiring for a data engineering, data + AI or data analyst internship? I reply fast.",
      links: [
        { label: "Email", value: "tarun220505@gmail.com", url: "mailto:tarun220505@gmail.com" },
        { label: "LinkedIn", value: "in/fasterflash", url: "https://www.linkedin.com/in/fasterflash/" },
        { label: "GitHub", value: "FasterFlash", url: "https://github.com/FasterFlash" }
      ],
      resumesTitle: "Download a resume",
      resumes: [
        { label: "Data Engineering", file: "resumes/Tarun_Challa_Resume_1_Data_Engineering.pdf" },
        { label: "Data + AI Engineering", file: "resumes/Tarun_Challa_Resume_2_Data_AI_Engineering.pdf" },
        { label: "Data / Business Analyst", file: "resumes/Tarun_Challa_Resume_3_Data_Business_Analyst.pdf" }
      ],
      footer: "Tarun Challa · 2026"
    }
  ]
};
