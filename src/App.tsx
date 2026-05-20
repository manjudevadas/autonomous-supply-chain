import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Unify } from './pages/Unify';
import { Semantic } from './pages/Semantic';
import { Decisions } from './pages/Decisions';
import ShieldPage from './pages/Shield';
import { Factory } from './pages/Factory';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/unify" element={<Unify />} />
          <Route path="/semantic" element={<Semantic />} />
          <Route path="/decisions" element={<Decisions />} />
          <Route path="/shield" element={<ShieldPage />} />
          <Route path="/factory" element={<Factory />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
