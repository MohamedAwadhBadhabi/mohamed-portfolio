
/* =========================================
   01. PROJECT DATABASE
========================================= */

const projects = {

  "job-market": {

    category: {
      en: "DATA SCIENCE",
      ar: "علم البيانات"
    },

    title: {
      en: "Saudi Arabia Job Market Analysis",
      ar: "تحليل سوق العمل السعودي"
    },

    subtitle: {
      en: "An end-to-end analysis of the Saudi employment market using Python, statistical analysis and Power BI.",
      ar: "تحليل متكامل لسوق العمل السعودي باستخدام Python والتحليل الإحصائي وPower BI."
    },

    tools: [
      "Python",
      "Pandas",
      "Statistics",
      "Power BI"
    ],

    overview: {
      en: "This project explores job-market data to identify patterns, understand role demand and communicate useful insights through analysis and visualization.",
      ar: "يستكشف هذا المشروع بيانات سوق العمل بهدف اكتشاف الأنماط وفهم الطلب على الوظائف واستخلاص رؤى مفيدة من خلال التحليل والتصور البياني."
    },

    goals: {
      en: [
        "Explore and understand the dataset structure.",
        "Clean and prepare data for analysis.",
        "Use statistical and exploratory analysis to identify patterns.",
        "Present findings through a Power BI report."
      ],

      ar: [
        "استكشاف البيانات وفهم هيكل مجموعة البيانات.",
        "تنظيف البيانات وتجهيزها للتحليل.",
        "استخدام التحليل الإحصائي والاستكشافي لاكتشاف الأنماط.",
        "عرض النتائج من خلال تقرير Power BI."
      ]
    },

    process: {
      en: [
        "Data inspection and preparation",
        "Data cleaning and transformation",
        "Exploratory data analysis",
        "Statistical analysis",
        "Dashboard development and communication"
      ],

      ar: [
        "فحص البيانات وتجهيزها",
        "تنظيف البيانات وتحويلها",
        "التحليل الاستكشافي للبيانات",
        "التحليل الإحصائي",
        "تطوير لوحة المعلومات وعرض النتائج"
      ]
    },

    outcome: {
      en: "A documented analytical workflow and portfolio case study demonstrating data preparation, analysis and business-focused visualization.",
      ar: "سير عمل تحليلي موثق ودراسة مشروع توضح مهارات تجهيز البيانات وتحليلها وعرض النتائج بطريقة تخدم احتياجات الأعمال."
    },

    repo: "https://github.com/MohamedAwadhBadhabi/Saudi-job-market-analysis"

  },


  /* =========================================
     02. GEMINI AI ASSISTANT
  ========================================= */

  "gemini-ai": {

    category: {
      en: "AI ENGINEERING",
      ar: "هندسة الذكاء الاصطناعي"
    },

    title: {
      en: "Gemini AI Assistant",
      ar: "مساعد Gemini للذكاء الاصطناعي"
    },

    subtitle: {
      en: "A Python application integrating Google's Gemini API with environment configuration, modular code and retry handling.",
      ar: "تطبيق Python يتكامل مع Google Gemini API باستخدام متغيرات البيئة وتنظيم الكود وآلية إعادة المحاولة."
    },

    tools: [
      "Python",
      "Gemini API",
      "Google GenAI SDK",
      "python-dotenv"
    ],

    overview: {
      en: "A practical Python project that connects an application to Google's Gemini model through its API, with configuration and reliability considerations.",
      ar: "مشروع عملي باستخدام Python لربط تطبيق بنموذج Gemini من Google عبر واجهة API، مع الاهتمام بالإعدادات وموثوقية التطبيق."
    },

    goals: {
      en: [
        "Integrate the Gemini API using the Python SDK.",
        "Keep credentials outside source code using environment variables.",
        "Organize code into reusable modules.",
        "Handle temporary service failures with retry logic."
      ],

      ar: [
        "دمج Gemini API باستخدام مكتبة Python SDK.",
        "حفظ بيانات الاعتماد خارج الكود باستخدام متغيرات البيئة.",
        "تنظيم الكود إلى وحدات قابلة لإعادة الاستخدام.",
        "التعامل مع الأعطال المؤقتة باستخدام آلية إعادة المحاولة."
      ]
    },

    process: {
      en: [
        "Environment and dependency setup",
        "API integration",
        "Configuration through .env",
        "Modular application structure",
        "Retry handling and mock-based testing"
      ],

      ar: [
        "إعداد بيئة العمل والمكتبات",
        "دمج واجهة API",
        "إعداد متغيرات البيئة باستخدام .env",
        "تنظيم بنية التطبيق إلى وحدات",
        "تنفيذ آلية إعادة المحاولة والاختبار باستخدام Mock"
      ]
    },

    outcome: {
      en: "An AI integration project demonstrating API usage, environment management, modular Python development and basic resilience patterns.",
      ar: "مشروع لدمج الذكاء الاصطناعي يوضح استخدام API وإدارة متغيرات البيئة وتطوير Python بطريقة منظمة والتعامل مع الأعطال."
    },

    repo: "https://github.com/MohamedAwadhBadhabi/gemini-ai-assistant"

  },


  /* =========================================
     03. MANUAL QA PROJECT
  ========================================= */

  "manual-qa": {

    category: {
      en: "QUALITY ASSURANCE",
      ar: "ضمان الجودة"
    },

    title: {
      en: "Login Portal Manual QA",
      ar: "اختبار بوابة تسجيل الدخول"
    },

    subtitle: {
      en: "A manual software testing portfolio covering requirements, test planning, execution and bug reporting.",
      ar: "مشروع لاختبار البرمجيات يدويًا يغطي المتطلبات وتخطيط الاختبارات والتنفيذ وتوثيق الأخطاء."
    },

    tools: [
      "Manual Testing",
      "Test Cases",
      "Jira",
      "Git"
    ],

    overview: {
      en: "A structured QA portfolio project built around validating a login portal against defined requirements and expected behavior.",
      ar: "مشروع تطبيقي في ضمان الجودة يركز على اختبار بوابة تسجيل الدخول والتحقق من توافقها مع المتطلبات والسلوك المتوقع."
    },

    goals: {
      en: [
        "Review and organize application requirements.",
        "Prepare a test plan and test cases.",
        "Execute positive, negative and boundary-oriented tests.",
        "Document defects with clear reproduction steps and expected versus actual results."
      ],

      ar: [
        "مراجعة متطلبات التطبيق وتنظيمها.",
        "إعداد خطة الاختبار وحالات الاختبار.",
        "تنفيذ الاختبارات الإيجابية والسلبية واختبارات الحدود.",
        "توثيق الأخطاء بخطوات إعادة واضحة مع تحديد النتائج المتوقعة والفعلية."
      ]
    },

    process: {
      en: [
        "Requirements analysis",
        "Test planning",
        "Test case design",
        "Test execution and results",
        "Bug reporting and documentation"
      ],

      ar: [
        "تحليل المتطلبات",
        "تخطيط الاختبارات",
        "تصميم حالات الاختبار",
        "تنفيذ الاختبارات وتسجيل النتائج",
        "توثيق الأخطاء وإعداد التقارير"
      ]
    },

    outcome: {
      en: "A documented manual QA workflow with requirements, test plan, test cases, execution results and a reproducible project repository.",
      ar: "سير عمل موثق للاختبار اليدوي يتضمن المتطلبات وخطة الاختبار وحالات الاختبار ونتائج التنفيذ ومستودع المشروع."
    },

    repo: "https://github.com/MohamedAwadhBadhabi/login-portal-manual-qa"

  }

};


