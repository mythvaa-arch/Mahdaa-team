import { Plus } from 'lucide-react';
import { NavigationHeader } from '../shared/NavigationHeader';
import { Switch } from '../ui/switch';
import { useEffect, useState } from 'react';

interface Alarm {
  id: string;
  time: string;
  label: string;
  enabled: boolean;
  days: string[];
}

interface AlarmPageProps {
  onBack: () => void;
  onAddAlarm: () => void;
  alarms: Alarm[];
  onToggleAlarm: (id: string) => void;
}

export function AlarmPage({ onBack, onAddAlarm, alarms, onToggleAlarm }: AlarmPageProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="min-h-screen w-full flex flex-col">
      <NavigationHeader title="Alarms" onBack={onBack} />
      
      <div className="flex-1 flex flex-col items-center px-6 pb-12">
        <div className="w-full max-w-2xl flex flex-col gap-8">
          {/* Digital Clock Display */}
          <div className="w-full bg-white/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-sm text-center">
            <div className="text-6xl md:text-8xl text-[#1C1C1E] tabular-nums tracking-tight">
              {formatTime(currentTime)}
            </div>
          </div>

          {/* Alarm List */}
          <div className="w-full flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[#450693]">Your Alarms</h2>
              <button
                onClick={onAddAlarm}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-[#8C00FF] to-[#FF3F7F] flex items-center justify-center hover:opacity-90 transition-all shadow-lg"
              >
                <Plus className="w-5 h-5 text-white" />
              </button>
            </div>

            {alarms.length === 0 ? (
              <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 text-center">
                <p className="text-[#1C1C1E]/50">No alarms set</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {alarms.map((alarm) => (
                  <div
                    key={alarm.id}
                    className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 shadow-sm flex items-center justify-between"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-4xl text-[#1C1C1E]">{alarm.time}</span>
                      <span className="text-sm text-[#1C1C1E]/60">{alarm.label}</span>
                      {alarm.days.length > 0 && (
                        <span className="text-xs text-[#1C1C1E]/40">
                          {alarm.days.join(', ')}
                        </span>
                      )}
                    </div>
                    <Switch
                      checked={alarm.enabled}
                      onCheckedChange={() => onToggleAlarm(alarm.id)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
