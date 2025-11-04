# 🌟 Grand School Clock - Feature Overview

## 🎨 Visual Design Features

### Color System
The app uses a vibrant purple-to-pink gradient color palette:

| Color | Hex Code | Usage |
|-------|----------|-------|
| Dark Purple | `#450693` | Primary brand, headings, icons |
| Bright Purple | `#8C00FF` | Main accent, links, active states |
| Pink | `#FF3F7F` | Secondary accent, highlights |
| Yellow | `#FFC400` | Tertiary accent, special highlights |

### Visual Effects
- ✨ **Glassmorphism**: Frosted glass cards with 60% opacity + backdrop blur
- 🌈 **Gradient Buttons**: Smooth purple-to-pink transitions
- 💫 **Pulse Animations**: Subtle breathing effect on decorative elements
- 🎯 **Focus States**: Purple ring (2px solid #8C00FF)
- 🔮 **Hover Effects**: 90% opacity with smooth 300ms transitions
- 📱 **Responsive Layout**: Adapts from 390px (mobile) to 1440px+ (desktop)

### Typography Hierarchy
- **H1 (Page Titles)**: Gradient text effect (purple → bright purple)
- **H2 (Section Titles)**: Dark purple (#450693)
- **Body Text**: Dark gray (#1C1C1E) at various opacities
- **Labels**: Secondary text at 70% opacity
- **Interactive Text**: Bright purple (#8C00FF)

## 🔔 Alarm Features

### Alarm Management
- ✅ Create unlimited custom alarms
- ✅ Set specific times with iOS-style time picker
- ✅ Custom labels for each alarm
- ✅ Enable/disable individual alarms
- ✅ Real-time digital clock display
- ✅ Quick toggle switches

### Alarm Customization
- 🎵 **4 Built-in Tones**:
  - Default (beeping pattern)
  - Chime (pleasant musical chord)
  - School Bell (classic bell sound)
  - Upload custom audio (mp3/wav)
- 🔊 **Volume Control**: 0-100% adjustable slider
- 📅 **Repeat Schedule**: Select specific days (Mon-Sun)
- 📳 **Vibration**: Optional vibration toggle
- 👂 **Preview**: Test alarm sound before saving

### Day Selection Pills
Interactive day selector with visual feedback:
- **Selected**: Purple-pink gradient background, white text
- **Unselected**: White background, purple border
- **Click to toggle**: Smooth transition animation

## 📅 Schedule Features

### Class Period Management
- ➕ Add unlimited class periods
- ✏️ Edit class names
- ⏰ Set start and end times
- 🗑️ Delete unwanted periods
- 🔄 Automatic time validation

### Auto-Alarm System
- 🔔 **Automatic Bell**: Rings at class start AND end times
- ⏱️ **Background Checking**: Monitors schedule every 30 seconds
- 🎼 **School Bell Tone**: Special bell sound for schedule alarms
- 🎯 **Per-Period Toggle**: Enable/disable auto-alarm for each class
- ✅ **Visual Indicator**: Active periods highlighted with purple ring

### Smart Features
- ⏳ **Next Class Countdown**: Shows minutes until next class
- 📊 **Active Period Highlight**: Visual indicator for current class
- 🧪 **Test Bell Button**: Preview schedule alarm sound
- 💾 **Auto-Save**: Changes saved automatically

## ⚙️ Settings Features

### Time Display
- 🕐 **Format Selection**: 12-hour or 24-hour format
- 🔄 **Real-time Update**: Clock updates every second
- 📱 **System Integration**: Can sync with device preferences

### Audio Settings
- 🔊 **Default Volume**: Set global alarm volume (0-100%)
- 🎚️ **Visual Slider**: Interactive slider with purple accent
- 🔉 **Per-Alarm Override**: Individual alarms can override default

### App Information
- 📦 **Version**: Current app version (1.0.0)
- 🏗️ **Build Date**: Build timestamp (2025.11.04)
- 🎨 **Theme Info**: Current color theme (Purple Gradient)

## 🎵 Audio System Features

### Web Audio API Integration
All sounds generated programmatically - no audio files needed!

#### Default Alarm (880Hz)
```
Pattern: Beep-Pause-Beep-Pause (5 cycles)
Duration: 2.5 seconds
Frequency: A5 note (880Hz)
Waveform: Oscillating tone
```

#### Chime (C-E-G Chord)
```
Notes: C5 (523.25Hz), E5 (659.25Hz), G5 (783.99Hz)
Pattern: Sequential notes with fade
Duration: ~1 second
Waveform: Sine wave (smooth)
```

#### School Bell (F5-G#5)
```
Notes: F5 (698.46Hz), G#5 (830.61Hz)
Pattern: Two-tone bell ring
Duration: 4 seconds total (2s per tone)
Waveform: Sine with exponential decay
Perfect for: Class transitions
```

#### Notification (C6)
```
Note: C6 (1046.50Hz)
Pattern: Quick ping
Duration: 0.3 seconds
Waveform: Sine with fade
```

### Audio Controls
- ▶️ **Play**: Instant playback with volume control
- ⏹️ **Stop**: Clean stop function
- 🔁 **Preview**: Test before saving
- 🎚️ **Volume**: Real-time volume adjustment (0.0 - 1.0)

## 🧭 Navigation Features

### Page Flow
```
Welcome → Home → Menu
             ↓
    ┌────────┼────────┐
    ↓        ↓        ↓
 Alarms  Schedule  Settings
    ↓
Alarm Setup
```

### Navigation Elements
- ⬅️ **Back Button**: Purple with chevron icon
- 📍 **Page Title**: Centered in header
- 🏠 **Logo Text**: "GS Clock" branding
- 🔙 **Breadcrumb**: Visual hierarchy maintained

### User Flow Examples

**Setting Your First Alarm:**
1. Welcome → Get Started
2. Home → Start
3. Menu → Set Alarm
4. Alarm Page → + button
5. Setup alarm → Save
6. Return to Alarm Page with new alarm

**Creating School Schedule:**
1. Menu → Schedule
2. Add first class period
3. Enable auto-alarm
4. Test bell sound
5. Add more periods
6. Save schedule

## 📱 Responsive Design

### Desktop (1440×900)
- Wide centered layout
- 3-column feature grid
- Spacious padding (24px+)
- Larger typography
- Full-width cards with max-width constraints

### Tablet (768×1024)
- Adaptive grid (2-3 columns)
- Medium padding
- Optimized touch targets
- Flexible layouts

### Mobile (390×844)
- Single column layout
- Full-width cards
- Stacked buttons
- Larger touch targets (44px minimum)
- Vertical scrolling
- Bottom-aligned actions

## ✨ Micro-Interactions

### Hover States
- Buttons: 90% opacity + shadow increase
- Cards: Background lightens to 80% opacity
- Icon containers: Gradient intensifies

### Active States
- Day pills: Gradient background
- Toggle switches: Purple accent
- Selected periods: Purple ring border
- Active buttons: Slight scale reduction

### Transitions
- Default: 300ms ease
- Hover: Smooth opacity fade
- Click: Quick feedback
- Page changes: Instant (state-based)

### Loading States
- Clock: Live updating
- Countdown: Real-time calculation
- Auto-alarm check: Background process

## 🎯 Accessibility Features

- ♿ **Keyboard Navigation**: Full keyboard support
- 🎨 **High Contrast**: Purple on white/white on purple
- 📏 **Touch Targets**: Minimum 44×44px
- 🔍 **Focus Indicators**: Clear purple outline
- 📱 **Responsive Text**: Scalable typography
- 🔊 **Audio Preview**: Test sounds before saving
- ⚡ **Fast Performance**: Lightweight component architecture

## 🚀 Performance

- ⚡ **Instant Navigation**: Client-side routing
- 🎨 **CSS Animations**: Hardware-accelerated
- 🔊 **Audio Generation**: No file loading delays
- 💾 **State Management**: Efficient React hooks
- 📦 **Component Reuse**: Modular architecture
- 🎯 **Optimized Renders**: Minimal re-renders

---

**Total Pages**: 7  
**Total Components**: 20+  
**Color Palette**: 4 vibrant colors  
**Audio Tones**: 4 custom sounds  
**Supported Alarms**: Unlimited  
**Supported Classes**: Unlimited  

*Smart Time for Smart Learning* 🎓✨
