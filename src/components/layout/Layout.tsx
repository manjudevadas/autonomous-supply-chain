import React from 'react';
import { Sidebar } from './Sidebar';
import { SpeechAssistant } from '../SpeechAssistant';
import { Outlet } from 'react-router-dom';

export const Layout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-[#020617] text-white overflow-hidden selection:bg-cyan-500/30">
      {/* Visual background accents */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none"></div>

      {/* Main sidebar navigation */}
      <Sidebar />

      {/* Global content outlet */}
      <main className="flex-1 overflow-auto relative z-10 p-8 h-screen">
        <Outlet />
      </main>

      {/* Speech Assistant HUD globally mounted */}
      <SpeechAssistant />
    </div>
  );
};
