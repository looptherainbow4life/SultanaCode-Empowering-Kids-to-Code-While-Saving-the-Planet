import React, { useState, useEffect } from 'react';
import { LevelDifficulty } from '../types';
import { evaluateCodeChallenge } from '../services/geminiService';

interface CodeCanopyProps {
  onExit: () => void;
}

const CodeCanopy: React.FC<CodeCanopyProps> = ({ onExit }) => {
  const [stage, setStage] = useState<'INTRO' | 'LEVEL_SELECT' | 'PLAYING'>('INTRO');
  const [level, setLevel] = useState<LevelDifficulty>('BEGINNER');
  const [code, setCode] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Level Data
  const levels = {
    BEGINNER: {
      title: "Voice of the Forest",
      desc: "Use an <h1> tag for a Headline and a <p> tag for a paragraph to warn the world!",
      hint: "<h1>Save Trees</h1>\n<p>Trees help us breathe.</p>",
      initial: "<!-- Write your message below -->\n",
    },
    BUILDER: {
      title: "Plant the Future",
      desc: "The land is bare! Use an <img> tag to plant a tree. Use the src 'https://cdn-icons-png.flaticon.com/512/620/620851.png'.",
      hint: "<img src='...' width='100' />",
      initial: "<!-- Plant a tree below -->\n",
    },
    HACKER: {
      title: "Activate Solar",
      desc: "We need power! Create a <button> with the text 'ACTIVATE SUN' to turn on the grid.",
      hint: "<button>Click Me</button>",
      initial: "<!-- Build the switch below -->\n",
    }
  };

  // Cutscene Logic
  useEffect(() => {
    if (stage === 'INTRO') {
      const timer = setTimeout(() => setStage('LEVEL_SELECT'), 5000); 
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const handleLevelStart = (lvl: LevelDifficulty) => {
    setLevel(lvl);
    setCode(levels[lvl].initial);
    setFeedback(null);
    setStage('PLAYING');
  };

  const handleRunCode = async () => {
    if (!code.trim()) return;
    setIsAnalyzing(true);
    
    // Send to Gemini for educational feedback
    const result = await evaluateCodeChallenge(
      levels[level].title,
      levels[level].desc,
      code
    );
    
    setFeedback(result);
    setIsAnalyzing(false);
  };

  if (stage === 'INTRO') {
    return (
      <div className="absolute inset-0 bg-black z-50 flex flex-col items-center justify-center p-8 cursor-pointer overflow-hidden" onClick={() => setStage('LEVEL_SELECT')}>
        <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNXJ3aDV6ZGR4azF6eW53ZGR4azF6eW53ZGR4azF6eW53ZGR4azF6eW53L2dpZg/l3vR33jR5q5y5/giphy.gif')] opacity-10 bg-cover bg-center"></div>
        <div className="max-w-2xl text-center animate-fade-in-up relative z-10">
          <div className="w-48 h-48 mx-auto mb-8 bg-gradient-to-tr from-lime-400 to-emerald-600 rounded-full flex items-center justify-center text-9xl shadow-[0_0_60px_rgba(16,185,129,0.6)] animate-bounce">
            🤖
          </div>
          <h2 className="text-4xl font-black text-lime-400 mb-4 tracking-widest uppercase glitch-text">System Alert</h2>
          <p className="text-white text-2xl leading-relaxed font-mono bg-black/50 p-4 rounded-xl border border-lime-500/30">
            "Agent! The Earth's website is down. We need to rebuild the source code using HTML protocols immediately!"
          </p>
          <p className="mt-8 text-emerald-400 animate-pulse text-sm uppercase tracking-[0.3em]">Tap to Initialize</p>
        </div>
      </div>
    );
  }

  if (stage === 'LEVEL_SELECT') {
    return (
      <div className="h-full bg-gray-900 p-8 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-lime-300 to-emerald-500 mb-12 relative z-10 filter drop-shadow-lg">CHOOSE MISSION</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full relative z-10">
          {(['BEGINNER', 'BUILDER', 'HACKER'] as LevelDifficulty[]).map((lvl, idx) => (
            <button
              key={lvl}
              onClick={() => handleLevelStart(lvl)}
              className="group relative bg-black/40 hover:bg-emerald-900/40 border-2 border-gray-700 hover:border-lime-400 p-8 rounded-3xl backdrop-blur-sm transition-all hover:-translate-y-2 overflow-hidden text-left"
            >
              <div className="absolute top-0 right-0 bg-gray-800 text-gray-400 px-4 py-2 rounded-bl-2xl font-mono text-xs font-bold group-hover:bg-lime-400 group-hover:text-black transition-colors">LVL 0{idx + 1}</div>
              <div className="text-emerald-400 font-mono text-sm mb-4 tracking-wider opacity-70">{lvl}</div>
              <div className="text-3xl font-bold text-white mb-4 group-hover:text-lime-300 transition-colors">
                {levels[lvl].title}
              </div>
              <p className="text-gray-400 text-sm leading-relaxed border-t border-gray-700 pt-4 mt-4 group-hover:border-lime-500/30">
                {levels[lvl].desc}
              </p>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-lime-400 to-emerald-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </button>
          ))}
        </div>
        <button onClick={onExit} className="mt-16 text-gray-500 hover:text-lime-400 font-mono text-sm flex items-center gap-2 transition-colors z-10">
          <span>⛔</span> ABORT MISSION
        </button>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#0d1117] font-sans text-white overflow-hidden">
      {/* Game HUD Header */}
      <div className="h-16 bg-[#161b22] border-b border-gray-800 flex items-center justify-between px-6 shadow-lg z-20">
        <div className="flex items-center gap-6">
           <button onClick={() => setStage('LEVEL_SELECT')} className="text-gray-400 hover:text-white hover:bg-gray-800 p-2 rounded-lg transition-colors">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
           </button>
           <div>
             <h2 className="text-white font-bold text-lg flex items-center gap-3">
               {levels[level].title}
               <span className="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-1 rounded border border-emerald-500/30 font-mono">{level}</span>
             </h2>
           </div>
        </div>
        
        <div className="hidden md:flex items-center gap-4 bg-black/30 px-4 py-2 rounded-full border border-gray-800">
          <span className="text-gray-400 text-xs uppercase tracking-widest font-bold">Goal:</span>
          <span className="text-lime-300 text-sm font-medium truncate max-w-md">{levels[level].desc}</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
          <span className="text-xs font-mono text-green-500">LIVE</span>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        
        {/* LEFT: Code Editor (The Terminal) */}
        <div className="w-1/2 flex flex-col border-r border-gray-800 bg-[#0d1117] relative">
          <div className="bg-[#161b22] px-4 py-2 text-xs text-gray-400 font-mono flex justify-between items-center border-b border-gray-800">
            <span>index.html</span>
            <span>UTF-8</span>
          </div>
          
          <div className="flex-1 relative group">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-full bg-[#0d1117] text-emerald-100 p-6 font-mono text-sm md:text-base outline-none resize-none leading-relaxed selection:bg-emerald-500/30"
              spellCheck={false}
              placeholder="<!-- Start typing HTML here... -->"
            />
            {/* Editor decorative glow */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.9)]"></div>
          </div>

          {/* Action Bar */}
          <div className="p-4 bg-[#161b22] border-t border-gray-800 flex justify-between items-center">
             <div className="text-xs text-gray-500 font-mono max-w-[60%]">
                <span className="text-lime-400 font-bold">HINT:</span> {levels[level].hint}
             </div>
             <button
              onClick={handleRunCode}
              disabled={isAnalyzing}
              className="bg-gradient-to-r from-lime-500 to-emerald-600 text-black font-black px-8 py-3 rounded-xl hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 uppercase tracking-wider text-sm"
            >
              {isAnalyzing ? (
                 <span className="animate-pulse">Compiling...</span>
              ) : (
                 <>
                   <span>Deploy Code</span>
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                 </>
              )}
            </button>
          </div>
        </div>

        {/* RIGHT: Live Preview (The World) */}
        <div className="w-1/2 flex flex-col bg-slate-900 relative overflow-hidden">
          <div className="bg-gray-800 px-4 py-2 text-xs text-gray-400 font-mono flex items-center gap-2 border-b border-gray-700">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
            </div>
            <span className="ml-2 bg-gray-900 px-3 py-0.5 rounded text-gray-500 flex-1 text-center">localhost:3000/save-earth</span>
          </div>

          {/* The Output Window */}
          <div className="flex-1 bg-white relative overflow-y-auto p-8">
             {/* This simulates the browser rendering the code */}
             <div 
               className="prose prose-lg max-w-none"
               dangerouslySetInnerHTML={{ __html: code }} 
             />
             
             {/* Empty State Placeholder */}
             {!code.includes('<') && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                   <div className="text-center">
                      <div className="text-6xl mb-2">🕸️</div>
                      <p className="font-mono text-black">Waiting for HTML...</p>
                   </div>
                </div>
             )}
          </div>

          {/* AI Feedback Overlay */}
          {feedback && (
            <div className="absolute bottom-6 left-6 right-6 bg-gray-900/95 border border-lime-500 rounded-2xl p-4 shadow-2xl backdrop-blur-xl animate-fade-in-up flex gap-4 items-start">
              <div className="w-12 h-12 bg-lime-400 rounded-full flex-shrink-0 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(163,230,53,0.5)]">
                🤖
              </div>
              <div>
                <div className="text-lime-400 text-xs font-bold uppercase tracking-wider mb-1">Leafy's Analysis</div>
                <p className="text-white font-medium leading-relaxed">{feedback}</p>
              </div>
              <button 
                onClick={() => setFeedback(null)}
                className="ml-auto text-gray-500 hover:text-white"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeCanopy;