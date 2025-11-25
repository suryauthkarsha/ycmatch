import { Founder } from "@/lib/founders";

interface FounderCardProps {
  founder: Founder;
  style?: React.CSSProperties;
  onMouseDown?: (e: React.MouseEvent) => void;
  onTouchStart?: (e: React.TouchEvent) => void;
  isTop?: boolean;
}

export const FounderCard = ({ founder, style, onMouseDown, onTouchStart, isTop = false }: FounderCardProps) => {
  return (
    <div 
      className="absolute top-0 left-0 w-full h-full select-none touch-none"
      style={style}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      {/* 1. Card Base Background - The container box */}
      <div className="absolute bottom-0 w-full h-[88%] bg-[#18181b] border border-zinc-800 rounded-[24px] shadow-2xl">
         {/* Inner dark background behind the avatar */}
         <div className="absolute inset-0 bg-zinc-900/50 rounded-[24px]"></div>
         <div className="shimmer rounded-[24px]"></div>
      </div>

      {/* 2. Avatar Image - Popping out */}
      {/* Only show the full pop-out avatar if it's the top card to prevent overlap */}
      {isTop ? (
        <div className="absolute bottom-0 left-0 w-full h-[100%] z-10 pointer-events-none flex items-end justify-center animate-in fade-in duration-300">
          <img 
            src={founder.img} 
            alt={founder.name} 
            className="h-[115%] w-[120%] max-w-none object-cover object-top mb-[-2px]" 
            draggable="false"
          />
        </div>
      ) : (
        // For cards behind, we clip the image inside the card boundaries so heads don't float
        <div className="absolute bottom-0 left-0 w-full h-[88%] z-10 pointer-events-none flex items-end justify-center overflow-hidden rounded-[24px]">
           <img 
            src={founder.img} 
            alt={founder.name} 
            className="h-[130%] w-[120%] max-w-none object-cover object-top mb-[-2px] opacity-50 grayscale-[30%]" 
            draggable="false"
          />
        </div>
      )}

      {/* 3. Content Overlay - Text & Gradient (Clips the bottom of the avatar) */}
      <div className="absolute bottom-0 w-full h-[88%] rounded-[24px] overflow-hidden z-20 pointer-events-none border border-zinc-800/50">
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute bottom-0 left-0 w-full h-64 gradient-overlay"></div>

        {/* Info Area */}
        <div className="absolute bottom-0 w-full px-6 pb-8 pt-4 flex flex-col justify-end h-full">
          
          <div className="flex items-start justify-between mb-1 relative z-30">
            <div>
              <h2 className="text-3xl font-extrabold text-white tracking-tight drop-shadow-md">
                {founder.name}
              </h2>
              <p className="text-lg text-blue-400 font-semibold flex items-center gap-2 mt-0.5 drop-shadow-sm">
                {founder.company}
              </p>
            </div>
            
            <div className="flex flex-col items-end">
              <span className="bg-[#F26522] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg border border-orange-600/50 mb-1">
                YC {founder.batch}
              </span>
            </div>
          </div>
          
          <p className="text-sm text-zinc-300 leading-relaxed font-medium mt-2 line-clamp-2 relative z-30 drop-shadow-sm">
            {founder.description}
          </p>
        </div>
      </div>
    </div>
  );
};
