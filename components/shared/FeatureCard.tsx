import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  onClick?: () => void;
}

export function FeatureCard({ icon: Icon, title, onClick }: FeatureCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white/60 backdrop-blur-xl rounded-3xl p-8 hover:bg-white/80 transition-all duration-300 shadow-sm hover:shadow-lg group border border-[#8C00FF]/10"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8C00FF]/20 to-[#450693]/20 flex items-center justify-center group-hover:from-[#8C00FF]/30 group-hover:to-[#450693]/30 transition-all duration-300">
          <Icon className="w-8 h-8 text-[#450693]" />
        </div>
        <span className="text-[#1C1C1E]">{title}</span>
      </div>
    </button>
  );
}