/* =========================================
   02. TRANSLATION LABELS
========================================= */

const projectTranslations = {

  en: {

    overview: "Project Overview",
    objectives: "Project Objectives",
    workflow: "Approach & Workflow",
    outcome: "Project Outcome",

    github: "View on GitHub ↗",
    back: "Back to Projects",
    allProjects: "← All Projects",
    repository: "GitHub Repository ↗",

    notFound: "Project Not Found",
    notFoundText: "The requested project could not be found."

  },

  ar: {

    overview: "نبذة عن المشروع",
    objectives: "أهداف المشروع",
    workflow: "منهجية العمل والمراحل",
    outcome: "النتائج والمخرجات",

    github: "عرض المشروع على GitHub ↗",
    back: "العودة إلى المشاريع",
    allProjects: "العودة إلى جميع المشاريع ←",
    repository: "مستودع المشروع على GitHub ↗",

    notFound: "المشروع غير موجود",
    notFoundText: "عذرًا، لم نتمكن من العثور على المشروع المطلوب."

  }

};


/* =========================================
   03. HTML SECURITY HELPER
========================================= */

function escapeHTML(value) {

  return String(value).replace(/[&<>"']/g, character => {

    const entities = {

      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"

    };

    return entities[character];

  });

}


/* =========================================
   04. GET SAVED LANGUAGE
========================================= */

function getSavedLanguage() {

  try {

    const savedLanguage =
      localStorage.getItem("portfolioLanguage");

    return savedLanguage === "ar" ? "ar" : "en";

  } catch (error) {

    return "en";

  }

}


/* =========================================
   05. UPDATE DOCUMENT LANGUAGE
========================================= */

