import { useState } from 'react';
import { WelcomePage } from './components/pages/WelcomePage';
import { HomePage } from './components/pages/HomePage';
import { MenuPage } from './components/pages/MenuPage';
import { AlarmPage } from './components/pages/AlarmPage';
import { AlarmSetupPage } from './components/pages/AlarmSetupPage';
import { SchedulePage } from './components/pages/SchedulePage';
import { SettingsPage } from './components/pages/SettingsPage';

type Page = 'welcome' | 'home' | 'menu' | 'alarm' | 'alarm-setup' | 'schedule' | 'settings';

interface Alarm {
  id: string;
  time: string;
  label: string;
  enabled: boolean;
  days: string[];
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('welcome');
  const [alarms, setAlarms] = useState<Alarm[]>([
    {
      id: '1',
      time: '07:00',
      label: 'Wake Up',
      enabled: true,
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    },
    {
      id: '2',
      time: '14:30',
      label: 'Study Time',
      enabled: false,
      days: [],
    },
  ]);

  const handleToggleAlarm = (id: string) => {
    setAlarms(alarms.map(alarm => 
      alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm
    ));
  };

  const handleSaveAlarm = (alarmData: {
    time: string;
    label: string;
    tone: string;
    volume: number;
    days: string[];
    vibration: boolean;
  }) => {
    const newAlarm: Alarm = {
      id: Date.now().toString(),
      time: alarmData.time,
      label: alarmData.label,
      enabled: true,
      days: alarmData.days,
    };
    setAlarms([...alarms, newAlarm]);
    setCurrentPage('alarm');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFFFFF] via-[#F8F0FF] to-[#FFF5F8]">
      {currentPage === 'welcome' && (
        <WelcomePage
          onGetStarted={() => setCurrentPage('home')}
          onContinueAsGuest={() => setCurrentPage('home')}
        />
      )}

      {currentPage === 'home' && (
        <HomePage onStart={() => setCurrentPage('menu')} />
      )}

      {currentPage === 'menu' && (
        <MenuPage
          onBack={() => setCurrentPage('home')}
          onSetAlarm={() => setCurrentPage('alarm')}
          onSchedule={() => setCurrentPage('schedule')}
          onSettings={() => setCurrentPage('settings')}
        />
      )}

      {currentPage === 'alarm' && (
        <AlarmPage
          onBack={() => setCurrentPage('menu')}
          onAddAlarm={() => setCurrentPage('alarm-setup')}
          alarms={alarms}
          onToggleAlarm={handleToggleAlarm}
        />
      )}

      {currentPage === 'alarm-setup' && (
        <AlarmSetupPage
          onBack={() => setCurrentPage('alarm')}
          onSave={handleSaveAlarm}
        />
      )}

      {currentPage === 'schedule' && (
        <SchedulePage onBack={() => setCurrentPage('menu')} />
      )}

      {currentPage === 'settings' && (
        <SettingsPage onBack={() => setCurrentPage('menu')} />
      )}
    </div>
  );
}
