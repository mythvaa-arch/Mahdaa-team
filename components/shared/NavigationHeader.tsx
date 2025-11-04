import { ChevronLeft } from 'lucide-react';

interface NavigationHeaderProps {
  title?: string;
  onBack?: () => void;
  showBack?: boolean;
}

export function NavigationHeader({ title, onBack, showBack = true }: NavigationHeaderProps) {
  return (
    <header className="w-full flex items-center justify-between p-4 md:p-6">
      {showBack ? (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#8C00FF] hover:opacity-70 transition-opacity"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
      ) : (
        <div />
      )}
      {title && <span className="text-[#450693]">{title}</span>}
      <div className="w-16" />
    </header>
  );
}
