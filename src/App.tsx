import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import PiUnify from './pages/PiUnify';
import PiSemantic from './pages/PiSemantic';
import PiDecision from './pages/PiDecision';
import PiShield from './pages/PiShield';
import PiMake from './pages/PiMake';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="pi-unify" element={<PiUnify />} />
          <Route path="pi-semantic" element={<PiSemantic />} />
          <Route path="pi-decision" element={<PiDecision />} />
          <Route path="pi-make" element={<PiMake />} />
          <Route path="pi-shield" element={<PiShield />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
