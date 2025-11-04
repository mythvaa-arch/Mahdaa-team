import { Bell, Calendar, Settings } from 'lucide-react';
import { NavigationHeader } from '../shared/NavigationHeader';
import { FeatureCard } from '../shared/FeatureCard';

interface MenuPageProps {
  onBack: () => void;
  onSetAlarm: () => void;
  onSchedule: () => void;
  onSettings: () => void;
}

export function MenuPage({ onBack, onSetAlarm, onSchedule, onSettings }: MenuPageProps) {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <NavigationHeader title="GS Clock" onBack={onBack} />
      
      <div className="flex-1 flex items-center justify-center px-6 pb-12">
        <div className="w-full max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon={Bell}
              title="Set Alarm"
              onClick={onSetAlarm}
            />
            <FeatureCard
              icon={Calendar}
              title="Schedule"
              onClick={onSchedule}
            />
            <FeatureCard
              icon={Settings}
              title="Settings"
              onClick={onSettings}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
