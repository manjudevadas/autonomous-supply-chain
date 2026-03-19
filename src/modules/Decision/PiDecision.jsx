import React from 'react';
import PiCouncil from './PiCouncil';
import TopQuestions from './TopQuestions';
import { Layers } from 'lucide-react';
import './Decision.css';

const PiDecision = () => {
  return (
    <div className="pi-decision">
      <div className="module-header fade-in flex-between">
        <div>
          <h1 className="module-title text-gradient flex-row gap-sm">
            <Layers size={28} /> PI Decision – Agent Council
          </h1>
          <p className="module-desc">Actionable insights driven by the Unified Master Ledger. Ask the Top 10 Questions or consult the PI Council for cross-functional collaboration.</p>
        </div>
      </div>

      <div className="decision-grid slide-up">
        <section className="dashboard-section questions-section">
          <TopQuestions />
        </section>

        <section className="dashboard-section council-section">
          <PiCouncil />
        </section>
      </div>
    </div>
  );
};

export default PiDecision;
