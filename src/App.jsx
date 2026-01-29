import React, { useState } from 'react';
import AppLayout from './components/layout/AppLayout';
import Plan from './pages/Plan';
import Source from './pages/Source';
import Make from './pages/Make';
import Deliver from './pages/Deliver';
import Return from './pages/Return';
import Support from './pages/Support';

function App() {
  const [activeTab, setActiveTab] = useState('plan');

  const renderContent = () => {
    switch (activeTab) {
      case 'plan': return <Plan />;
      case 'source': return <Source />;
      case 'make': return <Make />;
      case 'deliver': return <Deliver />;
      case 'return': return <Return />;
      case 'support': return <Support />;
      default: return <Plan />;
    }
  };

  return (
    <AppLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppLayout>
  );
}

export default App;
