# 🎓 Grand School Clock

A modern, multi-page web application for managing school schedules and alarms with a vibrant purple-pink color theme inspired by Apple's Human Interface Design language.

## 🎨 Design Features

- **Vibrant Color Palette**: Purple (#450693, #8C00FF), Pink (#FF3F7F), and Yellow (#FFC400)
- **Glassmorphism**: Soft frosted glass effect with backdrop blur
- **Gradient Buttons**: Smooth color transitions for interactive elements
- **Responsive Design**: Optimized for Web (1440×900) and iPhone (390×844)
- **Clean Typography**: Apple-style SF Pro font hierarchy
- **Smooth Animations**: 300ms transitions with subtle pulse effects

## 📱 Application Pages

### 1. **Welcome/Start Page**
- Circular gradient logo
- Product name with gradient text
- "Get Started" and "Continue as Guest" buttons
- Inspirational footer text

### 2. **Home Page**
- Animated decorative circles
- Large welcome title
- App description
- Single "Start" action button

### 3. **Menu/Dashboard**
- Three feature cards in responsive grid:
  - 🔔 Set Alarm
  - 📅 Schedule
  - ⚙️ Settings
- Glass-card design with hover effects

### 4. **Alarm Page**
- Real-time digital clock display
- Alarm list with toggle switches
- Add new alarm button
- Individual alarm details (time, label, repeat days)

### 5. **Alarm Setup Page**
- Time picker (iOS-style rolling selector)
- Alarm label input
- Tone selection:
  - Default beep pattern
  - Chime (pleasant chord)
  - School Bell
  - Upload custom audio
- Volume slider
- Day selection pills (Mon-Sun)
- Vibration toggle
- Preview sound button

### 6. **School Schedule Page**
- Next class countdown display
- Test schedule bell button
- Class period management:
  - Add/remove periods
  - Set start and end times
  - Auto-alarm toggle (rings at class start/end)
- Active period highlighting
- Auto-save functionality

### 7. **Settings Page**
- Time format selection (12h/24h)
- Default alarm volume slider
- App information display
- Save settings button

## 🔊 Custom Audio Features

The app uses the Web Audio API to generate custom alarm sounds without external audio files:

- **Default Alarm**: Beeping pattern at 880Hz (A5 note)
- **Chime**: Pleasant C-E-G chord progression
- **School Bell**: Classic bell tones (F5-G#5) - perfect for class transitions
- **Notification**: Quick high-pitched tone (C6)

### Auto-Alarm for Schedule
When enabled on a class period, the app automatically plays the school bell sound when:
- Class is about to start
- Class is ending

The system checks every 30 seconds for scheduled alarms.

## 🎯 Color Palette

```css
Primary Purple Dark:   #450693
Primary Purple Bright: #8C00FF
Accent Pink:          #FF3F7F
Highlight Yellow:     #FFC400
```

### Gradient Combinations
- **Primary Button**: `#8C00FF → #450693`
- **Accent Elements**: `#8C00FF → #FF3F7F`
- **Vibrant Highlights**: `#8C00FF → #FF3F7F → #FFC400`

## 🏗️ Technical Stack

- **Framework**: React with TypeScript (TSX)
- **Styling**: Tailwind CSS v4.0 + Custom CSS Variables
- **UI Components**: Shadcn/ui library
- **Icons**: Lucide React
- **Audio**: Web Audio API (no external dependencies)
- **State Management**: React useState hooks
- **Responsive Design**: Mobile-first approach

## 📐 Design Specifications

### Layout
- **Desktop**: 1440×900px viewport
  - Max content width: 800-1200px
  - 3-column grid for feature cards
  
- **Mobile**: 390×844px viewport
  - Full-width with 24px padding
  - Single column stacked layout

### Border Radius
- Small elements: 12px
- Buttons/inputs: 16px
- Cards: 24px
- Feature cards: 32px
- Pills/circles: Fully rounded (9999px)

### Shadows
```css
Small:  0 1px 3px rgba(69, 6, 147, 0.1)
Medium: 0 4px 12px rgba(140, 0, 255, 0.15)
Large:  0 10px 40px rgba(140, 0, 255, 0.2)
XLarge: 0 20px 60px rgba(140, 0, 255, 0.25)
```

## 🎭 Component Architecture

```
/App.tsx                    - Main app with page routing
/components/
  /pages/
    - WelcomePage.tsx       - Landing/welcome screen
    - HomePage.tsx          - Main home screen
    - MenuPage.tsx          - Feature selection dashboard
    - AlarmPage.tsx         - Alarm list and clock
    - AlarmSetupPage.tsx    - Create/edit alarm
    - SchedulePage.tsx      - School schedule management
    - SettingsPage.tsx      - App configuration
  /shared/
    - PrimaryButton.tsx     - Gradient action button
    - SecondaryButton.tsx   - Outlined button
    - FeatureCard.tsx       - Dashboard feature card
    - NavigationHeader.tsx  - Page header with back button
  /ui/
    - [Shadcn components]   - Pre-built UI components
/utils/
  - audioUtils.ts           - Custom alarm sound generator
/styles/
  - globals.css             - Base styles and tokens
  - theme.css               - Custom color palette
```

## 🚀 Key Features

✅ **Multi-page Navigation**: Smooth transitions between 7 different pages
✅ **Custom Alarm Sounds**: Web Audio API generated tones
✅ **Auto-Schedule Alarms**: Automatic class period notifications
✅ **Glassmorphism UI**: Modern frosted glass design
✅ **Responsive Layout**: Works on desktop and mobile
✅ **Interactive Elements**: Day pills, sliders, toggles
✅ **Real-time Clock**: Live updating digital display
✅ **Preview Sounds**: Test alarm tones before saving
✅ **Purple Gradient Theme**: Consistent vibrant color system

## 💡 Usage

### Setting an Alarm
1. Navigate to Menu → Set Alarm
2. Click the "+" button
3. Set time, label, and tone
4. Select repeat days
5. Adjust volume
6. Preview sound
7. Save

### Creating a Schedule
1. Navigate to Menu → Schedule
2. Click "+" to add a class period
3. Enter class name and times
4. Enable "Auto-Alarm" toggle
5. The bell will ring automatically at class start/end

### Customizing Settings
1. Navigate to Menu → Settings
2. Choose time format (12h/24h)
3. Adjust default alarm volume
4. Save changes

## 🎨 Design Philosophy

The design combines the minimalist elegance of Apple's Human Interface Guidelines with a vibrant, energetic color palette suitable for educational environments. The purple-to-pink gradient creates visual interest while maintaining professionalism through clean typography, consistent spacing, and subtle glassmorphism effects.

## 📄 Documentation

- `COLOR_PALETTE.md` - Complete color system documentation
- `HTML_STRUCTURE.md` - Component structure and HTML/CSS reference
- `Attributions.md` - Third-party credits and licenses

---

**Version**: 1.0.0  
**Build**: 2025.11.04  
**Theme**: Purple Gradient  

*Designed with clarity. Inspired by Apple.*
