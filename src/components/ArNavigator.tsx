import React, { useState, useEffect, useRef } from 'react';
import { Camera, EyeOff, Navigation, HelpCircle, RefreshCw, Layers, ShieldCheck } from 'lucide-react';

interface ArNavigatorProps {
  onNotify: (message: string) => void;
}

export default function ArNavigator({ onNotify }: ArNavigatorProps) {
  const [streamActive, setStreamActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<boolean>(false);
  const [scanRotation, setScanRotation] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Floating synthetic AR labels overlay coordinates
  const arTargets = [
    { name: 'AURA LUXURY BOUTIQUE', distance: '12m', angle: '25° ↗', floor: 'L1', color: 'border-amber-500 text-amber-300', y: '35%', x: '22%' },
    { name: 'QUANTUM LABS APPARATUS', distance: '19m', angle: '85° ↗', floor: 'L1', color: 'border-cyan-500 text-cyan-300', y: '18%', x: '75%' },
    { name: 'SMART ELEVATORS BLOCK', distance: '5m', angle: '12° ↙', floor: 'GF-L2', color: 'border-blue-500 text-blue-300', y: '65%', x: '45%' },
    { name: 'NOVASUSHI GLIDE COURT', distance: '42m', angle: '110° ↙', floor: 'GF', color: 'border-rose-500 text-rose-300', y: '45%', x: '85%' },
  ];

  // Try to initiate live video stream on mounting
  useEffect(() => {
    let currentStream: MediaStream | null = null;
    
    async function bootCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 1280, height: 720, facingMode: 'environment' },
          audio: false
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
          setStreamActive(true);
          setCameraError(false);
          onNotify("📷 AR Spatial Navigation Visor: Live feed synchronized.");
          currentStream = stream;
        }
      } catch (err) {
        console.warn("Camera streaming not permitted in sandbox or unavailable:", err);
        setCameraError(true);
        setStreamActive(false);
      }
    }

    bootCamera();

    // Cleanup camera stream
    return () => {
      if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Update holographic visual sweeps
  useEffect(() => {
    const handle = setInterval(() => {
      setScanRotation(prev => (prev + 1) % 360);
    }, 45);
    return () => clearInterval(handle);
  }, []);

  return (
    <div className="w-full space-y-4" id="ar_navigator_root">
      <div className="p-4 rounded-none bg-zinc-950/40 border border-zinc-800 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-sans font-black text-white uppercase tracking-wider flex items-center gap-1.5 italic">
            <Camera className="w-4 h-4 text-cyan-400" />
            Augmented Reality Spatial HUD
          </h3>
          <p className="text-xs text-zinc-400">Indoor navigation overlays using visual spatial depth mapping</p>
        </div>

        {/* Live status chip */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-black border border-zinc-800 text-[10px] font-mono text-zinc-100 uppercase font-bold tracking-widest rounded-none">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>Visor: {streamActive ? 'FEED_LIVE' : 'SYNTHETIC_SIM'}</span>
        </div>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-[500px] bg-black rounded-none border border-zinc-800 overflow-hidden shadow-2xl">
        {/* Actual or fallback backdrop */}
        {streamActive && !cameraError ? (
          <video
            ref={videoRef}
            muted
            playsInline
            className="w-full h-full object-cover scale-x-[-1]"
          />
        ) : (
          /* High-tech synthetic backdrop grid */
          <div className="w-full h-full bg-black flex items-center justify-center relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px]" />
            
            <div className="text-center z-10 space-y-2 pointer-events-none px-6">
              <EyeOff className="w-10 h-10 mx-auto text-zinc-600 animate-bounce" />
              <p className="text-xs text-zinc-500 font-mono tracking-widest uppercase">
                Camera restricted. Activating synthetic digital twin vector modeling...
              </p>
            </div>
          </div>
        )}

        {/* HUD OVERLAY INTERFACE */}

        {/* Crosshair Target Reticle */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-24 h-24 rounded-full border border-zinc-850 flex items-center justify-center animate-spin" style={{ animationDuration: '12s' }}>
            <div className="w-20 h-20 rounded-full border-t border-b border-zinc-700/50" />
          </div>
          <div className="absolute w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <div className="absolute w-1 h-1 rounded-full bg-white" />

          {/* Compass layout rings */}
          <div className="absolute font-mono text-[9px] text-zinc-500/70 translate-y-16">
            <span>HDG: {(scanRotation + 120) % 360}° N</span>
          </div>
        </div>

        {/* Holographic scanning wire mesh indicator */}
        <div
          className="absolute inset-y-0 w-[2px] bg-zinc-600/30 blur-sm pointer-events-none"
          style={{
            left: `${(scanRotation / 360) * 100}%`,
            transition: 'left 0.05s linear'
          }}
        />

        {/* Floating AR depth target labels */}
        {arTargets.map((target, idx) => (
          <div
            key={idx}
            className="absolute p-2.5 rounded-none border bg-zinc-950 border-zinc-800 backdrop-blur shadow-2xl flex flex-col gap-1 transition-all group scale-95"
            style={{
              top: target.y,
              left: target.x
            }}
          >
            <div className="flex items-center gap-1.5">
              <Navigation className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="text-[10px] font-sans font-black tracking-widest uppercase italic text-white mr-1.5">
                {target.name}
              </span>
            </div>
            
            <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 border-t border-zinc-800 pt-1 mt-1">
              <span>Dist: <strong className="text-white">{target.distance}</strong></span>
              <span>Floor: <strong className="text-white">{target.floor}</strong></span>
              <span className="text-zinc-500">{target.angle}</span>
            </div>
          </div>
        ))}

        {/* System telemetry bar */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between p-3 rounded-none bg-black/90 border border-zinc-800 pointer-events-none text-[9px] font-mono select-none uppercase">
          <div className="flex gap-4 text-zinc-300">
            <span>SENSORS: GRID_ACTIVE</span>
            <span>ACCEL: STABLE</span>
            <span>FPS: 60.00</span>
          </div>
          <div className="flex gap-2 text-zinc-500">
            <span>AZIMUTH: {scanRotation}°</span>
            <span>SYS_READY // V_00.82b</span>
          </div>
        </div>

        {/* Visor control helpers */}
        <div className="absolute top-4 left-4 p-2.5 rounded-none bg-black/95 border border-zinc-800 space-y-1 max-w-[150px] pointer-events-none uppercase">
          <div className="text-[9px] font-mono text-zinc-400 font-bold">SPATIAL PATHWAY:</div>
          <p className="text-[8px] text-zinc-650 leading-snug font-mono">
            Align the target reticle center dot to trace coordinates.
          </p>
        </div>
      </div>
    </div>
  );
}
