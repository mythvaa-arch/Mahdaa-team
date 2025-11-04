# Grand School Clock - HTML/Component Structure

## 📱 Application Pages (HTML-like Structure)

### 1. Welcome Page
```html
<div class="min-h-screen bg-gradient">
  <div class="centered-container">
    <!-- Logo Circle -->
    <div class="w-32 h-32 rounded-full gradient-purple-pink">
      <ClockIcon />
    </div>
    
    <!-- Title -->
    <h1 class="gradient-text">Grand School Clock</h1>
    <p class="tagline">Smart Time for Smart Learning.</p>
    
    <!-- Action Buttons -->
    <button class="primary-button gradient-purple">Get Started</button>
    <button class="secondary-button bordered-purple">Continue as Guest</button>
    
    <!-- Footer -->
    <p class="footer-text">Designed with clarity. Inspired by Apple.</p>
  </div>
</div>
```

### 2. Home Page
```html
<div class="min-h-screen">
  <div class="centered-container">
    <!-- Decorative Circles (Animated) -->
    <div class="circle-outer purple-glow pulse-animation"></div>
    <div class="circle-middle gradient-accent"></div>
    <div class="circle-inner gradient-logo">
      <ClockIcon />
    </div>
    
    <!-- Content -->
    <h1 class="gradient-text-purple">Welcome to Grand School Clock</h1>
    <p class="description">
      Manage your time efficiently with smart alarms and automated 
      school schedules designed for modern learning.
    </p>
    
    <button class="primary-button gradient-purple">Start</button>
  </div>
</div>
```

### 3. Menu/Dashboard Page
```html
<div class="page-container">
  <!-- Header -->
  <header class="navigation-header">
    <button class="back-button purple-text">
      <ChevronLeft /> Back
    </button>
    <span class="header-title purple-dark">GS Clock</span>
  </header>
  
  <!-- Feature Grid -->
  <div class="feature-grid three-columns">
    <!-- Card 1 -->
    <button class="feature-card glass-card">
      <div class="icon-container gradient-purple-bg">
        <BellIcon class="purple-dark" />
      </div>
      <span>Set Alarm</span>
    </button>
    
    <!-- Card 2 -->
    <button class="feature-card glass-card">
      <div class="icon-container gradient-purple-bg">
        <CalendarIcon class="purple-dark" />
      </div>
      <span>Schedule</span>
    </button>
    
    <!-- Card 3 -->
    <button class="feature-card glass-card">
      <div class="icon-container gradient-purple-bg">
        <SettingsIcon class="purple-dark" />
      </div>
      <span>Settings</span>
    </button>
  </div>
</div>
```

### 4. Alarm Page
```html
<div class="page-container">
  <header class="navigation-header">
    <button class="back-button">Back</button>
    <span class="header-title">Alarms</span>
  </header>
  
  <div class="content-wrapper">
    <!-- Digital Clock Display -->
    <div class="clock-card glass-card">
      <div class="time-display tabular-nums">14:30:45</div>
    </div>
    
    <!-- Alarms Section -->
    <div class="alarms-section">
      <div class="section-header">
        <h2 class="purple-dark">Your Alarms</h2>
        <button class="add-button gradient-pink-purple rounded-full">
          <PlusIcon />
        </button>
      </div>
      
      <!-- Alarm List -->
      <div class="alarm-list">
        <!-- Alarm Item -->
        <div class="alarm-item glass-card">
          <div class="alarm-info">
            <span class="time-large">07:00</span>
            <span class="label-text">Wake Up</span>
            <span class="days-text">Mon, Tue, Wed, Thu, Fri</span>
          </div>
          <Toggle class="purple-switch" />
        </div>
      </div>
    </div>
  </div>
</div>
```

### 5. Alarm Setup Page
```html
<div class="page-container">
  <header class="navigation-header">
    <button class="back-button">Back</button>
    <span class="header-title">New Alarm</span>
  </header>
  
  <div class="form-container">
    <!-- Time Picker -->
    <div class="form-section glass-card">
      <label class="form-label">Time</label>
      <input type="time" class="time-picker-large" />
    </div>
    
    <!-- Alarm Label -->
    <div class="form-section glass-card">
      <label class="form-label">Label</label>
      <input type="text" class="text-input" placeholder="Alarm name" />
    </div>
    
    <!-- Alarm Tone Selection -->
    <div class="form-section glass-card">
      <label class="form-label">Alarm Tone</label>
      <select class="dropdown-select">
        <option value="default">Default</option>
        <option value="chime">Chime</option>
        <option value="bells">School Bell</option>
        <option value="upload">Upload Local Audio</option>
      </select>
    </div>
    
    <!-- Volume Slider -->
    <div class="form-section glass-card">
      <label class="form-label">Volume: 70%</label>
      <input type="range" class="volume-slider purple-slider" min="0" max="100" />
    </div>
    
    <!-- Repeat Days Pills -->
    <div class="form-section glass-card">
      <label class="form-label">Repeat</label>
      <div class="days-grid">
        <button class="day-pill selected gradient-pink-purple">Mon</button>
        <button class="day-pill unselected bordered-purple">Tue</button>
        <button class="day-pill selected gradient-pink-purple">Wed</button>
        <!-- ... more days ... -->
      </div>
    </div>
    
    <!-- Vibration Toggle -->
    <div class="form-section glass-card toggle-row">
      <label class="form-label">Vibration</label>
      <Toggle class="purple-switch" checked />
    </div>
    
    <!-- Action Buttons -->
    <div class="button-row">
      <button class="secondary-button flex-1">Preview Sound</button>
      <button class="primary-button gradient-purple flex-1">Save Alarm</button>
    </div>
  </div>
</div>
```

