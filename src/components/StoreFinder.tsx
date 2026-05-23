import React, { useState } from 'react';
import { Store, Category } from '../types';
import { STORES_DATABASE } from '../mockData';
import { Search, Tag, MapPin, Compass, Percent, Copy, Check, Ticket, Award } from 'lucide-react';

interface StoreFinderProps {
  onHighlightStore: (store: Store) => void;
  onClaimDeal: (promoCode: string, storeName: string, title: string) => void;
  activeDeal: { code: string; store: string; title: string } | null;
  setActiveDeal: (deal: { code: string; store: string; title: string } | null) => void;
}

export default function StoreFinder({
  onHighlightStore,
  onClaimDeal,
  activeDeal,
  setActiveDeal
}: StoreFinderProps) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [copied, setCopied] = useState<boolean>(false);

  // Filter lists
  const filteredStores = STORES_DATABASE.filter((store) => {
    const matchesSearch =
      store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      store.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory =
      selectedCategory === 'All' || store.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const categoryPills: (Category | 'All')[] = ['All', 'Fashion', 'Tech', 'Food', 'Entertainment'];

  const triggerCopy = () => {
    if (!activeDeal) return;
    navigator.clipboard.writeText(activeDeal.code);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="w-full space-y-6" id="store_finder_root">
      {/* Visual Deals Banner modal-like card if active */}
      {activeDeal && (
        <div className="p-5 rounded-none bg-black border border-zinc-800 text-zinc-300 relative overflow-hidden flex flex-wrap md:flex-nowrap items-center justify-between gap-6">
          <div className="space-y-1.5 z-10">
            <span className="text-[10px] font-mono tracking-widest font-black bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-none uppercase text-zinc-100">
              {activeDeal.store} VOUCHER ACTIVE
            </span>
            <h3 className="text-lg font-sans font-black uppercase italic text-white">{activeDeal.title}</h3>
            <p className="text-xs text-zinc-400">Scan at mall cash register or enter voucher code to validate benefit.</p>
          </div>

          <div className="flex items-center gap-3 bg-zinc-950 border border-zinc-800 rounded-none p-3.5 z-10 min-w-[200px] justify-between">
            <div className="font-mono text-center">
              <span className="block text-[8px] text-zinc-500 uppercase tracking-wider">REDEEM CODE</span>
              <span className="text-sm font-bold text-white tracking-widest">{activeDeal.code}</span>
            </div>
            <button
              onClick={triggerCopy}
              className="p-2 rounded-none bg-white hover:bg-cyan-400 text-black cursor-pointer transition-all"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          <button
            onClick={() => setActiveDeal(null)}
            className="absolute top-2.5 right-2.5 text-xs text-zinc-500 hover:text-white uppercase font-bold tracking-widest font-mono"
          >
            ✕ Close
          </button>
        </div>
      )}

      {/* Directory Filter Panel */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-none bg-zinc-950/40 border border-zinc-800 uppercase">
        <div className="flex items-center gap-2 flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-cyan-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search shops, dining cuisines or keywords..."
            className="w-full bg-transparent border-none text-xs text-white focus:outline-none placeholder-zinc-500 uppercase tracking-wide font-mono"
          />
        </div>

        {/* Categories toggler list */}
        <div className="flex flex-wrap gap-1.5">
          {categoryPills.map((p) => (
            <button
              key={p}
              onClick={() => setSelectedCategory(p)}
              className={`px-3 py-1.5 rounded-none text-[10px] font-mono tracking-widest uppercase transition-all duration-150 ${
                selectedCategory === p
                  ? 'bg-white text-black font-black'
                  : 'text-zinc-400 hover:text-white bg-black border border-zinc-800'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Stores Display list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredStores.map((store) => (
          <div
            key={store.id}
            className="p-5 rounded-none bg-zinc-950/40 border border-zinc-800 hover:border-zinc-700 hover:bg-black transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className={`px-2 py-0.5 rounded-none text-[9px] font-mono leading-none mr-2 font-bold uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-100`}>
                    {store.category}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">{store.locationCode}</span>
                </div>
                <span className={`text-[10px] font-mono ${
                  store.busyLevel === 'High' ? 'text-rose-400' : store.busyLevel === 'Medium' ? 'text-amber-400' : 'text-emerald-400'
                }`}>
                  ● {store.busyLevel} ({store.crowdPercentage}%)
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-sans font-black uppercase italic text-white tracking-wide">{store.name}</h3>
                <p className="text-xs text-zinc-400 leading-normal">{store.description}</p>
              </div>

              {/* Tags panel */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {store.tags.map((tag) => (
                  <span key={tag} className="text-[9px] font-mono px-2 py-0.5 rounded-none bg-black border border-zinc-900 text-zinc-500 uppercase">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA controls */}
            <div className="border-t border-zinc-800 pt-4 mt-4 flex items-center justify-between gap-2.5">
              <button
                onClick={() => onHighlightStore(store)}
                className="text-xs font-mono uppercase tracking-wide text-cyan-400 hover:text-cyan-300 transition-all flex items-center gap-1 cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" /> Locate Shop
              </button>

              {store.deal ? (
                <button
                  onClick={() => onClaimDeal(store.deal!.code, store.name, store.deal!.title)}
                  className="px-3 py-2 bg-white hover:bg-cyan-400 text-black text-[10px] font-sans font-black uppercase tracking-wider rounded-none flex items-center gap-1 transition-all cursor-pointer shadow-sm"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  Claim {store.deal.discountPercent}% Off!
                </button>
              ) : (
                <span className="text-[9px] font-mono text-zinc-600 uppercase">Regular Entry</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredStores.length === 0 && (
        <div className="text-center p-12 bg-zinc-950/40 border border-zinc-800 rounded-none">
          <p className="text-sm font-mono text-zinc-500 uppercase tracking-widest">No matching shops found in the directory</p>
        </div>
      )}
    </div>
  );
}
