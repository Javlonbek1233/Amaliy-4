import React, { useState, useEffect } from 'react';
import { Store } from './types';
import MallMap from './components/MallMap';
import StoreFinder from './components/StoreFinder';
import AiAssistant from './components/AiAssistant';
import FoodCourt from './components/FoodCourt';
import ParkingGrid from './components/ParkingGrid';
import ArNavigator from './components/ArNavigator';
import CrowdAnalytics from './components/CrowdAnalytics';
import { STORES_DATABASE } from './mockData';
import { 
  Building2, 
  Search, 
  Cpu, 
  MapPin, 
  Clock, 
  Car, 
  Share2, 
  Compass, 
  Flame, 
  HelpCircle, 
  Camera, 
  BarChart3, 
  ChevronRight, 
  Info,
  Bell
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('explore');
  const [selectedFloor, setSelectedFloor] = useState<number>(1);
  const [selectedStore, setSelectedStore] = useState<Store | null>(STORES_DATABASE[0]);
  const [vibeMode, setVibeMode] = useState<'Standard' | 'Overdrive'>('Standard');

  // Exclusive claim deals state
  const [claimedDeal, setClaimedDeal] = useState<{ code: string; store: string; title: string } | null>(null);

  // Global notifications logs
  const [notifs, setNotifs] = useState<string[]>([]);
  const [activeNotif, setActiveNotif] = useState<string | null>(null);

  // Time ticker state
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const triggerNotification = (message: string) => {
    setNotifs(prev => [message, ...prev.slice(0, 9)]);
    setActiveNotif(message);
    setTimeout(() => {
      setActiveNotif(null);
    }, 4500);
  };

  const handleHighlightStore = (storeOrId: Store | string) => {
    let store: Store | undefined;
    if (typeof storeOrId === 'string') {
      store = STORES_DATABASE.find(s => s.id === storeOrId);
    } else {
      store = storeOrId;
    }

    if (store) {
      setSelectedStore(store);
      setSelectedFloor(store.floor);
      setActiveTab('explore');
      triggerNotification(`📍 Blueprint aligned to ${store.name} layout on Floor ${store.floor === 0 ? 'GF' : store.floor}.`);
    }
  };

  const handleClaimDealCode = (code: string, store: string, title: string) => {
    setClaimedDeal({ code, store, title });
    setActiveTab('directory');
    triggerNotification(`🎟️ Claimed Exclusive Voucher code "${code}" from ${store}! Code aligned to your loyalty grid.`);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans transition-all duration-500 overflow-x-hidden select-none relative pb-12">
      {/* HUD Notification Toast */}
      {activeNotif && (
        <div className="fixed top-6 right-6 z-50 p-4 rounded-none bg-black border border-zinc-700 text-cyan-300 text-xs shadow-2xl flex items-center gap-3 animate-bounce max-w-sm">
          <Bell className="w-5 h-5 text-cyan-400 animate-pulse flex-shrink-0" />
          <span className="font-mono uppercase tracking-wider">{activeNotif}</span>
        </div>
      )}

      {/* Cybernetic outer ambient grid line highlights */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

      {/* Top Navigation banner header */}
      <header className="border-b border-zinc-800 bg-black/90 backdrop-blur-xl sticky top-0 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-24 flex items-center justify-between">
          
          {/* Logo Name */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black font-black text-xl italic font-sans select-none shadow-md">
              S
            </div>
            
            <div className="flex items-baseline gap-3">
              <h1 className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic text-white font-sans leading-none">
                SHOPCITY
              </h1>
              <span className="text-zinc-500 text-[10px] md:text-xs tracking-widest uppercase font-semibold hidden sm:inline">
                V.04 Smart Atrium
              </span>
            </div>
          </div>

          {/* Quick HUD Metrics */}
          <div className="hidden lg:flex items-center gap-6 font-mono text-[10px] text-zinc-400 border-l border-zinc-800 pl-6">
            <div className="space-y-0.5">
              <span className="text-zinc-500">SYSTEM TIME (UTC)</span>
              <span className="block text-white font-bold tracking-tight text-right">{timeStr}</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-zinc-500">MALL INTEL CAP</span>
              <span className="block text-cyan-400 font-bold uppercase text-right leading-none">Optimal Secure</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-zinc-500">LOYALTY TOKEN</span>
              <span className="block text-emerald-400 font-extrabold text-right leading-none">GRID-SC-889</span>
            </div>
            
            {/* Overdrive cosmetic style toggle */}
            <button
              onClick={() => {
                const isS = vibeMode === 'Standard';
                setVibeMode(isS ? 'Overdrive' : 'Standard');
                triggerNotification(`⚙️ Atmosphere preset altered to ${isS ? 'CYBERPUNK OVERDRIVE' : 'LUXURY MINIMAL'}.`);
              }}
              className={`px-3 py-1.5 rounded-none text-[9px] font-bold tracking-widest uppercase cursor-pointer transition-all ${
                vibeMode === 'Overdrive'
                  ? 'bg-cyan-400 text-black shadow-[0_0_8px_rgba(34,211,238,0.5)]'
                  : 'bg-zinc-950 border border-zinc-800 text-cyan-400 hover:text-white'
              }`}
            >
              {vibeMode === 'Overdrive' ? 'HOLO_OVERDRIVE' : 'STANDARD_AMBIENT'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 space-y-6">
        
        {/* Horizontal Navigation Control Deck tabs with Bold Typography Blocks */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-950 border border-zinc-800 shadow-xl select-none">
          <button
            onClick={() => setActiveTab('explore')}
            className={`px-4.5 py-3 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              activeTab === 'explore'
                ? 'bg-white text-black font-black hover:bg-cyan-400'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Compass className="w-4 h-4" />
            Interactive Map
          </button>

          <button
            onClick={() => setActiveTab('directory')}
            className={`px-4.5 py-3 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              activeTab === 'directory'
                ? 'bg-white text-black font-black hover:bg-cyan-400'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Search className="w-4 h-4" />
            Store Director ({STORES_DATABASE.length})
          </button>

          <button
            onClick={() => setActiveTab('assistant')}
            className={`px-4.5 py-3 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              activeTab === 'assistant'
                ? 'bg-white text-black font-black hover:bg-cyan-400'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Cpu className="w-4 h-4" />
            Gemini Steward
          </button>

          <button
            onClick={() => setActiveTab('dining')}
            className={`px-4.5 py-3 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              activeTab === 'dining'
                ? 'bg-white text-black font-black hover:bg-cyan-400'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Flame className="w-4 h-4" />
            Sense Food Court
          </button>

          <button
            onClick={() => setActiveTab('parking')}
            className={`px-4.5 py-3 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              activeTab === 'parking'
                ? 'bg-white text-black font-black hover:bg-cyan-400'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Car className="w-4 h-4" />
            EV Parking Grid
          </button>

          <button
            onClick={() => setActiveTab('ar_nav')}
            className={`px-4.5 py-3 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              activeTab === 'ar_nav'
                ? 'bg-white text-black font-black hover:bg-cyan-400'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Camera className="w-4 h-4" />
            AR Visor Spec
          </button>

          <button
            onClick={() => setActiveTab('traffic')}
            className={`px-4.5 py-3 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              activeTab === 'traffic'
                ? 'bg-white text-black font-black hover:bg-cyan-400'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Crowd Telemetry
          </button>
        </div>

        {/* Tab content panel views */}
        <div className="w-full transition-all duration-500">
          {activeTab === 'explore' && (
            <MallMap
              selectedFloor={selectedFloor}
              setSelectedFloor={setSelectedFloor}
              selectedStore={selectedStore}
              setSelectedStore={setSelectedStore}
              activeTab={activeTab}
            />
          )}

          {activeTab === 'directory' && (
            <StoreFinder
              onHighlightStore={handleHighlightStore}
              onClaimDeal={handleClaimDealCode}
              activeDeal={claimedDeal}
              setActiveDeal={setClaimedDeal}
            />
          )}

          {activeTab === 'assistant' && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Chat column spans 3 */}
              <div className="lg:col-span-3">
                <AiAssistant
                  onHighlightStore={handleHighlightStore}
                  onClaimDeal={handleClaimDealCode}
                />
              </div>

              {/* High-tech mall bulletin sidebar */}
              <div className="p-5 rounded-2xl glassmorphism border-white/5 space-y-4">
                <h4 className="text-xs font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5 font-sans">
                  <Info className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  Steward Intelligence
                </h4>
                
                <p className="text-xs text-header font-display font-medium text-white">
                  ShopCity is powered by Google Gemini Server Models.
                </p>

                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Our neural network assistant uses advanced NLP vectors to understand queries and propose outfit ideas based on actual partner boutique inventories.
                </p>

                <div className="p-3 bg-gray-950/60 rounded-lg border border-cyan-500/10 text-[9px] font-mono text-cyan-300">
                  <span className="block text-[8px] text-gray-500 uppercase font-mono">Telemetry Endpoint</span>
                  <span>/api/chat // ONLINE</span>
                </div>

                <div className="border-t border-white/5 pt-4 space-y-2 text-[10px] text-gray-500 font-mono">
                  <span>VIRTUAL IDENTITY TAGS:</span>
                  <div className="flex flex-wrap gap-1">
                    <span className="bg-gray-900 px-1.5 py-0.5 rounded leading-none text-gray-400">#GeminiFlash</span>
                    <span className="bg-gray-900 px-1.5 py-0.5 rounded leading-none text-gray-400">#StylistAI</span>
                    <span className="bg-gray-900 px-1.5 py-0.5 rounded leading-none text-gray-400">#LuxurySteward</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'dining' && (
            <FoodCourt onNotify={triggerNotification} />
          )}

          {activeTab === 'parking' && (
            <ParkingGrid onNotify={triggerNotification} />
          )}

          {activeTab === 'ar_nav' && (
            <ArNavigator onNotify={triggerNotification} />
          )}

          {activeTab === 'traffic' && (
            <CrowdAnalytics />
          )}
        </div>

        {/* Footer info bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/5 pt-6 text-[10px] font-mono text-gray-500">
          <div>
            <span>SYSTEM_PLATFORM: <strong>ShopCity v1.2</strong></span>
          </div>
          <div className="text-left md:text-center">
            <span>NETWORK INTEGRITY: <strong>SECURE HYBRID</strong></span>
          </div>
          <div className="text-left md:text-right">
            <span>© 2026 ShopCity Intelligent Atrix Group. All rights reserved.</span>
          </div>
        </div>

      </main>
    </div>
  );
}
