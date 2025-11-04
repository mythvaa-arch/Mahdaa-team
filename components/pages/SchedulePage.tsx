import { useState, useEffect } from 'react';
import { NavigationHeader } from '../shared/NavigationHeader';
import { PrimaryButton } from '../shared/PrimaryButton';
import { SecondaryButton } from '../shared/SecondaryButton';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Plus, Trash2, Volume2 } from 'lucide-react';
import { alarmSound } from '../../utils/audioUtils';

interface ClassPeriod {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  autoAlarm: boolean;
}

interface SchedulePageProps {
  onBack: () => void;
}

export function SchedulePage({ onBack }: SchedulePageProps) {
  const [periods, setPeriods] = useState<ClassPeriod[]>([
    {
      id: '1',
      name: 'Mathematics',
      startTime: '08:00',
      endTime: '09:00',
      autoAlarm: true,
    },
    {
      id: '2',
      name: 'Science',
      startTime: '09:15',
      endTime: '10:15',
      autoAlarm: true,
    },
  ]);

  const [currentPeriod, setCurrentPeriod] = useState<string | null>('1');

  const addPeriod = () => {
    const newPeriod: ClassPeriod = {
      id: Date.now().toString(),
      name: 'New Class',
      startTime: '10:00',
      endTime: '11:00',
      autoAlarm: false,
    };
    setPeriods([...periods, newPeriod]);
  };

  const removePeriod = (id: string) => {
    setPeriods(periods.filter(p => p.id !== id));
  };

  const updatePeriod = (id: string, field: keyof ClassPeriod, value: any) => {
    setPeriods(periods.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const getNextClassTime = () => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    for (const period of periods) {
      const [hours, minutes] = period.startTime.split(':').map(Number);
      const periodTime = hours * 60 + minutes;
      if (periodTime > currentTime) {
        const diff = periodTime - currentTime;
        return diff;
      }
    }
    return null;
  };

  const nextClassMinutes = getNextClassTime();

  const playScheduleAlarm = () => {
    alarmSound.playSchoolBell(0.7);
  };

  // Auto-play alarm when period starts or ends
  useEffect(() => {
    const checkAlarms = () => {
      const now = new Date();
      const currentTime = now.getHours() * 60 + now.getMinutes();
      
      periods.forEach(period => {
        if (!period.autoAlarm) return;
        
        const [startHours, startMinutes] = period.startTime.split(':').map(Number);
        const [endHours, endMinutes] = period.endTime.split(':').map(Number);
        const startTime = startHours * 60 + startMinutes;
        const endTime = endHours * 60 + endMinutes;
        
        // Check if we're at start or end time (within 1 minute window)
        if (Math.abs(currentTime - startTime) < 1 || Math.abs(currentTime - endTime) < 1) {
          alarmSound.playSchoolBell(0.7);
        }
      });
    };
    
    const interval = setInterval(checkAlarms, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, [periods]);

  return (
    <div className="min-h-screen w-full flex flex-col">
      <NavigationHeader title="School Schedule" onBack={onBack} />
      
      <div className="flex-1 flex flex-col items-center px-6 pb-12">
        <div className="w-full max-w-3xl flex flex-col gap-6">
          {/* Next Class Countdown */}
          {nextClassMinutes !== null && (
            <div className="bg-gradient-to-br from-[#8C00FF]/10 via-[#FF3F7F]/10 to-[#FFC400]/10 backdrop-blur-xl rounded-3xl p-6 shadow-sm border border-[#8C00FF]/20">
              <div className="flex flex-col items-center gap-2">
                <span className="text-sm text-[#450693]/70">Next class in</span>
                <span className="text-4xl bg-gradient-to-r from-[#8C00FF] to-[#FF3F7F] bg-clip-text text-transparent">{nextClassMinutes} minutes</span>
              </div>
            </div>
          )}

          {/* Test Schedule Alarm Button */}
          <div className="flex items-center justify-center gap-4">
            <SecondaryButton onClick={playScheduleAlarm} className="flex items-center gap-2">
              <Volume2 className="w-4 h-4" />
              Test Schedule Bell
            </SecondaryButton>
          </div>

          {/* Class Periods List */}
          <div className="flex items-center justify-between">
            <h2 className="text-[#450693]">Class Periods</h2>
            <button
              onClick={addPeriod}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-[#8C00FF] to-[#FF3F7F] flex items-center justify-center hover:opacity-90 transition-all shadow-lg"
            >
              <Plus className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {periods.map((period) => (
              <div
                key={period.id}
                className={`bg-white/60 backdrop-blur-xl rounded-2xl p-6 shadow-sm transition-all ${
                  currentPeriod === period.id ? 'ring-2 ring-[#8C00FF] shadow-lg' : ''
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <Input
                        value={period.name}
                        onChange={(e) => updatePeriod(period.id, 'name', e.target.value)}
                        className="bg-white border-[#E5E5EA] rounded-xl mb-3"
                        placeholder="Class name"
                      />
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label className="text-xs text-[#1C1C1E]/60 mb-2 block">Start Time</Label>
                          <input
                            type="time"
                            value={period.startTime}
                            onChange={(e) => updatePeriod(period.id, 'startTime', e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-[#E5E5EA] rounded-xl text-[#1C1C1E] outline-none focus:ring-2 focus:ring-[#8C00FF]"
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-[#1C1C1E]/60 mb-2 block">End Time</Label>
                          <input
                            type="time"
                            value={period.endTime}
                            onChange={(e) => updatePeriod(period.id, 'endTime', e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-[#E5E5EA] rounded-xl text-[#1C1C1E] outline-none focus:ring-2 focus:ring-[#8C00FF]"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removePeriod(period.id)}
                      className="text-red-500 hover:text-red-600 transition-colors p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#E5E5EA]">
                    <Label className="text-sm text-[#1C1C1E]/70">Auto-Alarm (Start & End)</Label>
                    <Switch
                      checked={period.autoAlarm}
                      onCheckedChange={(checked) => updatePeriod(period.id, 'autoAlarm', checked)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <PrimaryButton className="mt-4">
            Save Schedule
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
