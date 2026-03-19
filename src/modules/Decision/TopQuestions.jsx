import React from 'react';
import { Target, TrendingUp, Briefcase, Package, Truck } from 'lucide-react';

const questionCategories = [
  {
    role: "Sales", icon: TrendingUp, color: "blue",
    questions: [
      "Which deals closing this month are missing data to process?",
      "How do current discount margins compare against last quarter?"
    ]
  },
  {
    role: "Planning", icon: Target, color: "purple",
    questions: [
      "What is the variance between our Q2 demand forecast and S&OP commitments?",
      "Which SKUs in the build plan are constrained by component lead times?"
    ]
  },
  {
    role: "Supply/Sourcing", icon: Package, color: "orange",
    questions: [
      "Which suppliers are currently at risk of missing delivery ETAs this week?",
      "What alternate community suppliers can fulfill our current optics shortage?"
    ]
  },
  {
    role: "Logistics", icon: Truck, color: "green",
    questions: [
      "What is the real-time fulfillment status for our top 5 tier-1 customers?",
      "Are we at risk of breaching any SLA penalties based on current backlogs?" // 2 questions
    ]
  },
  {
    role: "Executives", icon: Briefcase, color: "neutral",
    questions: [
      "How is our overall revenue projection tracking across all product lines?",
      "What strategic moves can we make to improve our overall gross margin this quarter?"
    ]
  }
];

const TopQuestions = () => {
  return (
    <div className="glass-card p-lg questions-card">
      <h3 className="heading-sm mb-lg">Top 10 Business Questions (Master Ledger)</h3>
      <div className="questions-list">
        {questionCategories.map((cat, i) => (
          <div key={i} className="question-cat">
            <div className={`cat-header flex-row gap-sm text-${cat.color}`}>
              <cat.icon size={16} />
              <h4>{cat.role}</h4>
            </div>
            <ul className="query-ul">
              {cat.questions.map((q, idx) => (
                <li key={idx} className="query-li">
                  <span className="query-text">"{q}"</span>
                  <button className="btn-run-query">Ask PI</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopQuestions;