### 6. Schedule Page
```html
<div class="page-container">
  <header class="navigation-header">
    <button class="back-button">Back</button>
    <span class="header-title">School Schedule</span>
  </header>
  
  <div class="content-wrapper">
    <!-- Countdown Card -->
    <div class="countdown-card gradient-accent-bg glass-card">
      <span class="countdown-label">Next class in</span>
      <span class="countdown-time gradient-text-accent">45 minutes</span>
    </div>
    
    <!-- Test Bell Button -->
    <div class="centered-row">
      <button class="secondary-button">
        <VolumeIcon /> Test Schedule Bell
      </button>
    </div>
    
    <!-- Class Periods Section -->
    <div class="section-header">
      <h2 class="purple-dark">Class Periods</h2>
      <button class="add-button gradient-pink-purple rounded-full">
        <PlusIcon />
      </button>
    </div>
    
    <!-- Period List -->
    <div class="period-list">
      <!-- Period Card (Active) -->
      <div class="period-card glass-card active-ring-purple">
        <div class="period-form">
          <input type="text" class="period-name" value="Mathematics" />
          
          <div class="time-inputs-grid">
            <div>
              <label class="small-label">Start Time</label>
              <input type="time" class="time-input purple-focus" value="08:00" />
            </div>
            <div>
              <label class="small-label">End Time</label>
              <input type="time" class="time-input purple-focus" value="09:00" />
            </div>
          </div>
        </div>
        
        <button class="delete-button red-text">
          <TrashIcon />
        </button>
        
        <div class="period-footer">
          <label>Auto-Alarm (Start & End)</label>
          <Toggle class="purple-switch" checked />
        </div>
      </div>
    </div>
    
    <button class="primary-button gradient-purple full-width">Save Schedule</button>
  </div>
</div>
```

### 7. Settings Page
```html
<div class="page-container">
  <header class="navigation-header">
    <button class="back-button">Back</button>
    <span class="header-title">Settings</span>
  </header>
  
  <div class="form-container">
    <!-- Time Format -->
    <div class="form-section glass-card">
      <label class="form-label">Time Format</label>
      <select class="dropdown-select">
        <option value="12h">12-Hour</option>
        <option value="24h">24-Hour</option>
      </select>
    </div>
    
    <!-- Default Volume -->
    <div class="form-section glass-card">
      <label class="form-label">Default Alarm Volume: 80%</label>
      <input type="range" class="volume-slider purple-slider" />
    </div>
    
    <!-- About Section -->
    <div class="form-section glass-card bordered-purple">
      <h3 class="purple-dark">About</h3>
      <div class="info-grid">
        <div class="info-row">
          <span>Version</span>
          <span class="purple-bright">1.0.0</span>
        </div>
        <div class="info-row">
          <span>Build</span>
          <span class="purple-bright">2025.11.04</span>
        </div>
        <div class="info-row">
          <span>Theme</span>
          <span class="purple-bright">Purple Gradient</span>
        </div>
      </div>
    </div>
    
    <!-- Action Buttons -->
    <div class="button-row">
      <button class="secondary-button flex-1">Back to Menu</button>
      <button class="primary-button gradient-purple flex-1">Save Settings</button>
    </div>
  </div>
</div>
```

## 🎨 CSS Class Reference

### Color Classes
- `.gradient-purple` - Purple gradient (#8C00FF → #450693)
- `.gradient-pink-purple` - Accent gradient (#8C00FF → #FF3F7F)
- `.gradient-text` - Gradient text effect
- `.purple-dark` - Dark purple text (#450693)
- `.purple-bright` - Bright purple text (#8C00FF)
- `.purple-text` - Interactive purple (#8C00FF)

### Layout Classes
- `.page-container` - Full page wrapper
- `.centered-container` - Centered content with max-width
- `.glass-card` - Glassmorphism effect (white 60% + blur)
- `.feature-grid` - Responsive grid for feature cards
- `.button-row` - Horizontal button layout

### Component Classes
- `.primary-button` - Main action button with gradient
- `.secondary-button` - Outlined button with border
- `.feature-card` - Interactive card with hover effect
- `.alarm-item` - Alarm list item card
- `.period-card` - Class period card
- `.day-pill` - Day selection pill button

### Interactive States
- `.active-ring-purple` - Active state with purple border
- `.hover:opacity-90` - Hover opacity change
- `.purple-focus` - Purple focus ring
- `.pulse-animation` - Subtle pulse effect

## 🔊 Audio Integration

### Playing Alarm Sounds (JavaScript)
```javascript
import { alarmSound } from './utils/audioUtils';

// Play default alarm
alarmSound.playDefaultAlarm(0.7); // 70% volume

// Play chime
alarmSound.playChime(0.5);

// Play school bell (for schedule)
alarmSound.playSchoolBell(0.7);

// Play notification
alarmSound.playNotification(0.6);

// Stop current sound
alarmSound.stop();
```

### Auto-Alarm Implementation
The schedule page automatically checks every 30 seconds if any class period with auto-alarm enabled is starting or ending, then plays the school bell sound.

---

**Note**: This is a React/TSX application using modern component architecture. The HTML-like structure shown above represents the JSX output. All styling uses Tailwind CSS utility classes combined with custom CSS variables from the theme system.
