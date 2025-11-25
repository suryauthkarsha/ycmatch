import { Founder } from "@/lib/founders";
import { Check, Copy, Mail, Zap } from "lucide-react";
import { useState } from "react";

interface MatchOverlayProps {
  matchedFounder: Founder | null;
  onClose: () => void;
}

export const MatchOverlay = ({ matchedFounder, onClose }: MatchOverlayProps) => {
  const [copied, setCopied] = useState(false);

  if (!matchedFounder) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-6 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="w-full max-w-md flex flex-col items-center text-center match-animation relative">
        <div className="absolute top-0 w-full flex justify-center -translate-y-16">
          <span className="px-6 py-2 bg-gradient-to-r from-orange-500 to-rose-500 rounded-full text-white font-bold text-sm tracking-widest uppercase shadow-2xl">It's a Match!</span>
        </div>
        <div className="flex items-center justify-center gap-6 mb-8 mt-4">
          <div className="w-20 h-20 rounded-full bg-zinc-800 overflow-hidden border-2 border-zinc-700">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=You&backgroundColor=1f2937" className="w-full h-full object-cover" />
          </div>
          <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-rose-500 border border-zinc-800">
            <Zap size={20} fill="currentColor" />
          </div>
          <div className="w-20 h-20 rounded-full bg-zinc-800 overflow-hidden border-2 border-zinc-700">
            <img src={matchedFounder.img} className="w-full h-full object-cover" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">{matchedFounder.name}</h2>
        <p className="text-zinc-500 mb-8 text-sm">Founder of {matchedFounder.company}</p>
        <div className="w-full bg-zinc-900/80 border border-zinc-800 rounded-2xl p-4 mb-6">
          <p className="text-xs text-zinc-500 uppercase tracking-wide font-semibold mb-2 text-left">Founder Email</p>
          <div className="flex items-center justify-between gap-2">
            <code className="text-blue-400 font-mono text-sm break-all">{matchedFounder.email}</code>
            <button onClick={() => handleCopy(matchedFounder.email)} className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition flex items-center gap-1 cursor-pointer">
              {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
            </button>
          </div>
        </div>
        <div className="w-full grid gap-3">
          <a href={`mailto:${matchedFounder.email}`} className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">
            <Mail size={20} /> Send Email
          </a>
          <button onClick={onClose} className="w-full bg-transparent text-zinc-500 font-semibold py-4 rounded-xl hover:text-white transition-colors cursor-pointer">Keep Swiping</button>
        </div>
      </div>
    </div>
  );
};
