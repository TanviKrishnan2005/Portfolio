// Small Wins page. Numbers come from the original site, the résumé and
// projects.js; each project note restates something in that project's
// description. HybridDemand AI is labelled as a team project, with no
// individual credit claimed.
export const stats = [
  { value: "200+", label: "DSA problems solved" },
  { value: "8.55", label: "CGPA at Bennett University" },
  { value: "6", label: "projects with live demos" },
]

export const projectWins = [
  {
    slug: "supportcopilot",
    win: "Shipped an agent that combines hybrid RAG (semantic search + BM25) with tool routing, plus automated evaluation and hallucination-safe responses.",
  },
  {
    slug: "retainai",
    win: "Compared Logistic Regression, Random Forest and XGBoost, kept the best performer, and made every prediction explainable with SHAP.",
  },
  {
    slug: "codecollab",
    win: "Tracked down production issues like duplicate events and CORS while deploying across Vercel and Render.",
  },
  {
    slug: "elysian",
    win: "Integrated Stripe’s PaymentIntent flow for secure checkout.",
  },
  {
    slug: "docusense",
    win: "Deployed on Render with automated, GitHub-based CI/CD.",
  },
  {
    slug: "hybriddemand-ai",
    win: "Team project: real-time demand forecasting with XGBoost and an automated allocation engine.",
  },
]
