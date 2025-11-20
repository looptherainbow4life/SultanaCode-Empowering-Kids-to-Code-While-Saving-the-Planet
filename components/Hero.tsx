import React from 'react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="relative h-full flex flex-col items-center justify-center bg-gray-900 overflow-hidden text-white selection:bg-lime-400 selection:text-black">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <div className="mb-8 animate-float inline-block relative">
          <div className="absolute -inset-4 bg-lime-400/20 rounded-full blur-xl animate-pulse"></div>
          <span className="text-9xl relative z-10 drop-shadow-2xl">🌍</span>
          <div className="absolute -bottom-2 -right-8 text-7xl rotate-12 hover:rotate-45 transition-transform cursor-pointer">💻</div>
        </div>
        
        <h1 className="text-7xl md:text-8xl font-black tracking-tighter mb-2 text-white drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]">
          Sultana<span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500">Code</span>
        </h1>
        
        <div className="flex flex-wrap justify-center gap-4 mb-8 font-mono text-sm md:text-base text-emerald-400">
          <span className="bg-emerald-900/50 border border-emerald-500/30 px-3 py-1 rounded">&lt;html&gt;</span>
          <span className="bg-emerald-900/50 border border-emerald-500/30 px-3 py-1 rounded">&lt;save-planet&gt;</span>
          <span className="bg-emerald-900/50 border border-emerald-500/30 px-3 py-1 rounded">&lt;/future&gt;</span>
        </div>
        
        <p className="text-2xl md:text-3xl font-medium text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Become a <span className="text-lime-400 font-bold">Web Architect</span>. Write HTML to plant digital forests and power the future.
        </p>

        <button 
          onClick={onStart}
          className="group relative px-14 py-6 bg-gradient-to-r from-lime-400 to-emerald-500 text-black rounded-2xl font-black text-2xl shadow-[0_0_50px_rgba(16,185,129,0.6)] transition-all hover:scale-105 hover:shadow-[0_0_80px_rgba(163,230,53,0.8)] active:scale-95 ring-4 ring-black ring-offset-4 ring-offset-emerald-500"
        >
          <span className="relative z-10 flex items-center gap-3">
            LAUNCH MISSION
            <svg className="w-8 h-8 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </span>
        </button>
      </div>

      {/* Tech Footer */}
      <div className="absolute bottom-0 w-full bg-black/50 backdrop-blur-sm border-t border-emerald-900/50 p-4 flex justify-between text-emerald-600 font-mono text-xs uppercase tracking-widest">
        <span>System Status: Online</span>
        <span>Gemini 3 Pro: Connected</span>
        <span>v2.5.0 [Eco-Build]</span>
      </div>
    </div>
  );
};

export default Hero;