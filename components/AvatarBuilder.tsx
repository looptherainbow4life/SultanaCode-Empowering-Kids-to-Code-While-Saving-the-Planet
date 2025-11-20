import React, { useState } from 'react';
import { AvatarConfig } from '../types';

interface AvatarBuilderProps {
  onComplete: (config: AvatarConfig) => void;
  initialConfig: AvatarConfig;
}

const AvatarBuilder: React.FC<AvatarBuilderProps> = ({ onComplete, initialConfig }) => {
  const [config, setConfig] = useState<AvatarConfig>(initialConfig);

  // Options data
  const skinTones = ['#fcece2', '#f5d0b0', '#e0ac69', '#a67b5b', '#5c3e36', '#3a2318'];
  const hairStyles = [
    { id: 'short', label: 'Short', icon: '🧑' },
    { id: 'buns', label: 'Space Buns', icon: '👧' },
    { id: 'locs', label: 'Locs', icon: '👨‍🦱' },
    { id: 'curly', label: 'Curly', icon: '👩‍🦱' },
  ];
  const outfits = [
    { id: 'vine', label: 'Vine Robe', color: 'bg-green-600' },
    { id: 'denim', label: 'Recycled Denim', color: 'bg-blue-600' },
    { id: 'orange', label: 'Solar Tech Suit', color: 'bg-orange-500' },
    { id: 'earth', label: 'Moss Tunic', color: 'bg-emerald-800' },
  ];
  const accessories = [
    { id: 'none', label: 'None', icon: '❌' },
    { id: 'leaf', label: 'Leaf Hat', icon: '🍃' },
    { id: 'solar', label: 'Solar Goggles', icon: '😎' },
    { id: 'flower', label: 'Bloom Crown', icon: '🌸' },
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 bg-gradient-to-b from-sky-100 to-green-50 animate-fade-in">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left: Preview */}
        <div className="w-full md:w-1/2 bg-emerald-50 p-10 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-green-100">
          <h2 className="text-2xl font-bold text-emerald-800 mb-8">Your Eco-Hero</h2>
          
          {/* Avatar Visualization */}
          <div className="relative w-64 h-64">
            {/* Body / Skin */}
            <div 
              className="absolute inset-x-12 bottom-0 top-12 rounded-full mx-auto w-32 transition-colors duration-300"
              style={{ backgroundColor: config.skinTone }}
            ></div>
            
            {/* Outfit */}
            <div className={`absolute bottom-0 inset-x-8 h-24 rounded-t-3xl mx-auto w-40 transition-colors duration-300 ${outfits.find(o => o.id === config.clothing)?.color}`}>
               <div className="flex justify-center mt-4">
                  <span className="text-white/50 text-2xl">♻️</span>
               </div>
            </div>

            {/* Head */}
            <div 
              className="absolute top-8 inset-x-0 mx-auto w-32 h-36 rounded-3xl shadow-sm transition-colors duration-300"
              style={{ backgroundColor: config.skinTone }}
            >
              {/* Face */}
              <div className="absolute top-12 left-6 w-4 h-4 bg-black/80 rounded-full"></div>
              <div className="absolute top-12 right-6 w-4 h-4 bg-black/80 rounded-full"></div>
              <div className="absolute bottom-8 left-10 w-12 h-4 bg-black/10 rounded-full"></div>
            </div>

            {/* Hair Indicator (Simplified visual) */}
            <div className="absolute top-4 right-0 left-0 text-center text-6xl drop-shadow-md transform -translate-y-4">
               {hairStyles.find(h => h.id === config.hairStyle)?.icon}
            </div>

            {/* Accessory */}
            {config.accessory !== 'none' && (
              <div className="absolute -top-6 left-0 right-0 text-center text-6xl drop-shadow-xl animate-bounce-slow">
                {accessories.find(a => a.id === config.accessory)?.icon}
              </div>
            )}
          </div>
        </div>

        {/* Right: Controls */}
        <div className="w-full md:w-1/2 p-8 overflow-y-auto">
          <div className="space-y-8">
            
            {/* Skin Tone */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Skin Tone</label>
              <div className="flex gap-3 flex-wrap">
                {skinTones.map(tone => (
                  <button
                    key={tone}
                    onClick={() => setConfig({ ...config, skinTone: tone })}
                    className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${config.skinTone === tone ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-transparent'}`}
                    style={{ backgroundColor: tone }}
                  />
                ))}
              </div>
            </div>

            {/* Hair */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Hair Style</label>
              <div className="grid grid-cols-4 gap-2">
                {hairStyles.map(style => (
                  <button
                    key={style.id}
                    onClick={() => setConfig({ ...config, hairStyle: style.id })}
                    className={`p-2 rounded-xl border text-2xl ${config.hairStyle === style.id ? 'bg-emerald-100 border-emerald-500' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
                  >
                    {style.icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Clothing */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Eco-Outfit</label>
              <div className="grid grid-cols-2 gap-2">
                {outfits.map(fit => (
                  <button
                    key={fit.id}
                    onClick={() => setConfig({ ...config, clothing: fit.id })}
                    className={`p-3 rounded-xl border text-sm font-medium transition-all ${config.clothing === fit.id ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                  >
                    {fit.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Accessories */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Gear</label>
              <div className="grid grid-cols-4 gap-2">
                {accessories.map(acc => (
                  <button
                    key={acc.id}
                    onClick={() => setConfig({ ...config, accessory: acc.id })}
                    className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 ${config.accessory === acc.id ? 'bg-emerald-100 border-emerald-500' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
                  >
                    <span className="text-2xl">{acc.icon}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          <button
            onClick={() => onComplete(config)}
            className="w-full mt-8 bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transform transition-all active:scale-95 shadow-lg shadow-emerald-200"
          >
            Start Your Journey! 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default AvatarBuilder;
