import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import TopNavigation from './components/TopNavigation';
import LeftSidebar from './components/LeftSidebar';
import RightAgentPanel from './components/RightAgentPanel';
import PiDecision from './modules/Decision/PiDecision';
import PiSemantic from './modules/Semantic/PiSemantic';
import PiUnify from './modules/Unify/PiUnify';
import PiShield from './modules/Shield/PiShield';
import PlmDashboard from './modules/PlmDashboard';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <TopNavigation />
      <div className="main-layout">
        <LeftSidebar />
        <main className="middle-content">
          <Routes>
            <Route path="/" element={<Navigate to="/decision" replace />} />
            <Route path="/decision" element={<PiDecision />} />
            <Route path="/semantic" element={<PiSemantic />} />
            <Route path="/unify" element={<PiUnify />} />
            <Route path="/shield" element={<PiShield />} />
            
            {/* Dynamic routes for PLM lifecycle and Executive views */}
            <Route path="/plm/:stageId" element={<PlmDashboard type="plm" />} />
            <Route path="/exec/:roleId" element={<PlmDashboard type="exec" />} />
          </Routes>
        </main>
        <RightAgentPanel />
      </div>
    </div>
  );
}

export default App;
