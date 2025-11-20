import React from 'react';

interface WorldMapProps {
  onSelectWorld: (worldId: string) => void;
  onBack: () => void;
}

const WorldMap: React.FC<WorldMapProps> = ({ onSelectWorld, onBack }) => {
  const worlds = [
    { id: 'canopy', name: 'CodeCanopy', theme: 'Jungle Logic', icon: '🌴', color: 'bg-emerald-500', locked: false, pos: 'top-1/4 left-1/4' },
    { id: 'solar', name: 'SolarCircuit', theme: 'Energy Arrays', icon: '☀️', color: 'bg-yellow-500', locked: true, pos: 'top-1/3 right-1/4' },
    { id: 'aqua', name: 'AquaLoop', theme: 'Flow Cycles', icon: '💧', color: 'bg-blue-500', locked: true, pos: 'bottom-1/3 left-1/3' },
    { id: 'trash', name: 'TrashTrek', theme: 'Sorting Algos', icon: '♻️', color: 'bg-orange-500', locked: true, pos: 'bottom-1/4 right-1/4' },
  ];

  return (
    <div className="relative w-full h-full bg-[#1a4731] overflow-hidden flex flex-col">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      {/* Header */}
      <div className="relative z-10 p-6 flex justify-between items-center bg-black/20 backdrop-blur-md">
        <button onClick={onBack} className="text-white font-bold hover:text-lime-300 flex items-center gap-2">
          ← Back to Base
        </button>
        <div className="flex items-center gap-4">
          <span className="bg-black/40 px-4 py-2 rounded-full text-white font-mono border border-white/20">XP: 0</span>
          <span className="bg-black/40 px-4 py-2 rounded-full text-white font-mono border border-white/20">Badges: 0</span>
        </div>
      </div>

      <div className="flex-1 relative">
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Connecting lines (visual only) */}
            <svg className="w-full h-full opacity-30">
              <path d="M300 200 L600 300 L400 500 L700 600" fill="none" stroke="white" strokeWidth="4" strokeDasharray="10 10" />
            </svg>
         </div>

         <h1 className="text-center text-4xl font-black text-white mt-8 drop-shadow-lg tracking-wider">SELECT WORLD</h1>

         {/* World Nodes */}
         {worlds.map((world) => (
           <button
             key={world.id}
             disabled={world.locked}
             onClick={() => !world.locked && onSelectWorld(world.id)}
             className={`absolute transform -translate-x-1/2 -translate-y-1/2 group transition-all duration-300 hover:scale-110 ${world.pos}`}
             style={{ left: world.pos.includes('left') ? undefined : undefined }} // Tailwind handles pos, this is just a placeholder logic for the inline style if needed, but tailwind classes above handle it.
           >
             <div className={`w-24 h-24 md:w-32 md:h-32 rounded-full shadow-2xl border-4 flex flex-col items-center justify-center relative ${
               world.locked ? 'bg-gray-600 border-gray-500 grayscale' : `${world.color} border-white cursor-pointer animate-float`
             }`}>
                <span className="text-4xl mb-1">{world.icon}</span>
                {world.locked && <span className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center text-2xl">🔒</span>}
             </div>
             <div className={`mt-4 px-4 py-2 rounded-xl text-center backdrop-blur-md ${world.locked ? 'bg-gray-800/80 text-gray-400' : 'bg-white/90 text-emerald-900 font-bold'}`}>
                <div className="text-lg">{world.name}</div>
                <div className="text-xs font-normal opacity-80">{world.theme}</div>
             </div>
           </button>
         ))}
      </div>
    </div>
  );
};

export default WorldMap;
