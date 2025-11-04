import { useState } from 'react';
import { NavigationHeader } from '../shared/NavigationHeader';
import { PrimaryButton } from '../shared/PrimaryButton';
import { SecondaryButton } from '../shared/SecondaryButton';
import { Slider } from '../ui/slider';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { alarmSound } from '../../utils/audioUtils';

interface AlarmSetupPageProps {
  onBack: () => void;
  onSave: (alarm: {
    time: string;
    label: string;
    tone: string;
    volume: number;
    days: string[];
    vibration: boolean;
  }) => void;
}

export function AlarmSetupPage({ onBack, onSave }: AlarmSetupPageProps) {
  const [time, setTime] = useState('07:00');
  const [label, setLabel] = useState('Morning Alarm');
  const [tone, setTone] = useState('default');
  const [volume, setVolume] = useState([70]);
  const [vibration, setVibration] = useState(true);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const toggleDay = (day: string) => {
    setSelectedDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleSave = () => {
    onSave({
      time,
      label,
      tone,
      volume: volume[0],
      days: selectedDays,
      vibration,
    });
  };

  const handlePreview = () => {
    const vol = volume[0] / 100;
    switch (tone) {
      case 'default':
        alarmSound.playDefaultAlarm(vol);
        break;
      case 'chime':
        alarmSound.playChime(vol);
        break;
      case 'bells':
        alarmSound.playSchoolBell(vol);
        break;
      default:
        alarmSound.playNotification(vol);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col">
      <NavigationHeader title="New Alarm" onBack={onBack} />
      
      <div className="flex-1 flex flex-col items-center px-6 pb-12">
        <div className="w-full max-w-2xl flex flex-col gap-6">
          {/* Time Picker */}
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 shadow-sm">
            <Label className="text-[#1C1C1E]/70 mb-4 block">Time</Label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full text-6xl text-[#1C1C1E] bg-transparent border-none outline-none text-center tabular-nums"
            />
          </div>

          {/* Alarm Label */}
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 shadow-sm">
            <Label className="text-[#1C1C1E]/70 mb-3 block">Label</Label>
            <Input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="bg-white border-[#E5E5EA] rounded-xl"
              placeholder="Alarm name"
            />
          </div>

          {/* Alarm Tone */}
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 shadow-sm">
            <Label className="text-[#1C1C1E]/70 mb-3 block">Alarm Tone</Label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger className="bg-white border-[#E5E5EA] rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Default</SelectItem>
                <SelectItem value="chime">Chime</SelectItem>
                <SelectItem value="bells">Bells</SelectItem>
                <SelectItem value="upload">Upload Local Audio</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Volume */}
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 shadow-sm">
            <Label className="text-[#1C1C1E]/70 mb-3 block">
              Volume: {volume[0]}%
            </Label>
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              step={1}
              className="mt-2"
            />
          </div>

          {/* Repeat Days */}
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 shadow-sm">
            <Label className="text-[#1C1C1E]/70 mb-3 block">Repeat</Label>
            <div className="flex flex-wrap gap-2">
              {days.map(day => (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`px-4 py-2 rounded-full transition-all ${
                    selectedDays.includes(day)
                      ? 'bg-gradient-to-r from-[#8C00FF] to-[#FF3F7F] text-white'
                      : 'bg-white text-[#450693] border-2 border-[#8C00FF]/20'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Vibration Toggle */}
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 shadow-sm flex items-center justify-between">
            <Label className="text-[#1C1C1E]/70">Vibration</Label>
            <Switch checked={vibration} onCheckedChange={setVibration} />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-4">
            <SecondaryButton onClick={handlePreview} className="flex-1">
              Preview Sound
            </SecondaryButton>
            <PrimaryButton onClick={handleSave} className="flex-1">
              Save Alarm
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
