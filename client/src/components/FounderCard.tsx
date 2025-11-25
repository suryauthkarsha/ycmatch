import { Founder } from "@/lib/founders";

interface FounderCardProps {
  founder: Founder;
  style?: React.CSSProperties;
  onMouseDown?: (e: React.MouseEvent) => void;
  onTouchStart?: (e: React.TouchEvent) => void;
}

export const FounderCard = ({ founder, style, onMouseDown, onTouchStart }: FounderCardProps) => {
  return (
    <div 
      className="absolute top-0 left-0 w-full h-full bg-[#18181b] border border-zinc-800 overflow-hidden rounded-[24px] shadow-2xl select-none touch-none"
      style={style}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      <div className="shimmer"></div>
      <div className="relative h-full w-full flex flex-col pointer-events-none">
        
        {/* Image Area */}
        <div className="relative h-[72%] w-full bg-[#27272a] flex items-center justify-center overflow-hidden">
          <img 
            src={founder.img} 
            alt={founder.name} 
            className="h-full w-full object-cover object-top select-none pointer-events-none" 
            draggable="false"
          />
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute bottom-0 left-0 w-full h-48 gradient-overlay"></div>
        </div>

        {/* Info Area */}
        <div className="absolute bottom-0 w-full px-6 pb-8 pt-4 flex flex-col justify-end z-10 bg-[#18181b]">
          
          <div className="flex items-start justify-between mb-1">
            <div>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                {founder.name}
              </h2>
              <p className="text-lg text-blue-400 font-semibold flex items-center gap-2 mt-0.5">
                {founder.company}
              </p>
            </div>
            
            <div className="flex flex-col items-end">
              <span className="bg-[#F26522] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm mb-1">
                YC {founder.batch}
              </span>
            </div>
          </div>
          
          <p className="text-sm text-zinc-400 leading-relaxed font-medium mt-2 line-clamp-2">
            {founder.description}
          </p>
        </div>
      </div>
    </div>
  );
};
