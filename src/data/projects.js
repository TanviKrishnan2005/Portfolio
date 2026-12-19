// The six projects. `name`, `desc`, `details`, `tech`, `github` and `live` are
// copied verbatim from the original site. `category`, `image` and `team` are
// presentation only, checked against each repository's README.
export const projects = [
  {
    slug: "supportcopilot",
    image: true,
    name: "SupportCopilot",
    category: "Agentic AI · RAG",
    desc: "AI-powered agentic customer support platform using hybrid RAG and intelligent tool routing.",
    details:
      "Built and deployed an end-to-end customer support agent using LangGraph, combining hybrid RAG with semantic search and BM25 for policy-based queries and database-backed tools for order tracking, refund eligibility, and support ticket creation. Implemented hallucination-safe responses, intent-based routing, automated evaluation, and edge-case handling through a FastAPI backend with a React frontend.",
    tech: ["Python", "LangGraph", "LangChain", "FastAPI", "FastEmbed", "ChromaDB", "BM25", "SQLite", "Groq", "React", "Vite"],
    github: "https://github.com/TanviKrishnan2005/SupportCopilot-Agentic-RAG",
    live: "https://support-copilot-agentic-rag.vercel.app/",
  },
  {
    slug: "codecollab",
    image: true,
    name: "CodeCollab",
    category: "Real-time · Full-stack",
    desc: "Real-time collaborative coding platform with low-latency multi-user synchronization.",
    details:
      "Designed a real-time collaborative system using Socket.io enabling multi-user editing. Implemented room-based architecture, event broadcasting, and efficient state sync. Solved production issues like duplicate events, CORS, and deployment across Vercel and Render.",
    tech: ["React", "Node.js", "Socket.io", "WebSockets"],
    github: "https://github.com/TanviKrishnan2005/CODE_EDITOR_1.git",
    live: "https://code-editor-sigma-orpin.vercel.app/",
  },
  {
    slug: "elysian",
    image: true,
    name: "ELYSIAN",
    category: "Full-stack · E-commerce",
    desc: "Full-stack e-commerce system with secure payment workflows.",
    details:
      "Built a full-stack application with REST APIs for product, cart, and order management. Integrated Stripe PaymentIntent flow for secure transactions and designed modular backend services focusing on scalability.",
    tech: ["React", "Node.js", "MongoDB", "Stripe", "REST APIs"],
    github: "https://github.com/TanviKrishnan2005/ELYSIAN",
    live: "https://elysian-ebon.vercel.app/",
  },
  {
    slug: "hybriddemand-ai",
    name: "HybridDemand AI",
    category: "Machine learning · Forecasting",
    desc: "Real-time demand forecasting and automated allocation system.",
    details:
      "Developed an end-to-end ML system using FastAPI, Streamlit, and Kafka simulation. Implemented XGBoost models for time-series forecasting and built an allocation engine for automated decision-making.",
    tech: ["Python", "FastAPI", "XGBoost", "Kafka", "Streamlit"],
    github: "https://github.com/Nibhi16/demand-forecasting-system",
    live: "https://demand-forecasting-system-xkfwyws6pker6laf6ji8zh.streamlit.app/",
    // Repository hosted by a collaborator. No individual contributions are
    // described until Tanvi provides them.
    team: true,
  },
  {
    slug: "docusense",
    image: true,
    name: "DocuSense",
    category: "Document Q&A",
    desc: "AI-powered document Q&A platform with document retrieval and semantic search.",
    details:
      "Built a full-stack document intelligence platform that enables users to upload PDF, DOCX, and TXT files and ask natural language questions about their content. Implemented document parsing, text chunking, cosine similarity-based retrieval, user authentication, chat history, and document management using Python, SQLite, and JavaScript. Deployed the application on Render with automated GitHub-based CI/CD.",
    tech: ["Python", "SQLite", "JavaScript", "HTML", "CSS", "PyPDF", "Python-Docx", "Render"],
    github: "https://github.com/TanviKrishnan2005/DOCUSense",
    live: "https://docusense-qa41.onrender.com",
  },
  {
    slug: "retainai",
    image: true,
    name: "RetainAI",
    category: "Machine learning · Explainable AI",
    desc: "AI-powered customer churn prediction platform with interactive analytics and explainable machine learning.",
    details:
      "Designed and deployed an end-to-end customer churn prediction system using XGBoost, achieving the best performance among Logistic Regression, Random Forest, and XGBoost models. Implemented data preprocessing, feature engineering, model evaluation, SHAP explainability, and an interactive Streamlit dashboard for real-time churn prediction with confidence scores and probability insights.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "SHAP", "Matplotlib", "Streamlit", "Joblib"],
    github: "https://github.com/TanviKrishnan2005/RetainAI",
    live: "https://retainai-t.streamlit.app/",
  },
]
