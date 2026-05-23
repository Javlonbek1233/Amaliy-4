import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, FashionRecommendation } from '../types';
import { Send, Sparkles, User, Cpu, RefreshCw, Layers, Check, ShoppingBag, Plus, Percent } from 'lucide-react';

interface AiAssistantProps {
  onHighlightStore: (storeId: string) => void;
  onClaimDeal: (promoCode: string, storeName: string, title: string) => void;
}

export default function AiAssistant({
  onHighlightStore,
  onClaimDeal
}: AiAssistantProps) {
  // Mode selection: "chat" or "fashion"
  const [mode, setMode] = useState<'chat' | 'fashion'>('chat');

  // Chat States
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Welcome to ShopCity Smart Concierge. Reflecting our premier luxury design standards, I am ready to identify luxury boutiques, describe busy levels, guide point-to-point pathfinding, or customize digital wardrobes. Would you like a fashion style recommendation or shop guidance today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: ["Recommend dinner spots", "Where is Aura Luxury?", "Claim premium coupons"]
    }
  ]);
  const [inputValue, setInputValue] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Fashion styling form states
  const [occasion, setOccasion] = useState<string>('Business Gala');
  const [colorTone, setColorTone] = useState<string>('Obsidian and Gold');
  const [budget, setBudget] = useState<number>(1200);
  const [preferredStyle, setPreferredStyle] = useState<string>('Minimalist cyberpunk tailored fit');
  
  // Fashion outcome states
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);
  const [synthesizingStage, setSynthesizingStage] = useState<string>('');
  const [outfitList, setOutfitList] = useState<FashionRecommendation[]>([]);

  // Scroll to bottom helper
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Handle general Chat message submit
  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      // Proxy call to backend
      const response = await fetch('/api/chat', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({
           message: text,
           history: messages.slice(-10) // Pass last 10 messages for thread depth
         })
      });

      const data = await response.json();
      
      setIsTyping(false);
      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'assistant',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestions: data.suggestions
        }
      ]);
    } catch (err) {
      console.error("Chat fetch problem:", err);
      setIsTyping(false);
      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'assistant',
          text: "I experienced brief visual frequency drift. Please explore our floor overlays or reload index nodes.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestions: ["Recommend dinner spots", "Claim premium coupons"]
        }
      ]);
    }
  };

  // Run the Fashion Stylist AI
  const handleSynthesizeOutfit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSynthesizing(true);
    setOutfitList([]);

    const stages = [
      "Securing luxury neural pathway connectivity...",
      "Mapping physical user measurements from AR matrix...",
      "Querying ShopCity luxury designer catalogs (Aura, Vanguard)...",
      "Weaving custom fibers based on Obsidian Gold specifications...",
      "Polishing style elements and aligning budget targets..."
    ];

    // Cyberpunk loading sequences animation
    for (let i = 0; i < stages.length; i++) {
      setSynthesizingStage(stages[i]);
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    try {
      const response = await fetch('/api/fashion-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          occasion,
          colors: colorTone,
          budget,
          preferredStyle
        })
      });

      const data = await response.json();
      setOutfitList(data.recommendations || []);
    } catch (err) {
      console.error("Fashion API issue:", err);
    } finally {
      setIsSynthesizing(false);
    }
  };

  return (
    <div className="w-full flex flex-col h-[520px] rounded-none bg-zinc-950 border border-zinc-800 overflow-hidden" id="ai_assistant_root">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-zinc-800 bg-black flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-none bg-white text-black font-extrabold select-none">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-sans font-black tracking-widest text-white uppercase flex items-center gap-1.5 italic">
              GEMINI NEO-ASSISTANT
              <span className="text-[9px] text-zinc-400 border border-zinc-800 px-1 rounded-none bg-black font-mono font-normal">Active</span>
            </h3>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold font-mono">ShopCity AI Concierge</p>
          </div>
        </div>

        {/* Mode Toggle Tabs */}
        <div className="flex gap-1 bg-black p-1 rounded-none border border-zinc-800 text-[11px] font-mono">
          <button
            onClick={() => setMode('chat')}
            className={`px-2.5 py-1 rounded-none transition-all uppercase font-sans font-black ${
              mode === 'chat' ? 'bg-white text-black font-black' : 'text-zinc-500 hover:text-white'
            }`}
          >
            CHAT
          </button>
          <button
            onClick={() => setMode('fashion')}
            className={`px-2.5 py-1 rounded-none transition-all uppercase font-sans font-black ${
              mode === 'fashion' ? 'bg-white text-black font-black' : 'text-zinc-500 hover:text-white'
            }`}
          >
            STYLING GEAR
          </button>
        </div>
      </div>

      {mode === 'chat' ? (
        /* CHAT INTERACTIVE SCREEN */
        <div className="flex-1 flex flex-col justify-between overflow-hidden bg-black/40">
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar Icon */}
                <div className={`w-8 h-8 rounded-none flex items-center justify-center flex-shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-zinc-900 border border-zinc-700 text-zinc-100'
                    : 'bg-zinc-950 border border-zinc-800 text-zinc-400'
                }`}>
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Cpu className="w-4 h-4" />}
                </div>

                {/* Message Bubble content */}
                <div className="space-y-2">
                  <div className={`p-3 rounded-none text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-white text-black border border-white font-medium'
                      : 'bg-zinc-900/60 border border-zinc-800 text-zinc-200'
                  }`}>
                    {/* Render message split by linebreaks */}
                    {msg.text.split('\n').map((line, idx) => (
                      <p key={idx} className={idx > 0 ? "mt-1.5" : ""}>{line}</p>
                    ))}
                  </div>

                  {/* Suggestion Chips */}
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.suggestions.map((suggestion, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => {
                            // Extract store name from suggestion to automatically route
                            if (suggestion.includes("Aura Luxury")) onHighlightStore("aura-luxury");
                            handleSendMessage(suggestion);
                          }}
                          className="px-2.5 py-1 text-[10px] font-mono rounded-none bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-500 transition-all cursor-pointer uppercase"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}

                  <span className="block text-[8px] font-mono text-zinc-500 px-1">{msg.timestamp}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 max-w-[80%]">
                <div className="w-8 h-8 rounded-none bg-zinc-950 border border-zinc-800 text-zinc-400 flex items-center justify-center">
                  <Cpu className="w-4 h-4 animate-spin" />
                </div>
                <div className="bg-zinc-900/60 border border-zinc-800 rounded-none p-3 flex items-center gap-1 h-8 justify-center">
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Chat TextInput footer */}
          <div className="p-3 border-t border-zinc-800 bg-black">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="flex gap-2 relative items-center"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask smart guide: Where is Aura? recommend burgers..."
                className="flex-1 pl-3 pr-10 py-2.5 rounded-none bg-black border border-zinc-800 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono uppercase tracking-wide"
              />
              <button
                type="submit"
                className="absolute right-1.5 p-2 rounded-none bg-white hover:bg-cyan-400 text-black transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* AI FASHION RECOMMENDATIONS TAB */
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/20">
          <div className="flex items-center gap-2 text-zinc-400">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <h4 className="text-xs font-sans font-black tracking-widest text-white uppercase italic">AR Generative Wardrobe</h4>
          </div>

          <form onSubmit={handleSynthesizeOutfit} className="p-3.5 rounded-none bg-zinc-950/40 border border-zinc-800 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[9px] font-mono text-zinc-500 mb-1">OCCASION STYLE</label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full p-2 bg-black border border-zinc-800 rounded-none text-xs text-white focus:border-cyan-400 focus:outline-none font-mono"
                >
                  <option value="Luxury Gala Night">Formal Luxury Gala</option>
                  <option value="Cyberpunk Rave Festival">Cyber Rave Party</option>
                  <option value="Minimalist Executive Lounge">Minimalist Executive</option>
                  <option value="Zero-G Athletic Training">High-Performance Athletics</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] font-mono text-zinc-500 mb-1">COLOR PALETTE</label>
                <input
                  type="text"
                  value={colorTone}
                  onChange={(e) => setColorTone(e.target.value)}
                  placeholder="e.g. Amber and dark obsidian"
                  className="w-full p-2 bg-black border border-zinc-800 rounded-none text-xs text-white focus:border-cyan-400 focus:outline-none font-mono uppercase"
                />
              </div>
            </div>

            <div>
              <label className="block text-[9px] font-mono text-zinc-500 mb-1">
                MAX SPENDING BUDGET CAP: <span className="font-bold text-white">${budget}</span>
              </label>
              <input
                type="range"
                min="100"
                max="3000"
                step="50"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-1 bg-zinc-800 accent-white rounded-none appearance-none"
              />
            </div>

            <div>
              <label className="block text-[9px] font-mono text-zinc-500 mb-1">TAILOR CUSTOM GOALS</label>
              <input
                type="text"
                value={preferredStyle}
                onChange={(e) => setPreferredStyle(e.target.value)}
                placeholder="Cyberpunk street jacket, mesh pants, comfy boots..."
                className="w-full p-2 bg-black border border-zinc-800 rounded-none text-xs text-white focus:border-cyan-400 focus:outline-none font-mono uppercase"
              />
            </div>

            <button
              type="submit"
              disabled={isSynthesizing}
              className="w-full py-2.5 bg-white hover:bg-cyan-400 text-black rounded-none font-sans font-black text-xs tracking-widest uppercase transition-all shadow-sm cursor-pointer disabled:opacity-50"
            >
              {isSynthesizing ? 'SYNTHESIZING DESIGN...' : 'CONSTRUCT DECORATED OUTFIT'}
            </button>
          </form>

          {/* Processing Visualizers */}
          {isSynthesizing && (
            <div className="p-6 rounded-none border border-zinc-800 bg-black text-center space-y-4">
              <RefreshCw className="w-8 h-8 mx-auto text-cyan-450 animate-spin" />
              <div className="space-y-1.5">
                <p className="text-xs text-zinc-300 font-mono tracking-widest uppercase">{synthesizingStage}</p>
                <div className="w-full h-1 bg-zinc-900 rounded-none overflow-hidden max-w-[200px] mx-auto">
                  <div className="h-full bg-white rounded-none animate-pulse w-3/4" />
                </div>
              </div>
            </div>
          )}

          {/* Outfit Recommendations Results */}
          {outfitList.length > 0 && (
            <div className="space-y-3">
              <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest pointer-events-none">
                AI DESIGN MATCHES SYNTHESIZED
              </div>

              {outfitList.map((item, index) => (
                <div
                  key={index}
                  className="p-3 rounded-none border border-zinc-800 bg-zinc-900/20 hover:border-zinc-700 transition-all relative group"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-none bg-zinc-900 border border-zinc-800 text-zinc-300 mr-2 uppercase tracking-wide">
                        {item.storeName}
                      </span>
                      <h5 className="text-[11px] font-sans font-black uppercase italic text-white inline-block">{item.itemName}</h5>
                    </div>
                    <span className="text-xs font-mono font-bold text-cyan-400 pr-1">{item.price}</span>
                  </div>

                  <p className="text-[10px] text-zinc-400 mt-2 leading-relaxed">{item.why}</p>

                  <div className="flex justify-between items-center pt-2.5 mt-2.5 border-t border-zinc-800">
                    <button
                      onClick={() => {
                        // Guess and highlight store based on recommended luxury partner
                        if (item.storeName.includes("Aura")) onHighlightStore("aura-luxury");
                        else if (item.storeName.includes("Vanguard")) onHighlightStore("vanguard-streetwear");
                        else if (item.storeName.includes("Zenith")) onHighlightStore("zenith-activewear");
                        else if (item.storeName.includes("Enigma")) onHighlightStore("enigma-footwear");
                      }}
                      className="text-[9px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-all uppercase"
                    >
                      <Layers className="w-3 h-3" /> Locate Boutique
                    </button>

                    <button
                      onClick={() => {
                        onClaimDeal(
                          'AIFASHION20',
                          item.storeName,
                          `Coordinated AI Discount on ${item.itemName}`
                        );
                      }}
                      className="px-2 py-1 text-[9px] font-sans bg-white hover:bg-cyan-400 text-black font-black uppercase rounded-none flex items-center gap-1 transition-all cursor-pointer"
                    >
                      <Percent className="w-3 h-3" /> Claim Deal
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
