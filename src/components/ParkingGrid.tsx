import React, { useState } from 'react';
import { ParkingSpace } from '../types';
import { PARKING_GRID } from '../mockData';
import { Car, AlertCircle, Compass, Check, Search, MapPin } from 'lucide-react';

interface ParkingGridProps {
  onNotify: (message: string) => void;
}

export default function ParkingGrid({ onNotify }: ParkingGridProps) {
  const [level, setLevel] = useState<'P1' | 'P2'>('P1');
  const [spaces, setSpaces] = useState<ParkingSpace[]>(PARKING_GRID);
  const [searchCarId, setSearchCarId] = useState<string>('');
  const [foundCarSpace, setFoundCarSpace] = useState<ParkingSpace | null>(null);

  // Filter spots on current level
  const displayedSpaces = spaces.filter((s) => s.level === level);

  // Reserve space toggling
  const handleSpaceClick = (space: ParkingSpace) => {
    if (space.status === 'Occupied') {
      onNotify(`⚠️ Slot ${space.id} is currently occupied by another hybrid vehicle.`);
      return;
    }
    const updated = spaces.map((s) => {
      if (s.id === space.id) {
        const newStatus = s.status === 'Reserved' ? 'Available' : 'Reserved';
        if (newStatus === 'Reserved') {
          onNotify(`🔒 Slot ${space.id} has been registered to your ShopCity ID.`);
        } else {
          onNotify(`🔓 Slot ${space.id} reservation revoked.`);
        }
        return { ...s, status: newStatus };
      }
      return s;
    });
    setSpaces(updated);
  };

  // Car Finder logic
  const handleFindCar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCarId.trim()) return;

    const matched = spaces.find(
      (s) => s.id.toLowerCase() === searchCarId.trim().toLowerCase()
    );

    if (matched) {
      setFoundCarSpace(matched);
      setLevel(matched.level);
      onNotify(`🔍 Located vehicle at Level ${matched.level}, Slotted segment ${matched.id}! Direction guidelines loaded.`);
    } else {
      setFoundCarSpace(null);
      onNotify(`❌ Vehicle code "${searchCarId}" could not be matched. Try: S1-01, S1-05, S2-03`);
    }
  };

  // Helper stats
  const totalOccupied = displayedSpaces.filter((s) => s.status === 'Occupied').length;
  const totalAvailable = displayedSpaces.filter((s) => s.status === 'Available').length;
  const occupancyPercentage = Math.round((totalOccupied / displayedSpaces.length) * 100);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-4 gap-6" id="parking_grid_root">
      {/* Parking Map Vector (Col Span 3) */}
      <div className="lg:col-span-3 p-5 rounded-none bg-zinc-950 border border-zinc-800 space-y-4 relative flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-sans font-black uppercase text-white tracking-widest flex items-center gap-1.5 italic">
              <Car className="w-4 h-4 text-cyan-400" />
              SMART PARKING LAYOUT MATRIX
            </h3>
            <p className="text-xs text-zinc-500 uppercase tracking-wider font-mono">Lock in spaces or trace vehicle slot pathways</p>
          </div>

          <div className="flex gap-1 bg-black p-1 rounded-none border border-zinc-900">
            <button
              onClick={() => {
                setLevel('P1');
                setFoundCarSpace(null);
              }}
              className={`px-3 py-1.5 text-xs rounded-none transition-all font-sans font-black uppercase ${
                level === 'P1' ? 'bg-white text-black font-black italic' : 'text-zinc-500 hover:text-white'
              }`}
            >
              P1 LEVEL
            </button>
            <button
              onClick={() => {
                setLevel('P2');
                setFoundCarSpace(null);
              }}
              className={`px-3 py-1.5 text-xs rounded-none transition-all font-sans font-black uppercase ${
                level === 'P2' ? 'bg-white text-black font-black italic' : 'text-zinc-500 hover:text-white'
              }`}
            >
              P2 LEVEL
            </button>
          </div>
        </div>

        {/* Dynamic Vector Parking map representation */}
        <div className="relative w-full aspect-[650/300] bg-black border border-zinc-900 rounded-none overflow-hidden p-4 my-2">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:25px_25px] pointer-events-none" />

          {/* Core Central Elevator/Stairs core on parking floor */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 rounded-none bg-zinc-900 border border-zinc-800 text-center z-10 w-32 pointer-events-none shadow-xl">
            <Compass className="w-5 h-5 mx-auto text-zinc-100" />
            <span className="block text-[8px] font-mono text-zinc-300 uppercase mt-1.5 tracking-widest font-black">ELEVATOR CORES</span>
          </div>

          <svg viewBox="0 0 650 300" className="w-full h-full select-none" xmlns="http://www.w3.org/2000/svg">
            {/* Direct walkway routes from elevator to cars */}
            <rect x="100" y="90" width="450" height="120" rx="0" fill="none" stroke="#27272a" strokeWidth="1" strokeDasharray="3,3" />
            
            {/* Draw Path Guide when vehicle Finder is activated */}
            {foundCarSpace && foundCarSpace.level === level && (
              <>
                {/* Pathway tracker line */}
                <path
                  d={`M 325 150 L 325 ${foundCarSpace.y} L ${foundCarSpace.x} ${foundCarSpace.y}`}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="3"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  className="opacity-20 animate-pulse"
                />
                <path
                  d={`M 325 150 L 325 ${foundCarSpace.y} L ${foundCarSpace.x} ${foundCarSpace.y}`}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  strokeDasharray="4,3"
                />

                {/* Target Flash point */}
                <circle cx={foundCarSpace.x} cy={foundCarSpace.y} r="14" fill="rgba(255, 255, 255, 0.15)" className="animate-ping" />
              </>
            )}

            {/* Parking positions nodes */}
            {displayedSpaces.map((space) => {
              const isFound = foundCarSpace?.id === space.id;
              
              return (
                <g
                  key={space.id}
                  onClick={() => handleSpaceClick(space)}
                  className="cursor-pointer group transition-all duration-200"
                >
                  {/* Car Space Rect shape */}
                  <rect
                    x={space.x - 22}
                    y={space.y - 12}
                    width="44"
                    height="24"
                    rx="0"
                    fill={
                      isFound
                        ? 'rgba(255, 255, 255, 0.15)'
                        : space.status === 'Occupied'
                        ? 'rgba(39, 39, 42, 0.3)'
                        : space.status === 'Reserved'
                        ? 'rgba(255, 255, 255, 0.1)'
                        : 'rgba(9, 9, 11, 0.6)'
                    }
                    stroke={
                      isFound
                        ? '#ffffff'
                        : space.status === 'Occupied'
                        ? '#27272a'
                        : space.status === 'Reserved'
                        ? '#52525b'
                        : '#18181b'
                    }
                    strokeWidth={isFound ? '2' : '1'}
                    className="transition-all duration-300 group-hover:stroke-white group-hover:fill-zinc-900"
                  />

                  {/* Icon label of status */}
                  {space.status === 'Occupied' ? (
                    <circle cx={space.x} cy={space.y} r="2.5" fill="#52525b" />
                  ) : space.status === 'Reserved' ? (
                    <circle cx={space.x} cy={space.y} r="2.5" fill="#ffffff" className="animate-pulse" />
                  ) : (
                    <circle cx={space.x} cy={space.y} r="1.5" fill="#27272a" />
                  )}

                  {/* Slot text label */}
                  <text
                    x={space.x}
                    y={space.y + 3.5}
                    textAnchor="middle"
                    fill={isFound ? '#ffffff' : space.status === 'Occupied' ? '#52525b' : '#a1a1aa'}
                    fontSize="7"
                    fontFamily="var(--font-mono)"
                    className="pointer-events-none font-bold"
                  >
                    {space.id}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend helper bar */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] font-mono border-t border-zinc-900 pt-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-none bg-zinc-950 border border-zinc-800" />
            <span className="text-zinc-500 uppercase font-semibold">AVAILABLE SLOT</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-none bg-zinc-900 border border-zinc-750" />
            <span className="text-zinc-500 uppercase font-semibold">OCCUPIED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-none bg-white border border-white" />
            <span className="text-zinc-300 uppercase font-bold tracking-wider">MY RESERVED SPOT</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-none bg-zinc-850 border border-white" />
            <span className="text-white uppercase font-black">FINDER MATCH</span>
          </div>
        </div>
      </div>

      {/* Stats and Find My Car Helper (Col Span 1) */}
      <div className="space-y-4">
        {/* Occupancy stats Card */}
        <div className="p-4 rounded-none bg-zinc-950 border border-zinc-800 space-y-4">
          <h4 className="text-xs font-sans font-black tracking-widest text-white uppercase italic">LEVEL {level} METRICS</h4>
          
          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between items-center text-xs font-mono mb-1">
                <span className="text-zinc-500 uppercase tracking-wider">CAPACITY DENSITY</span>
                <span className="text-white font-black">{occupancyPercentage}%</span>
              </div>
              <div className="w-full h-2 bg-zinc-900 border border-zinc-900 rounded-none overflow-hidden">
                <div
                  className="h-full bg-white rounded-none transition-all duration-500"
                  style={{ width: `${occupancyPercentage}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-none bg-black border border-zinc-900 text-center uppercase">
                <span className="block text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Available</span>
                <span className="text-sm font-black italic text-zinc-100">{totalAvailable} slots</span>
              </div>
              <div className="p-2.5 rounded-none bg-black border border-zinc-900 text-center uppercase">
                <span className="block text-[9px] text-zinc-500 font-bold uppercase tracking-wider">In Use</span>
                <span className="text-sm font-black italic text-zinc-400">{totalOccupied} spots</span>
              </div>
            </div>
          </div>
        </div>

        {/* Find My Car Assistant Card */}
        <div className="p-4 rounded-none bg-zinc-950 border border-zinc-800 space-y-3.5">
          <div className="flex items-center gap-1.5 text-zinc-400">
            <Search className="w-4 h-4" />
            <h4 className="text-xs font-sans font-black tracking-widest text-white uppercase italic">CAR FINDER HUD</h4>
          </div>

          <p className="text-xs text-zinc-500 uppercase tracking-wider leading-relaxed font-mono text-[10px]">
            Enter your parking spot ID to highlight details.
          </p>

          <form onSubmit={handleFindCar} className="space-y-3">
            <div>
              <label className="block text-[9px] font-mono text-zinc-500 mb-1">REGISTERED SLOT ID</label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={searchCarId}
                  onChange={(e) => setSearchCarId(e.target.value)}
                  placeholder="e.g. S1-05, S2-03"
                  className="w-full pl-3 pr-8 py-2 rounded-none bg-black border border-zinc-900 text-xs text-white focus:outline-none focus:border-zinc-500 uppercase font-mono"
                />
                <MapPin className="absolute right-2.5 w-3.5 h-3.5 text-zinc-300" />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 py-2 text-xs font-sans font-black uppercase bg-white hover:bg-cyan-400 text-black rounded-none transition-all cursor-pointer"
              >
                LOCATE PATH
              </button>
              {foundCarSpace && (
                <button
                  type="button"
                  onClick={() => {
                    setFoundCarSpace(null);
                    setSearchCarId('');
                  }}
                  className="px-2.5 py-2 text-xs text-zinc-500 border border-zinc-900 rounded-none font-sans uppercase font-bold hover:text-white hover:border-zinc-500 transition-all cursor-pointer"
                >
                  RESET
                </button>
              )}
            </div>
          </form>

          {/* Detailed search indicator */}
          {foundCarSpace && (
            <div className="p-3 bg-zinc-900/40 border border-zinc-850 rounded-none space-y-1">
              <div className="flex justify-between items-center text-xs font-mono text-zinc-300">
                <span>Slot: <strong>{foundCarSpace.id}</strong></span>
                <span>Level: <strong>{foundCarSpace.level}</strong></span>
              </div>
              <p className="text-[10px] text-zinc-500 leading-normal pt-1.5 border-t border-zinc-900 uppercase">
                Path drawn from central elevators. Slot segment is {foundCarSpace.row}, column {foundCarSpace.number}. Enjoy your navigation!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
