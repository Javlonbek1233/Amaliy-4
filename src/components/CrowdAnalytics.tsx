import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { HOURLY_CROWD_DATA } from '../mockData';
import { AreaChart as ChartIcon, Eye, Zap, RefreshCw, BarChart2, ShieldCheck } from 'lucide-react';

export default function CrowdAnalytics() {
  // Mock live sensor levels for major zones
  const sectorSensors = [
    { zone: 'GF: MAIN ENTRANCE VESTIBULE', level: 'HIGH', density: 85, color: 'bg-white' },
    { zone: 'L1: AURA LUXURY CORRIDOR', level: 'MEDIUM', density: 55, color: 'bg-zinc-400' },
    { zone: 'L1: QUANTUM TECH PROMENADE', level: 'MEDIUM', density: 45, color: 'bg-zinc-500' },
    { zone: 'L2: CINEMA STARDUST LOUNGE', level: 'HIGH', density: 80, color: 'bg-white' },
    { zone: 'L2: STREETWEAR CYBER AISLE', level: 'HIGH', density: 88, color: 'bg-white' },
    { zone: 'P1: CHARGING BAYS NODE A', level: 'HIGH', density: 92, color: 'bg-white' },
  ];

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6" id="crowd_analytics_root">
      {/* Chart Panel (Col Span 2) */}
      <div className="lg:col-span-2 p-5 rounded-none bg-zinc-950 border border-zinc-800 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-none bg-white text-black font-extrabold select-none">
              <ChartIcon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-sans font-black text-white uppercase tracking-widest italic">
                REAL-TIME FOOT TRAFFIC INDEX
              </h3>
              <p className="text-xs text-zinc-500 uppercase tracking-wider font-mono">Hourly visitor index & court loads</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 bg-black border border-zinc-800 text-[10px] font-mono text-zinc-300 uppercase tracking-widest font-bold rounded-none">
            <RefreshCw className="w-3 h-3 text-zinc-400 animate-spin" />
            <span>Telemetry: Live</span>
          </div>
        </div>

        {/* Recharts graph layout */}
        <div className="w-full h-[240px] bg-black p-2 rounded-none border border-zinc-800">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={HOURLY_CROWD_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorDensity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffffff" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorFood" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#71717a" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#71717a" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="hour" stroke="#71717a" fontSize={10} fontFamily="var(--font-mono)" />
              <YAxis stroke="#71717a" fontSize={10} fontFamily="var(--font-mono)" />
              <Tooltip
                contentStyle={{ background: '#09090b', border: '1px solid #27272a', borderRadius: '0px', color: '#fff', fontSize: '11px', fontFamily: 'var(--font-mono)' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="density" name="Mall Index" stroke="#ffffff" strokeWidth={2.5} fillOpacity={1} fill="url(#colorDensity)" />
              <Area type="monotone" dataKey="foodCourt" name="Food Court Load" stroke="#71717a" strokeWidth={1} fillOpacity={1} fill="url(#colorFood)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-xs font-mono pt-1 text-center">
          <div className="p-2 rounded-none bg-black border border-zinc-900 uppercase">
            <span className="block text-[8px] text-zinc-500">Hourly peak</span>
            <span className="block text-xs font-semibold text-white">19:00 - 20:00</span>
          </div>
          <div className="p-2 rounded-none bg-black border border-zinc-900 uppercase">
            <span className="block text-[8px] text-zinc-500">Peak Headcount</span>
            <span className="block text-xs font-black italic text-white">12,450 / hr</span>
          </div>
          <div className="p-2 rounded-none bg-black border border-zinc-900 uppercase">
            <span className="block text-[8px] text-zinc-500">Average Dwell</span>
            <span className="block text-xs font-black italic text-zinc-300">145 mins</span>
          </div>
        </div>
      </div>

      {/* Sensor Feeds (Col Span 1) */}
      <div className="p-5 rounded-none bg-zinc-950 border border-zinc-800 space-y-4">
        <h3 className="text-sm font-sans font-black text-white tracking-widest uppercase flex items-center gap-1.5 italic">
          <BarChart2 className="w-4 h-4 text-cyan-400" />
          NEURAL HEAT SENSORS
        </h3>

        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
          {sectorSensors.map((sensor, idx) => (
            <div key={idx} className="p-3 rounded-none bg-black border border-zinc-900 space-y-1.5">
              <div className="flex justify-between items-center text-[10px] uppercase font-mono">
                <span className="text-zinc-300 font-bold">{sensor.zone}</span>
                <span className={`font-mono font-bold text-[9px] ${sensor.level === 'HIGH' ? 'text-white' : 'text-zinc-400'}`}>
                  {sensor.level} ({sensor.density}%)
                </span>
              </div>
              <div className="w-full h-1 bg-zinc-900 rounded-none overflow-hidden">
                <div
                  className={`h-full rounded-none ${sensor.color}`}
                  style={{ width: `${sensor.density}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
