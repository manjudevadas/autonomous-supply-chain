import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Volume2, Bot, Sparkles, X, CornerDownLeft } from 'lucide-react';

export const SpeechAssistant: React.FC = () => {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(true);
  const [aiResponse, setAiResponse] = useState('');
  const [showHUD, setShowHUD] = useState(false);
  const recognitionRef = useRef<any>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>(0);

  // Initialize Speech Synthesis
  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 0.95;
      
      // Select an electronic female voice if available
      const voices = window.speechSynthesis.getVoices();
      const idealVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Female') || v.name.includes('Zira'));
      if (idealVoice) utterance.voice = idealVoice;

      setAiResponse(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Initialize Recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = false;
    rec.lang = 'en-US';

    rec.onstart = () => {
      setIsListening(true);
      setTranscript('Listening for commands...');
    };

    rec.onend = () => {
      setIsListening(false);
    };

    rec.onerror = (event: any) => {
      console.error('Speech recognition error', event);
      setIsListening(false);
    };

    rec.onresult = (event: any) => {
      const last = event.results.length - 1;
      const cmd = event.results[last][0].transcript.toLowerCase().trim();
      setTranscript(cmd);
      handleVoiceCommand(cmd);
    };

    recognitionRef.current = rec;

    // Greeting after components are fully loaded
    const timer = setTimeout(() => {
      speak("Pi OS core online. Ready to curate autonomous enterprise operations.");
    }, 1500);

    return () => {
      clearTimeout(timer);
      if (recognitionRef.current) recognitionRef.current.abort();
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  // Visualizer Animation
  useEffect(() => {
    if (!isListening) {
      cancelAnimationFrame(animationFrameRef.current);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2;
      
      // Draw simulated pulsing waveform
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const amplitude = 12 * Math.sin(phase + x * 0.05);
        const y = canvas.height / 2 + amplitude * Math.sin(x * 0.01);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Mirror glowing line
      ctx.strokeStyle = '#a855f7';
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const amplitude = -8 * Math.sin(phase + x * 0.03 + Math.PI / 4);
        const y = canvas.height / 2 + amplitude * Math.cos(x * 0.02);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += 0.15;
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();
  }, [isListening]);

  // Voice Command Router
  const handleVoiceCommand = (command: string) => {
    // Navigation
    if (command.includes('dashboard') || command.includes('main') || command.includes('home')) {
      speak("Opening Operating System Dashboard.");
      navigate('/');
      return;
    }
    if (command.includes('unify') || command.includes('ledger') || command.includes('data')) {
      speak("Navigating to Pi Unify. Accessing Master Ledger and SCADA telemetry.");
      navigate('/unify');
      return;
    }
    if (command.includes('semantic') || command.includes('twin') || command.includes('disambiguation')) {
      speak("Opening Pi Semantic. Loading digital twin relations and grounding catalog.");
      navigate('/semantic');
      return;
    }
    if (command.includes('decision') || command.includes('council') || command.includes('orchestr') || command.includes('solving')) {
      speak("Accessing Pi Decisions. Loading agent swarms and parallel solvers.");
      navigate('/decisions');
      return;
    }
    if (command.includes('shield') || command.includes('security') || command.includes('governance') || command.includes('compliance')) {
      speak("Opening Pi Shield security console. Accessing cryptographic badging.");
      navigate('/shield');
      return;
    }
    if (command.includes('factory') || command.includes('camera') || command.includes('robot') || command.includes('dog') || command.includes('spot')) {
      speak("Opening Living Factory view. Mounting inspection camera feeds.");
      navigate('/factory');
      return;
    }

    // Actions
    if (command.includes('emergency') || command.includes('stop') || command.includes('big red button') || command.includes('kill')) {
      speak("Emergency stop protocol triggered. Immediate rollback activated across SAP and NetSuite API connectors. Shuts down active swarms.");
      window.dispatchEvent(new CustomEvent('pi-emergency-stop'));
      navigate('/shield');
      return;
    }

    if (command.includes('simulate') || command.includes('run simulation') || command.includes('pathfinder')) {
      speak("Initiating parallel digital twin pathfinding simulation.");
      window.dispatchEvent(new CustomEvent('pi-simulate'));
      navigate('/decisions');
      return;
    }

    if (command.includes('activate dog') || command.includes('spot') || command.includes('enable dog')) {
      speak("Steering Spot robot dog to the primary conveyor line for automated visual audit.");
      window.dispatchEvent(new CustomEvent('pi-spot-control', { detail: 'activate' }));
      navigate('/factory');
      return;
    }

    if (command.includes('inspect') || command.includes('change camera') || command.includes('switch feed')) {
      speak("Cycling visual inspection camera focus.");
      window.dispatchEvent(new CustomEvent('pi-camera-change'));
      navigate('/factory');
      return;
    }

    speak(`Command received: "${command}". Standard processing active.`);
  };

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setShowHUD(true);
      recognitionRef.current.start();
    }
  };

  if (!isSupported) return null;

  return (
    <>
      {/* Floating Assist Trigger */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {isListening && (
          <div className="glass-panel px-4 py-2 rounded-full text-xs text-cyan-400 font-mono border-glow-cyan flex items-center gap-2 animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            Listening for speech...
          </div>
        )}
        <button 
          onClick={() => {
            setShowHUD(!showHUD);
            if (!showHUD) speak("HUD overlay activated. Speak your navigation directive.");
          }}
          className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all duration-300 shadow-xl ${
            isListening 
              ? 'bg-cyan-500/20 text-cyan-400 border-cyan-400/50 scale-110 shadow-cyan-500/20' 
              : 'bg-slate-900/90 text-slate-400 border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400 shadow-black'
          }`}
        >
          {isListening ? <Mic className="w-6 h-6 animate-pulse" /> : <Bot className="w-6 h-6" />}
        </button>
      </div>

      {/* Voice HUD Overlay */}
      {showHUD && (
        <div className="fixed inset-x-0 bottom-0 bg-slate-950/80 backdrop-blur-md border-t border-glass-border p-6 z-40 transition-all duration-300 animate-in slide-in-from-bottom">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative">
                <button
                  onClick={toggleListening}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                    isListening
                      ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {isListening ? <MicOff className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
                </button>
                {isListening && (
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                  </span>
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span className="font-semibold text-sm tracking-wider uppercase text-slate-400">Pi OS Voice Assistant</span>
                </div>
                <div className="text-xl font-bold text-white mt-1 font-mono">
                  {transcript || 'Click mic or speak to navigate...'}
                </div>
              </div>
            </div>

            {/* Canvas Frequency visualizer */}
            <div className="h-12 w-64 bg-slate-900/60 rounded-xl overflow-hidden border border-glass-border flex items-center justify-center">
              {isListening ? (
                <canvas ref={canvasRef} width={256} height={48} className="w-full h-full" />
              ) : (
                <span className="text-xs text-slate-600 font-mono">MIC STANDBY</span>
              )}
            </div>

            {/* AI Text Feedback */}
            <div className="flex items-center gap-3 bg-slate-900/40 px-4 py-3 rounded-xl border border-glass-border w-full md:w-80">
              <Volume2 className="w-5 h-5 text-purple-400 shrink-0" />
              <div className="text-xs text-slate-400 leading-snug">
                <span className="text-purple-400 font-semibold block mb-0.5">Pi OS Speech Output:</span>
                {aiResponse || 'Awaiting voice triggers. Say "go to unify", "simulate", "emergency stop"...'}
              </div>
            </div>

            {/* Close HUD */}
            <button 
              onClick={() => setShowHUD(false)}
              className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

          </div>

          {/* Quick Voice Prompt Shortcuts */}
          <div className="max-w-4xl mx-auto flex flex-wrap gap-2 mt-4 pt-3 border-t border-white/5 text-xs text-slate-500 font-mono">
            <span className="text-slate-400 flex items-center gap-1"><CornerDownLeft className="w-3 h-3" /> Try saying:</span>
            {['"Go to Decisions"', '"Run Simulation"', '"Go to Shield"', '"Emergency Stop"', '"Go to Factory"', '"Activate Spot"', '"Switch Feed"'].map((suggestion, idx) => (
              <button 
                key={idx}
                onClick={() => {
                  setTranscript(suggestion.replace(/"/g, ''));
                  handleVoiceCommand(suggestion.replace(/"/g, '').toLowerCase());
                }}
                className="bg-white/5 px-2 py-1 rounded border border-white/5 hover:border-cyan-500/30 hover:text-cyan-400 transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>

        </div>
      )}
    </>
  );
};
