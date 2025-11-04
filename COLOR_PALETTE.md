# Grand School Clock - Color Palette & Design System

## 🎨 Brand Colors

### Primary Purple Palette
```css
#450693 - Dark Purple (Primary Brand Color)
#8C00FF - Bright Purple (Main Accent)
```

### Accent Colors
```css
#FF3F7F - Pink/Magenta (Secondary Accent)
#FFC400 - Yellow/Gold (Highlight Color)
```

## 🌈 Color Usage Guide

### Backgrounds
- **Page Background**: `linear-gradient(135deg, #FFFFFF → #F8F0FF → #FFF5F8)`
- **Cards**: White with 60% opacity + backdrop blur (glassmorphism)
- **Active States**: Gradient from `#8C00FF` to `#450693`

### Buttons
- **Primary**: Gradient `#8C00FF → #450693`
- **Secondary**: White background with `#8C00FF/30` border
- **Hover**: 90% opacity with smooth transition

### Text
- **Primary Text**: `#1C1C1E`
- **Secondary Text**: `#1C1C1E` at 70% opacity
- **Brand Text**: `#450693`
- **Gradient Text**: Linear gradient from `#450693` to `#8C00FF`

### Interactive Elements
- **Day Pills (Selected)**: Gradient `#8C00FF → #FF3F7F`
- **Day Pills (Unselected)**: White with `#8C00FF/20` border
- **Icons**: `#450693` for primary icons
- **Links/Navigation**: `#8C00FF`

### Highlights & Accents
- **Active Period Ring**: `#8C00FF` 2px border
- **Countdown Display**: Gradient `#8C00FF → #FF3F7F` text
- **Feature Cards**: Gradient background `#8C00FF/20 → #450693/20`
- **Add Buttons**: Gradient `#8C00FF → #FF3F7F`

## 🎯 Gradient Combinations

### Primary Gradient
```css
background: linear-gradient(to right, #8C00FF, #450693);
```

### Accent Gradient
```css
background: linear-gradient(to right, #8C00FF, #FF3F7F);
```

### Vibrant Gradient (3-color)
```css
background: linear-gradient(to right, #8C00FF, #FF3F7F, #FFC400);
```

### Soft Purple Gradient
```css
background: linear-gradient(to bottom right, #8C00FF, #450693, #FF3F7F);
```

## 🔊 Audio Integration

### Custom Alarm Sounds
The app uses the Web Audio API to generate custom alarm sounds:

1. **Default Alarm**: Beeping pattern at 880Hz (A5 note)
2. **Chime**: Pleasant chord progression (C-E-G)
3. **School Bell**: Classic bell tones (F5-G#5)
4. **Notification**: Quick tone at 1046.50Hz (C6)

### Schedule Auto-Alarm
- Automatically plays school bell sound at class start/end times
- Checks every 30 seconds for scheduled alarms
- Uses `alarmSound.playSchoolBell(0.7)` at 70% volume

## 📐 Design Specifications

### Border Radius
- Small: `12px`
- Medium: `16px`
- Large: `24px`
- Extra Large: `32px`
- Pills/Circles: `9999px` (fully rounded)

### Shadows
```css
--shadow-sm: 0 1px 3px rgba(69, 6, 147, 0.1);
--shadow-md: 0 4px 12px rgba(140, 0, 255, 0.15);
--shadow-lg: 0 10px 40px rgba(140, 0, 255, 0.2);
--shadow-xl: 0 20px 60px rgba(140, 0, 255, 0.25);
```

### Glassmorphism Effect
```css
background: rgba(255, 255, 255, 0.6);
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
```

## 🎭 Component Color Mapping

| Component | Background | Text | Border | Hover |
|-----------|-----------|------|--------|-------|
| Welcome Logo | Gradient (#8C00FF → #450693 → #FF3F7F) | White | None | - |
| Primary Button | Gradient (#8C00FF → #450693) | White | None | 90% opacity |
| Secondary Button | White | #450693 | #8C00FF/30 | #8C00FF/5 bg |
| Feature Card | White/60% | #1C1C1E | #8C00FF/10 | White/80% |
| Alarm Card | White/60% | #1C1C1E | None | - |
| Selected Day | Gradient (#8C00FF → #FF3F7F) | White | None | - |
| Unselected Day | White | #450693 | #8C00FF/20 | - |
| Header Text | - | #450693 | - | - |
| Back Button | - | #8C00FF | - | 70% opacity |

## 🖼️ Layout Specifications

### Desktop (1440×900)
- Max content width: `1200px` for wide sections, `800px` for forms
- Padding: `24px`
- Grid: 3 columns for feature cards

### Mobile (390×844)
- Full width with `24px` horizontal padding
- Stacked vertical layout
- Single column for all content

## ✨ Animation & Transitions

- **Default transition**: `all 300ms ease`
- **Pulse animation**: Applied to decorative circles
- **Hover states**: Smooth opacity/transform changes
- **Focus states**: 2px solid `#8C00FF` outline

---

**Design Philosophy**: Vibrant, modern, and playful while maintaining the clean Apple-inspired aesthetic. The purple-to-pink gradient creates energy and excitement suitable for a school environment, while the soft glassmorphism keeps the interface clean and professional.
