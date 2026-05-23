import React, { useState, useEffect } from 'react';
import { Store } from '../types';
import { STORES_DATABASE } from '../mockData';
import { Compass, Navigation, Info, Zap, MapPin, Eye, AlertCircle } from 'lucide-react';

interface MallMapProps {
  selectedFloor: number;
  setSelectedFloor: (floor: number) => void;
  selectedStore: Store | null;
  setSelectedStore: (store: Store | null) => void;
  activeTab: string;
}

export default function MallMap({
  selectedFloor,
  setSelectedFloor,
  selectedStore,
  setSelectedStore,
  activeTab
}: MallMapProps) {
  // Navigation Path terminals
  const [navStart, setNavStart] = useState<string>('entrance'); // entrance, elevator, or store.id
  const [navEnd, setNavEnd] = useState<string>('food-court'); // food-court, elevator, or store.id
  const [isNavigating, setIsNavigating] = useState<boolean>(false);

  // Filter stores on this floor
  const floorStores = STORES_DATABASE.filter(s => s.floor === selectedFloor);

  // Common landmarks coordinates on map
  const landmarks: { [key: string]: { name: string; x: number; y: number } } = {
    entrance: { name: 'West Gate Entrance', x: 80, y: 180 },
    elevator: { name: 'Smart Elevator Core', x: 330, y: 180 },
    restrooms: { name: 'Aero-Restrooms', x: 180, y: 300 },
    escalator: { name: 'Magnetic Escalators', x: 480, y: 180 },
  };

  // Helper to resolve coordinates for nav points
  const getCoordinates = (id: string, floor: number) => {
    if (landmarks[id]) {
      return { x: landmarks[id].x, y: landmarks[id].y };
    }
    const store = STORES_DATABASE.find(s => s.id === id);
    if (store && store.floor === floor) {
      return { x: store.gridX, y: store.gridY };
    }
    // Return escalators or center if on different floor
    return { x: 330, y: 180 };
  };

  const startCoords = getCoordinates(navStart, selectedFloor);
  const endCoords = getCoordinates(navEnd, selectedFloor);

  // Generate elegant corridor layout path
  const generatePath = () => {
    const s = startCoords;
    const e = endCoords;
    // Circuit/orthonormal paths for futuristic blueprint beauty
    return `M ${s.x} ${s.y} L ${s.x} 180 L ${e.x} 180 L ${e.x} ${e.y}`;
  };

  // Check if start or end points belong to other floors to warn user
  const startStoreObj = STORES_DATABASE.find(s => s.id === navStart);
  const endStoreObj = STORES_DATABASE.find(s => s.id === navEnd);

  const startFloor = startStoreObj ? startStoreObj.floor : selectedFloor;
  const endFloor = endStoreObj ? endStoreObj.floor : selectedFloor;

  return (
    <div className="w-full space-y-6" id="mall_map_root">
      {/* Topology Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-none bg-zinc-950/40 border border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-none bg-white text-black font-extrabold shadow-sm">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-sans font-black uppercase italic text-white tracking-wider">Spatial Floor Blueprint</h2>
            <p className="text-xs text-zinc-400">Select any layout area to view crowded nodes & metrics</p>
          </div>
        </div>

        {/* Floor Level Toggles */}
        <div className="flex gap-1.5 p-1 bg-black border border-zinc-800 rounded-none">
          <button
            onClick={() => setSelectedFloor(0)}
            className={`px-3 py-1.5 rounded-none text-xs font-mono transition-all duration-150 ${
              selectedFloor === 0
                ? 'bg-white text-black font-black'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            GF: DINE COURT
          </button>
          <button
            onClick={() => setSelectedFloor(1)}
            className={`px-3 py-1.5 rounded-none text-xs font-mono transition-all duration-150 ${
              selectedFloor === 1
                ? 'bg-white text-black font-black'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            L1: COUTURE & TECH
          </button>
          <button
            onClick={() => setSelectedFloor(2)}
            className={`px-3 py-1.5 rounded-none text-xs font-mono transition-all duration-150 ${
              selectedFloor === 2
                ? 'bg-white text-black font-black'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            L2: ENTM & STREETS
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map Vector Viewer */}
        <div className="lg:col-span-3 flex flex-col items-center p-6 rounded-none bg-zinc-950/40 border border-zinc-800 relative min-h-[420px] justify-center overflow-hidden">
          {/* Map Grid Backdrop lines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

          {/* Glowing Map Coordinate Indicators */}
          <div className="absolute top-4 left-4 flex items-center gap-2 font-mono text-[10px] text-cyan-400/75">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span>MALL GRID LATENCY: 2ms</span>
            <span className="text-gray-600">|</span>
            <span>SYSTEM_GPS: COLD_READY</span>
          </div>

          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="text-[10px] font-mono text-gray-500 uppercase">Interactive Node</span>
          </div>

          {/* SVG Canvas Map */}
          <div className="w-full max-w-[700px] aspect-[700/360] bg-gray-950/60 rounded-xl relative border border-cyan-500/10 shadow-[inner_0_0_20px_rgba(6,182,212,0.15)] mt-4">
            <svg
              viewBox="0 0 700 360"
              className="w-full h-full select-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer boundary corridors */}
              <rect x="50" y="50" width="600" height="260" rx="20" fill="none" stroke="rgba(6, 182, 212, 0.12)" strokeWidth="3" />
              {/* Central Main Promenade */}
              <line x1="80" y1="180" x2="620" y2="180" stroke="rgba(6, 182, 212, 0.25)" strokeWidth="12" strokeLinecap="round" />
              <line x1="80" y1="180" x2="620" y2="180" stroke="rgba(3, 7, 18, 0.9)" strokeWidth="4" strokeLinecap="round" />

              {/* Transit core landmarks */}
              {Object.entries(landmarks).map(([key, land]) => (
                <g key={key} className="cursor-pointer hover:opacity-80 transition-all">
                  <circle cx={land.x} cy={land.y} r="8" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="2" />
                  <circle cx={land.x} cy={land.y} r="3" fill="#38bdf8" />
                  <text
                    x={land.x}
                    y={land.y - 14}
                    textAnchor="middle"
                    fill="rgba(148, 163, 184, 0.85)"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                    className="pointer-events-none"
                  >
                    {land.name}
                  </text>
                </g>
              ))}

              {/* Stores on current floor */}
              {floorStores.map((store) => {
                const isCurrent = selectedStore?.id === store.id;
                // Compute width/height centered around gridX/gridY
                const w = 90;
                const h = 55;
                const x = store.gridX - w / 2;
                const y = store.gridY - h / 2;

                return (
                  <g
                    key={store.id}
                    onClick={() => setSelectedStore(store)}
                    className="cursor-pointer group transition-all duration-300"
                  >
                    {/* Crowd density warning glow */}
                    {store.busyLevel === 'High' && (
                      <rect
                        x={x - 4}
                        y={y - 4}
                        width={w + 8}
                        height={h + 8}
                        rx="10"
                        fill="none"
                        stroke="#f43f5e"
                        strokeWidth="1.5"
                        strokeOpacity="0.4"
                        className="animate-pulse"
                      />
                    )}

                    {/* Store Card Outer Box */}
                    <rect
                      x={x}
                      y={y}
                      width={w}
                      height={h}
                      rx="8"
                      fill={isCurrent ? 'rgba(6, 182, 212, 0.22)' : 'rgba(17, 24, 39, 0.85)'}
                      stroke={isCurrent ? '#22d3ee' : 'rgba(255,255,255,0.06)'}
                      strokeWidth={isCurrent ? '2' : '1'}
                      className="transition-all duration-300 group-hover:stroke-cyan-400 group-hover:fill-cyan-950/20"
                    />

                    {/* Small category tag chip inside SVG */}
                    <rect
                      x={x + 4}
                      y={y + 4}
                      width="10"
                      height="10"
                      rx="2"
                      className={`fill-current ${
                        store.category === 'Fashion' ? 'text-amber-400' :
                        store.category === 'Tech' ? 'text-cyan-400' :
                        store.category === 'Food' ? 'text-rose-400' : 'text-purple-400'
                      }`}
                    />

                    {/* Location Name text inside box */}
                    <text
                      x={store.gridX}
                      y={store.gridY - 2}
                      textAnchor="middle"
                      fill={isCurrent ? '#ffffff' : '#f3f4f6'}
                      fontSize="10"
                      fontWeight="600"
                      className="pointer-events-none font-display"
                    >
                      {store.name}
                    </text>

                    {/* Room code label */}
                    <text
                      x={store.gridX}
                      y={store.gridY + 12}
                      textAnchor="middle"
                      fill="rgba(156, 163, 175, 0.75)"
                      fontSize="8"
                      fontFamily="var(--font-mono)"
                      className="pointer-events-none"
                    >
                      {store.locationCode}
                    </text>

                    {/* Crowded percentage bars */}
                    <rect
                      x={x + 8}
                      y={y + h - 10}
                      width={w - 16}
                      height="3"
                      rx="1"
                      fill="#374151"
                      className="pointer-events-none"
                    />
                    <rect
                      x={x + 8}
                      y={y + h - 10}
                      width={(w - 16) * (store.crowdPercentage / 100)}
                      height="3"
                      rx="1"
                      fill={store.crowdPercentage > 75 ? '#ef4444' : store.crowdPercentage > 45 ? '#f59e0b' : '#10b981'}
                      className="pointer-events-none"
                    />
                  </g>
                );
              })}

              {/* Navigation overlay line path! */}
              {isNavigating && (
                <>
                  {/* Outer animated cyber glow line */}
                  <path
                    d={generatePath()}
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-40 animate-pulse"
                  />
                  {/* Core dash scroll trail */}
                  <path
                    d={generatePath()}
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="8,6"
                    className="animate-dash-scroll"
                    id="route_trail_line"
                    style={{ strokeDashoffset: 100 }}
                  />

                  {/* Pulsating target end pin marker */}
                  <circle cx={endCoords.x} cy={endCoords.y} r="14" fill="rgba(34, 211, 238, 0.1)" className="animate-ping" />
                  <circle cx={endCoords.x} cy={endCoords.y} r="6" fill="#06b6d4" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx={startCoords.x} cy={startCoords.y} r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
                </>
              )}
            </svg>
          </div>

          {/* Inter-floor helper warnings */}
          {(startFloor !== selectedFloor || endFloor !== selectedFloor) && isNavigating && (
            <div className="absolute bottom-4 left-4 right-4 p-2.5 rounded-lg bg-amber-955/40 border border-amber-500/20 text-amber-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 animate-bounce" />
              <span>
                Multi-Floor Path Active! The route moves from{' '}
                <strong className="underline">Floor {startFloor === 0 ? 'GF' : startFloor}</strong> to{' '}
                <strong className="underline">Floor {endFloor === 0 ? 'GF' : endFloor}</strong>. Use the elevators or escalators to transition levels.
              </span>
            </div>
          )}
        </div>

        {/* Pathfinder Controls Sidebar */}
        <div className="space-y-4">
          <div className="p-4 rounded-none bg-zinc-950/40 border border-zinc-800 space-y-4">
            <div className="flex items-center gap-2 text-white">
              <Navigation className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-sans font-black uppercase tracking-wider text-white italic">Indoor Pathfinder</h3>
            </div>
            
            <p className="text-xs text-zinc-400">
              Pick your location & find the shortest indoor route with holographic corridors.
            </p>

            <div className="space-y-3">
              {/* Start Terminal Selection */}
              <div>
                <label className="block text-[10px] font-mono text-zinc-500 mb-1">CURRENT POSITION / DEPARTURE</label>
                <select
                  value={navStart}
                  onChange={(e) => {
                    setNavStart(e.target.value);
                    setIsNavigating(true);
                  }}
                  className="w-full px-3 py-2 text-xs rounded-none bg-black border border-zinc-800 text-white font-mono focus:outline-none focus:border-cyan-400"
                >
                  <option value="entrance">West Entrance Gate</option>
                  <option value="elevator">Elevator Core A</option>
                  <option value="restrooms">Aero restrooms</option>
                  <optgroup label="Ground Floor Retailers">
                    {STORES_DATABASE.filter(s => s.floor === 0).map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.locationCode})</option>
                    ))}
                  </optgroup>
                  <optgroup label="Level 1 Retailers">
                    {STORES_DATABASE.filter(s => s.floor === 1).map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.locationCode})</option>
                    ))}
                  </optgroup>
                  <optgroup label="Level 2 Retailers">
                    {STORES_DATABASE.filter(s => s.floor === 2).map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.locationCode})</option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Target Terminal Selection */}
              <div>
                <label className="block text-[10px] font-mono text-zinc-500 mb-1">NAV TARGET DESTINATION</label>
                <select
                  value={navEnd}
                  onChange={(e) => {
                    setNavEnd(e.target.value);
                    setIsNavigating(true);
                  }}
                  className="w-full px-3 py-2 text-xs rounded-none bg-black border border-zinc-800 text-white font-mono focus:outline-none focus:border-cyan-400"
                >
                  <option value="elevator">Smart Elevator B</option>
                  <option value="escalator">Magnetic Escalators</option>
                  <optgroup label="Ground Level Restaurants">
                    {STORES_DATABASE.filter(s => s.floor === 0).map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.locationCode})</option>
                    ))}
                  </optgroup>
                  <optgroup label="Floor 1 Shops">
                    {STORES_DATABASE.filter(s => s.floor === 1).map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.locationCode})</option>
                    ))}
                  </optgroup>
                  <optgroup label="Floor 2 Entertainment">
                    {STORES_DATABASE.filter(s => s.floor === 2).map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.locationCode})</option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setIsNavigating(true)}
                  className="flex-1 py-3 text-xs font-sans font-black bg-white hover:bg-cyan-400 text-black rounded-none uppercase transition-all flex items-center justify-center gap-1.5"
                >
                  <Zap className="w-3.5 h-3.5" />
                  ACTIVATE HUD
                </button>
                <button
                  onClick={() => {
                    setIsNavigating(false);
                  }}
                  className="px-3 py-3 text-xs font-mono rounded-none border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
                >
                  CLEAR
                </button>
              </div>
            </div>
          </div>

          {/* Quick HUD Details Panel */}
          {selectedStore && (
            <div className="p-4 rounded-none bg-zinc-950/40 border border-zinc-800 shadow-xl space-y-3 relative group">
              <div className="absolute -top-1.5 -right-1.5 px-2 py-0.5 rounded-none text-[8px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-400 uppercase font-bold">
                INFO HUD
              </div>
              <div className="flex items-center gap-2.5">
                <div className={`w-3 h-3 rounded-full ${selectedStore.color}`} />
                <h4 className="text-white font-sans text-sm font-black uppercase italic">{selectedStore.name}</h4>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">{selectedStore.description}</p>

              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono border-t border-zinc-800 pt-3">
                <div className="bg-black p-2 rounded-none border border-zinc-800">
                  <div className="text-xs text-cyan-400 font-bold">{selectedStore.locationCode}</div>
                  <div className="text-zinc-500 uppercase">SECTOR PLACE</div>
                </div>
                <div className="bg-black p-2 rounded-none border border-zinc-800">
                  <div className="text-xs text-white font-bold">Floor {selectedStore.floor === 0 ? 'GF' : selectedStore.floor}</div>
                  <div className="text-zinc-500 uppercase">LEVEL BLOCK</div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono pt-1 text-zinc-400">
                <span>CROWD CAPACITY</span>
                <span className={selectedStore.crowdPercentage > 75 ? 'text-rose-400 font-bold' : selectedStore.crowdPercentage > 45 ? 'text-amber-400' : 'text-emerald-400'}>
                  {selectedStore.busyLevel} ({selectedStore.crowdPercentage}%)
                </span>
              </div>

              <button
                onClick={() => {
                  setNavEnd(selectedStore.id);
                  setSelectedFloor(selectedStore.floor);
                  setIsNavigating(true);
                }}
                className="w-full py-2.5 text-xs text-center border border-zinc-800 hover:border-zinc-500 text-zinc-300 font-mono rounded-none bg-black transition-all flex items-center justify-center gap-1.5"
              >
                <MapPin className="w-3 h-3" />
                ROUTE TO THIS STORE
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