function updateDocumentLanguage(language) {

  document.documentElement.lang = language;

  document.documentElement.dir =
    language === "ar" ? "rtl" : "ltr";

  const languageButton =
    document.getElementById("language-toggle");

  if (languageButton) {

    languageButton.textContent =
      language === "en" ? "AR" : "EN";

  }

  try {

    localStorage.setItem("portfolioLanguage", language);

  } catch (error) {

    console.warn("Could not save language preference.");

  }

}


/* =========================================
   06. RENDER PROJECT DETAILS
========================================= */

function renderProject(project, container, language) {

  const labels = projectTranslations[language];


  // Project tools

  const toolsHTML = project.tools

    .map(tool => `

      <span class="meta-pill">
        ${escapeHTML(tool)}
      </span>

    `)

    .join("");


  // Project objectives

  const goalsHTML = project.goals[language]

    .map(goal => `

      <li>
        ${escapeHTML(goal)}
      </li>

    `)

    .join("");


  // Project workflow

  const processHTML = project.process[language]

    .map(step => `

      <li>
        ${escapeHTML(step)}
      </li>

    `)

    .join("");


  // Render complete page

  container.innerHTML = `

    <!-- PROJECT HERO -->

    <section class="project-hero">

      <div class="container project-hero-content">

        <span class="section-label">

          ${escapeHTML(project.category[language])}

        </span>


        <h1>

          ${escapeHTML(project.title[language])}

        </h1>


        <p>

          ${escapeHTML(project.subtitle[language])}

        </p>


        <!-- TECHNOLOGIES -->

        <div class="project-meta">

          ${toolsHTML}

        </div>


        <!-- ACTION BUTTONS -->

        <div class="project-actions">

          <a

            class="btn btn-primary"

            href="${escapeHTML(project.repo)}"

            target="_blank"

            rel="noopener noreferrer"

          >

            ${labels.github}

          </a>


          <a

            class="btn btn-secondary"

            href="../index.html#projects"

          >

            ${labels.back}

          </a>

        </div>

      </div>

    </section>



    <!-- PROJECT DETAILS -->

    <section class="case-content">

      <div class="container">

        <div class="case-grid">


          <!-- OVERVIEW -->

          <article class="case-card">

            <h2>
              ${labels.overview}
            </h2>

            <p>

              ${escapeHTML(project.overview[language])}

            </p>

          </article>



          <!-- OBJECTIVES -->

          <article class="case-card">

            <h2>
              ${labels.objectives}
            </h2>

            <ul>

              ${goalsHTML}

            </ul>

          </article>



          <!-- WORKFLOW -->

          <article class="case-card">

            <h2>
              ${labels.workflow}
            </h2>

            <ul>

              ${processHTML}

            </ul>

          </article>



          <!-- OUTCOME -->

          <article class="case-card">

            <h2>
              ${labels.outcome}
            </h2>

            <p>

              ${escapeHTML(project.outcome[language])}

            </p>

          </article>


        </div>



        <!-- BOTTOM NAVIGATION -->

        <nav class="project-nav">

          <a href="../index.html#projects">

            ${labels.allProjects}

          </a>


          <a

            href="${escapeHTML(project.repo)}"

            target="_blank"

            rel="noopener noreferrer"

          >

            ${labels.repository}

          </a>

        </nav>

      </div>

    </section>

  `;

}


/* =========================================
   07. INITIALIZE PROJECT PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {


  // Identify requested project

  const projectId = document.body.dataset.project;


  // Find project data

  const project = projects[projectId];


  // Find page content container

  const container =
    document.getElementById("project-content");


  // Check content container

  if (!container) {

    console.error("Project content container was not found.");

    return;

  }


  // Load saved language

  let currentLanguage = getSavedLanguage();


  // Apply language and direction

  updateDocumentLanguage(currentLanguage);


  // Handle missing project

  if (!project) {

    const labels = projectTranslations[currentLanguage];

    container.innerHTML = `

      <section class="project-hero">

        <div class="container">

          <h1>
            ${labels.notFound}
          </h1>

          <p>
            ${labels.notFoundText}
          </p>

          <a
            class="btn btn-primary"
            href="../index.html#projects"
          >
            ${labels.back}
          </a>

        </div>

      </section>

    `;

    console.error("Unknown project:", projectId);

    return;

  }


  // Initial render

  renderProject(project, container, currentLanguage);


  // Language toggle button

  const languageButton =
    document.getElementById("language-toggle");


  if (languageButton) {

    languageButton.addEventListener("click", () => {


      // Switch language

      currentLanguage =
        currentLanguage === "en" ? "ar" : "en";


      // Update direction and save language

      updateDocumentLanguage(currentLanguage);


      // Render project in selected language

      renderProject(project, container, currentLanguage);

    });

  }

});
