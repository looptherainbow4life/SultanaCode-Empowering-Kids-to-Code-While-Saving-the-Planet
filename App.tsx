import React, { useState } from 'react';
import { ViewState, AvatarConfig } from './types';
import Hero from './components/Hero';
import AvatarBuilder from './components/AvatarBuilder';
import WorldMap from './components/WorldMap';
import CodeCanopy from './components/CodeCanopy';
import Cutscene from './components/Cutscene';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('HERO');
  const [avatar, setAvatar] = useState<AvatarConfig>({
    skinTone: '#e0ac69',
    hairStyle: 'short',
    clothing: 'vine',
    accessory: 'none'
  });

  const handleAvatarComplete = (config: AvatarConfig) => {
    setAvatar(config);
    setView('MAP');
  };

  const handleSelectWorld = (worldId: string) => {
    if (worldId === 'canopy') {
      setView('GAME_CANOPY');
    }
  };

  const renderView = () => {
    switch (view) {
      case 'HERO':
        return <Hero onStart={() => setView('CUTSCENE')} />;
      case 'CUTSCENE':
        return <Cutscene onComplete={() => setView('AVATAR')} />;
      case 'AVATAR':
        return <AvatarBuilder initialConfig={avatar} onComplete={handleAvatarComplete} />;
      case 'MAP':
        return <WorldMap onSelectWorld={handleSelectWorld} onBack={() => setView('HERO')} />;
      case 'GAME_CANOPY':
        return <CodeCanopy onExit={() => setView('MAP')} />;
      default:
        return <Hero onStart={() => setView('CUTSCENE')} />;
    }
  };

  return (
    <div className="h-screen w-screen bg-black overflow-hidden font-sans">
      {renderView()}
    </div>
  );
};

export default App;