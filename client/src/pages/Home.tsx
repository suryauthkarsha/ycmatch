import { useState, useEffect, useMemo, useCallback } from "react";
import { FOUNDERS_DATA, Founder } from "@/lib/founders";
import { FounderCard } from "@/components/FounderCard";
import { MatchOverlay } from "@/components/MatchOverlay";
import { ArrowLeft, ArrowRight, User, Zap } from "lucide-react";

export default function Home() {
  const [founders, setFounders] = useState<Founder[]>(FOUNDERS_DATA);
  const [matchedFounder, setMatchedFounder] = useState<Founder | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // --- Drag/Swipe Logic ---
  const handlePointerDown = (e: React.MouseEvent | React.TouchEvent) => {
    // Only allow left click or touch
    if ('button' in e && e.button !== 0) return;
    
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    setDragStart({ x: clientX, y: clientY });
  };

  const handlePointerMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    setDragOffset({ x: clientX - dragStart.x, y: clientY - dragStart.y });
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const threshold = 120;
    if (dragOffset.x > threshold) triggerSwipe('right');
    else if (dragOffset.x < -threshold) triggerSwipe('left');
    else setDragOffset({ x: 0, y: 0 });
  };

  const triggerSwipe = useCallback((direction: 'left' | 'right') => {
    if (founders.length === 0 || matchedFounder) return;
    
    const currentFounder = founders[founders.length - 1];
    const flyX = direction === 'right' ? window.innerWidth * 1.5 : -window.innerWidth * 1.5;
    const startY = dragOffset.y === 0 ? 0 : dragOffset.y;
    
    setDragOffset({ x: flyX, y: startY });
    
    setTimeout(() => {
      setFounders(prev => prev.slice(0, -1));
      setDragOffset({ x: 0, y: 0 });
      if (direction === 'right') {
        if (Math.random() > 0.3) setMatchedFounder(currentFounder);
      }
    }, 250);
  }, [founders, matchedFounder, dragOffset]);

  // --- Keyboard Listeners ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') triggerSwipe('right');
      else if (e.key === 'ArrowLeft') triggerSwipe('left');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerSwipe]);

  const rotate = useMemo(() => (dragOffset.x / 15), [dragOffset.x]);

  const cardStyle = {
    transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${rotate}deg)`,
    transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
    cursor: isDragging ? 'grabbing' : 'grab'
  };

  return (
    <div 
      className="h-[100dvh] w-full flex flex-col items-center bg-[#09090b] text-white overflow-hidden relative touch-none"
      onMouseMove={handlePointerMove}
      onMouseUp={handlePointerUp}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerUp}
      onMouseLeave={handlePointerUp}
    >
      {/* Header */}
      <div className="w-full flex justify-between items-center px-6 py-6 z-20">
        <div className="w-10 h-10 glass-effect rounded-full flex items-center justify-center text-zinc-400">
          <User size={20} />
        </div>
        
        {/* YC Logo & Text */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#F26522] flex items-center justify-center text-white text-2xl font-bold rounded-sm shadow-lg">Y</div>
          <span className="font-black text-2xl tracking-tight uppercase">Match</span>
        </div>
        
        <div className="w-10 h-10 glass-effect rounded-full flex items-center justify-center text-zinc-400">
          <Zap size={20} />
        </div>
      </div>

      {/* Main Match Area */}
      <div className="flex-1 w-full max-w-4xl mx-auto flex flex-col items-center justify-center pb-4 relative">
        
        {/* Rules / Instructions in Top Area */}
        <div className="mb-16 text-xs font-bold tracking-[0.2em] text-zinc-600 uppercase flex items-center gap-6 opacity-80 select-none">
          <span className="flex items-center gap-1.5"><ArrowLeft size={14}/> REJECT</span>
          <span className="text-zinc-700">|</span>
          <span className="flex items-center gap-1.5">MATCH <ArrowRight size={14}/></span>
        </div>

        {/* Deck Row with Flanking Arrows */}
        <div className="w-full flex items-center justify-center gap-4 md:gap-8 px-4">
          
          {/* Left Reject Button */}
          <button 
            onClick={() => triggerSwipe('left')}
            className="side-btn w-14 h-14 md:w-16 md:h-16 rounded-full glass-effect flex-shrink-0 flex items-center justify-center text-rose-500 shadow-2xl border border-white/5 hover:border-rose-500/50 hover-bounce-left z-30 cursor-pointer transition-all active:scale-95 hover:scale-110 hover:bg-white/10"
          >
            <ArrowLeft size={28} />
          </button>

          {/* Card Stack */}
          <div className="relative w-full max-w-sm aspect-[3/4.6] max-h-[65vh] card-container z-10">
            {founders.length === 0 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 glass-effect rounded-[24px] p-8 animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-[#F26522] flex items-center justify-center text-white text-3xl font-bold rounded-md mb-6 shadow-lg">Y</div>
                <h3 className="text-2xl font-bold text-white mb-2">That's everyone!</h3>
                <p className="text-zinc-400 mb-8 text-sm">Check back later for more.</p>
                <button onClick={() => window.location.reload()} className="px-8 py-3 bg-white text-black rounded-full font-bold hover:scale-105 transition shadow-xl cursor-pointer">Start Over</button>
              </div>
            ) : (
              founders.map((founder, index) => {
                const offset = founders.length - 1 - index;
                const isTop = offset === 0;
                const scale = 1 - offset * 0.05;
                const translateY = offset * 10;
                const opacity = !isTop ? (1 - offset * 0.2) : 1; 

                // Don't render cards that are too deep in the stack for performance
                if (offset > 3) return null;

                return (
                  <div
                    key={founder.name}
                    className="absolute inset-0"
                    style={{
                      zIndex: index,
                      transform: isTop 
                        ? cardStyle.transform 
                        : `scale(${scale}) translateY(${translateY}px)`,
                      opacity: opacity,
                      transition: isTop ? cardStyle.transition : '0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
                      pointerEvents: isTop ? 'auto' : 'none',
                    }}
                  >
                     <FounderCard 
                       founder={founder} 
                       isTop={isTop}
                       onMouseDown={isTop ? (e) => handlePointerDown(e) : undefined}
                       onTouchStart={isTop ? (e) => handlePointerDown(e) : undefined}
                     />
                  </div>
                );
              })
            )}
          </div>

          {/* Right Match Button */}
          <button 
            onClick={() => triggerSwipe('right')}
            className="side-btn w-14 h-14 md:w-16 md:h-16 rounded-full glass-effect flex-shrink-0 flex items-center justify-center text-green-500 shadow-2xl border border-white/5 hover:border-green-500/50 hover-bounce-right z-30 cursor-pointer transition-all active:scale-95 hover:scale-110 hover:bg-white/10"
          >
            <ArrowRight size={28} />
          </button>
        </div>
      </div>

      <MatchOverlay matchedFounder={matchedFounder} onClose={() => setMatchedFounder(null)} />
    </div>
  );
}
