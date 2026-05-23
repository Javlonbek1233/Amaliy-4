import React, { useState, useEffect } from 'react';
import { Store, MenuItem } from '../types';
import { STORES_DATABASE } from '../mockData';
import { ChefHat, Flame, Award, Clock, Users, Check, ShoppingCart, RefreshCw, AlertCircle } from 'lucide-react';

interface FoodCourtProps {
  onNotify: (message: string) => void;
}

export default function FoodCourt({ onNotify }: FoodCourtProps) {
  const eateries = STORES_DATABASE.filter(s => s.category === 'Food');
  const [selectedEatery, setSelectedEatery] = useState<Store>(eateries[0]);
  const [cartItem, setCartItem] = useState<MenuItem | null>(null);
  
  // Simulated ordering queue states
  const [activeOrder, setActiveOrder] = useState<{
    itemName: string;
    eateryName: string;
    queuePosition: number;
    etaSeconds: number;
  } | null>(null);

  // Auto-count down the food queue arrival!
  useEffect(() => {
    if (!activeOrder) return;
    
    const interval = setInterval(() => {
      setActiveOrder(prev => {
        if (!prev) return null;
        if (prev.etaSeconds <= 1) {
          onNotify(`🔔 Your order of "${prev.itemName}" from ${prev.eateryName} is ready! Please collect it at the conveyor portal.`);
          clearInterval(interval);
          return null;
        }

        // Randomly decrement queue position
        const decrQueue = Math.random() > 0.7 && prev.queuePosition > 1;
        
        return {
          ...prev,
          queuePosition: decrQueue ? prev.queuePosition - 1 : prev.queuePosition,
          etaSeconds: prev.etaSeconds - 1
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeOrder]);

  const handlePlaceOrder = (item: MenuItem) => {
    if (activeOrder) {
      onNotify("⚠️ You currently have a meal synthesizing in the queue. Please wait!");
      return;
    }
    
    // Set a queue countdown
    setActiveOrder({
      itemName: item.name,
      eateryName: selectedEatery.name,
      queuePosition: 5,
      etaSeconds: 45 // 45 seconds countdown
    });
    
    onNotify(`🚀 Transmitted order for "${item.name}" ($${item.price}) to ${selectedEatery.name}. Sensor tracking active.`);
  };

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="w-full space-y-6" id="food_court_explorer">
      {/* Active Order Queue Header indicator */}
      {activeOrder && (
        <div className="p-4 rounded-none bg-zinc-950 border border-zinc-800 text-white flex flex-wrap justify-between items-center gap-4 animate-pulse">
          <div className="flex items-center gap-3">
            <RefreshCw className="w-5 h-5 text-white animate-spin" />
            <div>
              <h4 className="text-sm font-sans font-black text-white uppercase tracking-widest italic">
                SYNTHESIZING: {activeOrder.itemName}
              </h4>
              <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-wide">
                Source Retailer: {activeOrder.eateryName} | Conveyor Sync
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 font-mono text-center">
            <div className="bg-black border border-zinc-800 p-2 rounded-none min-w-[90px]">
              <span className="block text-[8px] text-zinc-500 uppercase tracking-widest">Queue Index</span>
              <span className="text-base font-bold text-white">#{activeOrder.queuePosition}</span>
            </div>
            <div className="bg-black border border-zinc-800 p-2 rounded-none min-w-[90px]">
              <span className="block text-[8px] text-zinc-500 uppercase tracking-widest">Synthesize ETA</span>
              <span className="text-base font-bold text-white">{formatTime(activeOrder.etaSeconds)}s</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Restaurants Selection Sidebar */}
        <div className="lg:col-span-1 space-y-3.5">
          <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest pointer-events-none px-1 font-bold">
            PARTNER EATERIES LIST
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
            {eateries.map((eatery) => {
              const works = selectedEatery.id === eatery.id;
              return (
                <button
                  key={eatery.id}
                  onClick={() => setSelectedEatery(eatery)}
                  className={`p-3.5 rounded-none text-left border transition-all relative overflow-hidden group cursor-pointer ${
                    works
                      ? 'bg-white border-white text-black shadow-md'
                      : 'bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5 z-10 relative">
                    <span className={`w-2 h-2 rounded-none bg-black border border-zinc-700 ${works ? 'bg-black' : ''}`} />
                    <div>
                      <h4 className={`text-xs font-sans font-black uppercase tracking-wider transition-colors ${
                        works ? 'text-black italic' : 'text-zinc-200 group-hover:text-white'
                      }`}>
                        {eatery.name}
                      </h4>
                      <span className={`block text-[8px] font-mono uppercase tracking-wider ${
                        works ? 'text-zinc-700' : 'text-zinc-500'
                      }`}>{eatery.locationCode}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-3 text-[10px] font-mono z-10 relative">
                    <span className="flex items-center gap-1 font-semibold uppercase">
                      <Clock className="w-3 h-3" /> {eatery.closingTime}
                    </span>
                    <span className={`font-bold ${
                      works 
                        ? 'text-black' 
                        : eatery.crowdPercentage > 70 ? 'text-zinc-400' : 'text-zinc-550'
                    }`}>
                      {eatery.crowdPercentage}% Busy
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Eatery Detailed Menu Panel */}
        <div className="lg:col-span-3 p-5 rounded-none bg-zinc-950 border border-zinc-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between border-b border-zinc-900 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-none bg-white text-black font-extrabold">
                <ChefHat className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-sans font-black text-white uppercase tracking-widest italic">
                  {selectedEatery.name} DIGITAL SLATE
                </h3>
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-mono">{selectedEatery.description}</p>
              </div>
            </div>

            {/* Quick stats indicators */}
            <div className="flex gap-4 font-mono text-xs text-zinc-400">
              <div className="flex items-center gap-1.5 leading-none bg-black border border-zinc-900 px-2 py-1 uppercase font-bold text-[10px] tracking-widest">
                <Users className="w-3.5 h-3.5 text-zinc-500" />
                <span>Wait Index: <strong className="text-white">10m</strong></span>
              </div>
            </div>
          </div>

          {/* Menus Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {selectedEatery.menu?.map((item, index) => (
              <div
                key={index}
                className="p-3.5 rounded-none bg-black border border-zinc-900 hover:border-zinc-700 transition-all flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-sans font-black uppercase text-white tracking-widest">{item.name}</h4>
                    <span className="text-xs font-mono font-bold text-white">{item.price}</span>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 pb-1">
                    {item.isSpicy && (
                      <span className="px-1.5 py-0.5 rounded-none text-[8px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold flex items-center gap-0.5 uppercase tracking-wide">
                        <Flame className="w-2.5 h-2.5" /> HOT SPICE
                      </span>
                    )}
                    {item.isVegetarian && (
                      <span className="px-1.5 py-0.5 rounded-none text-[8px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold uppercase tracking-wide">
                        VEGAN
                      </span>
                    )}
                    <span className="px-1.5 py-0.5 rounded-none text-[8px] font-mono bg-zinc-950 border border-zinc-900 text-zinc-500 uppercase tracking-wide">
                      {item.calories} kCal
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-900 pt-3 mt-3">
                  <div className="flex items-center gap-1">
                    <span className="text-white text-xs font-bold font-mono">★ {item.rating}</span>
                    <span className="text-[10px] text-zinc-500 uppercase font-mono">Sensory Rating</span>
                  </div>

                  <button
                    onClick={() => handlePlaceOrder(item)}
                    className="px-3 py-1.5 bg-white hover:bg-cyan-400 text-black text-[10px] font-sans font-black uppercase rounded-none flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    Place Queue Order
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick legal/disclaimer tag */}
          <div className="p-3 bg-zinc-900/20 rounded-none border border-zinc-900 text-[9px] font-mono text-zinc-500 flex items-center gap-1.5 pointer-events-none uppercase tracking-wide">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            <span>
              Meal production is automated by robotic baristas & magnetic conveyors under strict cybernetic cleanliness certifications.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
