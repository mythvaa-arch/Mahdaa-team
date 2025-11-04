import { Clock } from 'lucide-react';
import { PrimaryButton } from '../shared/PrimaryButton';
import { SecondaryButton } from '../shared/SecondaryButton';

interface WelcomePageProps {
  onGetStarted: () => void;
  onContinueAsGuest: () => void;
}

export function WelcomePage({ onGetStarted, onContinueAsGuest }: WelcomePageProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-6">
      <div className="max-w-md w-full flex flex-col items-center gap-8 text-center">
        {/* Logo */}
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#8C00FF] via-[#450693] to-[#FF3F7F] flex items-center justify-center shadow-2xl">
          <Clock className="w-16 h-16 text-white" strokeWidth={1.5} />
        </div>

        {/* Product Name */}
        <div className="flex flex-col gap-3">
          <h1 className="bg-gradient-to-r from-[#450693] to-[#8C00FF] bg-clip-text text-transparent">Grand School Clock</h1>
          <p className="text-[#1C1C1E]/70">Smart Time for Smart Learning.</p>
        </div>

        {/* Buttons */}
        <div className="w-full flex flex-col gap-4 mt-4">
          <PrimaryButton onClick={onGetStarted}>
            Get Started
          </PrimaryButton>
          <SecondaryButton onClick={onContinueAsGuest}>
            Continue as Guest
          </SecondaryButton>
        </div>

        {/* Footer */}
        <p className="text-sm text-[#1C1C1E]/40 mt-8">
          Designed with clarity. Inspired by Apple.
        </p>
      </div>
    </div>
  );
}
