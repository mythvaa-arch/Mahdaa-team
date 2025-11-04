import { useState } from 'react';
import { NavigationHeader } from '../shared/NavigationHeader';
import { PrimaryButton } from '../shared/PrimaryButton';
import { SecondaryButton } from '../shared/SecondaryButton';
import { Slider } from '../ui/slider';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface SettingsPageProps {
  onBack: () => void;
}

export function SettingsPage({ onBack }: SettingsPageProps) {
  const [timeFormat, setTimeFormat] = useState('12h');
  const [volume, setVolume] = useState([80]);

  const handleSave = () => {
    // Save settings logic here
    alert('Settings saved successfully!');
  };

  return (
    <div className="min-h-screen w-full flex flex-col">
      <NavigationHeader title="Settings" onBack={onBack} />
      
      <div className="flex-1 flex flex-col items-center px-6 pb-12">
        <div className="w-full max-w-2xl flex flex-col gap-6">
          {/* Time Format */}
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 shadow-sm">
            <Label className="text-[#1C1C1E]/70 mb-3 block">Time Format</Label>
            <Select value={timeFormat} onValueChange={setTimeFormat}>
              <SelectTrigger className="bg-white border-[#E5E5EA] rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="12h">12-Hour</SelectItem>
                <SelectItem value="24h">24-Hour</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Default Alarm Volume */}
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 shadow-sm">
            <Label className="text-[#1C1C1E]/70 mb-3 block">
              Default Alarm Volume: {volume[0]}%
            </Label>
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              step={1}
              className="mt-2"
            />
          </div>

          {/* App Information */}
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 shadow-sm border border-[#8C00FF]/10">
            <h3 className="text-[#450693] mb-4">About</h3>
            <div className="flex flex-col gap-2 text-sm text-[#1C1C1E]/60">
              <div className="flex justify-between">
                <span>Version</span>
                <span className="text-[#8C00FF]">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span>Build</span>
                <span className="text-[#8C00FF]">2025.11.04</span>
              </div>
              <div className="flex justify-between">
                <span>Theme</span>
                <span className="text-[#8C00FF]">Purple Gradient</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-4">
            <SecondaryButton onClick={onBack} className="flex-1">
              Back to Menu
            </SecondaryButton>
            <PrimaryButton onClick={handleSave} className="flex-1">
              Save Settings
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
