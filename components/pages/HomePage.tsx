import { Clock } from 'lucide-react';
import { PrimaryButton } from '../shared/PrimaryButton';

interface HomePageProps {
  onStart: () => void;
}

export function HomePage({ onStart }: HomePageProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-6">
      <div className="max-w-2xl w-full flex flex-col items-center gap-8 text-center">
        {/* Visual Header */}
        <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
          {/* Decorative circles */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 rounded-full bg-[#8C00FF]/5 animate-pulse" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full bg-gradient-to-r from-[#FF3F7F]/10 to-[#FFC400]/10" />
          </div>
          <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[#8C00FF] via-[#450693] to-[#FF3F7F] flex items-center justify-center shadow-2xl">
            <Clock className="w-16 h-16 text-white" strokeWidth={1.5} />
          </div>
        </div>

        {/* Title and Description */}
        <div className="flex flex-col gap-4">
          <h1 className="bg-gradient-to-r from-[#450693] to-[#8C00FF] bg-clip-text text-transparent">Welcome to Grand School Clock</h1>
          <p className="text-[#1C1C1E]/70 max-w-md mx-auto">
            Manage your time efficiently with smart alarms and automated school schedules designed for modern learning.
          </p>
        </div>

        {/* Primary Action */}
        <PrimaryButton onClick={onStart} className="mt-4">
          Start
        </PrimaryButton>
      </div>
    </div>
  );
}
