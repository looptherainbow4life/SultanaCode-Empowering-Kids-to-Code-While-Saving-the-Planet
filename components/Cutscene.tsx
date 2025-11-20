import React, { useState, useEffect, useRef } from 'react';

interface CutsceneProps {
  onComplete: () => void;
}

const Cutscene: React.FC<CutsceneProps> = ({ onComplete }) => {
  const [scene, setScene] = useState(0);
  const [typedCode, setTypedCode] = useState('');
  const [showNext, setShowNext] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0); // 0: h1, 1: p, 2: img

  // Scene durations for auto-advancing scenes (0, 1, 2, 4)
  useEffect(() => {
    if (scene === 0) setTimeout(() => setScene(1), 5000); // Peril
    if (scene === 1) setTimeout(() => setScene(2), 5000); // Call
    if (scene === 2) setTimeout(() => setScene(3), 5000); // Guardians
    // Scene 3 is interactive (Learning)
    if (scene === 4) setTimeout(() => setScene(5), 4000); // Map Reveal
    // Scene 5 is choice (manual exit)
  }, [scene]);

  const handleTutorialInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTypedCode(e.target.value);
  };

  const checkCode = () => {
    const lower = typedCode.toLowerCase().replace(/\s/g, '');
    
    if (tutorialStep === 0) {
      // Expecting <h1>Save</h1> or similar
      if (lower.includes('<h1>') && lower.includes('</h1>')) {
        setTutorialStep(1);
        setTypedCode('');
      }
    } else if (tutorialStep === 1) {
      // Expecting <p>...
      if (lower.includes('<p>') && lower.includes('</p>')) {
        setTutorialStep(2);
        setTypedCode('');
      }
    } else if (tutorialStep === 2) {
      // Expecting <img>
      if (lower.includes('<img')) {
        setScene(4); // Move to map reveal
      }
    }
  };

  // Scene 0: Planet in Peril
  if (scene === 0) {
    return (
      <div className="h-full bg-black flex flex-col items-center justify-center relative overflow-hidden font-mono">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-20"></div>
        <div className="text-9xl animate-pulse grayscale brightness-50 filter blur-[1px] mb-8 relative">
          🌍
          <div className="absolute inset-0 flex items-center justify-center text-6xl animate-bounce-slow opacity-50">🤕</div>
        </div>
        <p className="text-gray-400 text-xl md:text-3xl text-center max-w-2xl animate-fade-in">
          "Our world is hurting..."
        </p>
        <div className="absolute bottom-10 w-full text-center">
          <div className="inline-block w-3/4 h-2 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-red-600 animate-[width_5s_ease-in-out] w-[20%]"></div>
          </div>
          <p className="text-red-500 text-xs mt-2 uppercase tracking-widest">Planet Health: CRITICAL</p>
        </div>
      </div>
    );
  }

  // Scene 1: Call to Action
  if (scene === 1) {
    return (
      <div className="h-full bg-gray-900 flex flex-col items-center justify-center relative overflow-hidden font-mono text-lime-400">
        <div className="absolute text-[20rem] opacity-10 font-black">{`{ }`}</div>
        <div className="z-10 flex flex-col items-center animate-fade-in-up">
          <div className="text-6xl mb-4">🦸‍♀️ 🦸‍♂️</div>
          <p className="text-2xl md:text-4xl font-bold text-center text-white mb-6">
            Heroes can rise from <span className="text-lime-400 underline decoration-wavy">anywhere</span>.
          </p>
          <div className="bg-black/50 p-4 rounded-xl border border-lime-500/50 font-mono text-lg">
            <code>if (planet.health &lt; 50) {'{'} save(); {'}'}</code>
          </div>
        </div>
      </div>
    );
  }

  // Scene 2: Eco Guardians
  if (scene === 2) {
    return (
      <div className="h-full bg-emerald-950 flex flex-col items-center justify-center relative overflow-hidden">
        <h2 className="text-4xl text-white font-bold mb-12 animate-fade-in">Meet Your Helpers</h2>
        <div className="flex gap-8 md:gap-16">
          <div className="flex flex-col items-center animate-float" style={{ animationDelay: '0s' }}>
            <div className="text-8xl mb-4 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]">🌱</div>
            <span className="text-emerald-400 font-bold bg-black/30 px-3 py-1 rounded-full">Sprout</span>
          </div>
          <div className="flex flex-col items-center animate-float" style={{ animationDelay: '1s' }}>
            <div className="text-8xl mb-4 drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]">💧</div>
            <span className="text-sky-400 font-bold bg-black/30 px-3 py-1 rounded-full">Droplet</span>
          </div>
          <div className="flex flex-col items-center animate-float" style={{ animationDelay: '2s' }}>
            <div className="text-8xl mb-4 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">☀️</div>
            <span className="text-yellow-400 font-bold bg-black/30 px-3 py-1 rounded-full">Spark</span>
          </div>
        </div>
      </div>
    );
  }

  // Scene 3: Learning the Code (Interactive)
  if (scene === 3) {
    return (
      <div className="h-full bg-[#1e1e1e] flex flex-row">
        {/* Left: Tutorial Console */}
        <div className="w-1/2 p-8 flex flex-col justify-center border-r border-gray-700">
          <h3 className="text-lime-400 font-mono text-xl mb-4 uppercase tracking-widest">
            <span className="animate-pulse">_</span>Terminal Active
          </h3>
          
          <div className="space-y-6">
            <p className="text-white text-lg">
              To heal the Earth, you must speak the language of the Web: <strong className="text-lime-300">HTML</strong>.
            </p>

            <div className="bg-black p-6 rounded-xl border border-gray-700 shadow-2xl">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>

              {tutorialStep === 0 && (
                <div className="animate-fade-in">
                  <p className="text-gray-400 mb-2">// Step 1: Make a big headline.</p>
                  <p className="text-gray-400 mb-2">// Type: &lt;h1&gt;Save&lt;/h1&gt;</p>
                  <div className="flex items-center gap-2 text-xl font-mono">
                    <span className="text-lime-500">&gt;</span>
                    <input 
                      autoFocus
                      type="text" 
                      value={typedCode}
                      onChange={handleTutorialInput}
                      onKeyDown={(e) => e.key === 'Enter' && checkCode()}
                      className="bg-transparent text-white outline-none w-full placeholder-gray-700"
                      placeholder="Type here..."
                    />
                  </div>
                </div>
              )}

              {tutorialStep === 1 && (
                <div className="animate-fade-in">
                  <p className="text-gray-400 mb-2 text-green-400">✓ Headline Established!</p>
                  <p className="text-gray-400 mb-2">// Step 2: Plant a description.</p>
                  <p className="text-gray-400 mb-2">// Type: &lt;p&gt;Plant trees&lt;/p&gt;</p>
                  <div className="flex items-center gap-2 text-xl font-mono">
                    <span className="text-lime-500">&gt;</span>
                    <input 
                      autoFocus
                      type="text" 
                      value={typedCode}
                      onChange={handleTutorialInput}
                      onKeyDown={(e) => e.key === 'Enter' && checkCode()}
                      className="bg-transparent text-white outline-none w-full placeholder-gray-700"
                      placeholder="Type here..."
                    />
                  </div>
                </div>
              )}

              {tutorialStep === 2 && (
                <div className="animate-fade-in">
                  <p className="text-gray-400 mb-2 text-green-400">✓ Trees planted!</p>
                  <p className="text-gray-400 mb-2">// Step 3: Add an image of water.</p>
                  <p className="text-gray-400 mb-2">// Type: &lt;img src="river.png"&gt;</p>
                  <div className="flex items-center gap-2 text-xl font-mono">
                    <span className="text-lime-500">&gt;</span>
                    <input 
                      autoFocus
                      type="text" 
                      value={typedCode}
                      onChange={handleTutorialInput}
                      onKeyDown={(e) => e.key === 'Enter' && checkCode()}
                      className="bg-transparent text-white outline-none w-full placeholder-gray-700"
                      placeholder="Type here..."
                    />
                  </div>
                </div>
              )}
              
              <button onClick={checkCode} className="mt-4 bg-gray-800 hover:bg-gray-700 text-white text-xs px-3 py-1 rounded uppercase">Execute Code</button>
            </div>
          </div>
        </div>

        {/* Right: Visual Feedback */}
        <div className="w-1/2 bg-sky-900 relative overflow-hidden transition-colors duration-1000">
          {/* Sky */}
          <div className={`absolute inset-0 transition-all duration-1000 ${tutorialStep > 0 ? 'bg-sky-400' : 'bg-gray-800'}`}></div>
          
          {/* Sun */}
          <div className={`absolute top-10 right-10 text-6xl transition-all duration-1000 ${tutorialStep > 0 ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>☀️</div>

          {/* Ground */}
          <div className={`absolute bottom-0 w-full h-1/3 transition-colors duration-1000 ${tutorialStep > 1 ? 'bg-green-600' : 'bg-amber-900'}`}></div>

          {/* Elements */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
             {tutorialStep >= 1 && (
               <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-lg animate-bounce-slow mb-8">SAVE THE FOREST</h1>
             )}
             
             <div className="flex gap-4 items-end relative z-10">
               {tutorialStep >= 2 && (
                 <>
                   <span className="text-6xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>🌲</span>
                   <span className="text-5xl animate-fade-in-up" style={{ animationDelay: '0.3s' }}>🌳</span>
                   <span className="text-6xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>🌲</span>
                 </>
               )}
             </div>
          </div>
          
          {/* River Overlay */}
          {tutorialStep >= 2 && ( // Pre-load visual for step 3
             <div className="absolute bottom-0 w-full h-4 bg-blue-400/0"></div>
          )}
        </div>
      </div>
    );
  }

  // Scene 4: Map Reveal
  if (scene === 4) {
    return (
      <div className="h-full bg-black flex items-center justify-center overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-900 via-black to-black"></div>
        <div className="grid grid-cols-2 gap-8 animate-spin-slow">
           <div className="p-8 border border-emerald-500/30 rounded-2xl bg-black/50 backdrop-blur animate-pulse">🌴 CodeCanopy</div>
           <div className="p-8 border border-yellow-500/30 rounded-2xl bg-black/50 backdrop-blur animate-pulse delay-75">☀️ SolarCircuit</div>
           <div className="p-8 border border-blue-500/30 rounded-2xl bg-black/50 backdrop-blur animate-pulse delay-100">💧 AquaLoop</div>
           <div className="p-8 border border-orange-500/30 rounded-2xl bg-black/50 backdrop-blur animate-pulse delay-150">♻️ TrashTrek</div>
        </div>
        <div className="absolute text-white text-2xl font-bold bg-black px-8 py-4">Unlocking World Map...</div>
      </div>
    );
  }

  // Scene 5: Choice
  return (
    <div className="h-full bg-gray-900 flex flex-col items-center justify-center relative text-white">
      <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/U3qYN8S0j3bpK/giphy.gif')] opacity-5 bg-cover"></div>
      
      <h2 className="text-5xl font-black mb-8 text-center leading-tight">
        The Planet Awaits.<br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500">Are you ready?</span>
      </h2>

      <div className="w-32 h-32 bg-emerald-500 rounded-full flex items-center justify-center text-6xl mb-8 shadow-[0_0_50px_rgba(16,185,129,0.6)] animate-pulse">
        🧑‍🚀
      </div>

      <button
        onClick={onComplete}
        className="px-12 py-5 bg-white text-black rounded-xl font-bold text-xl hover:bg-lime-400 transition-all transform hover:scale-105 shadow-xl z-10"
      >
        Start My Adventure 🚀
      </button>
    </div>
  );
};

export default Cutscene;