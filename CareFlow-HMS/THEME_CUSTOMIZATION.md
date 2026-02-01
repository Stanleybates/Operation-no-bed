# CareFlow HMS - Theme Customization Feature

## Overview

The theme customization feature allows users to personalize the appearance of the CareFlow Hospital Management System to suit their preferences and accessibility needs.

## Features

### 1. **Preset Color Themes**
- **Light Theme**: Clean, professional appearance with white backgrounds and dark text. Ideal for daytime use.
- **Dark Theme**: Dark backgrounds (#1F2937) with light text. Reduces eye strain in low-light environments.
- **Blue Theme**: Professional medical blue palette (#1E40AF). Emphasizes healthcare trust and stability.
- **Green Theme**: Healthcare-inspired green palette (#15803D). Promotes wellness and healing perception.

### 2. **Custom Color Pickers**
- **Primary Color**: Customize the main brand color used for buttons, links, headers, and key UI elements
- **Accent Color**: Customize the secondary color for complementary UI elements and highlights
- All colors are applied dynamically with smooth CSS transitions

### 3. **High Contrast Mode**
- Increases visual contrast for better readability
- Recommended for users with visual impairments or for use in bright environments
- Adds darker borders and shadows to all elements

### 4. **Persistent Preferences**
- All theme settings are automatically saved to the browser's localStorage
- Theme preferences persist across browser sessions and page reloads
- No server-side storage required

## How to Use

### Accessing Theme Settings

1. **Log in** to CareFlow HMS
   - Demo credentials: `admin@careflow.com` / `admin123`
   - Choose any role

2. **Navigate to Settings**
   - Click "Settings" in the main navigation menu
   - Scroll to the "Theme & Appearance" card

### Changing the Theme

#### Using Preset Themes
1. In the "Color Theme" section, select one of the four radio button options:
   - Light Theme
   - Dark Theme
   - Blue Theme
   - Green Theme
2. The theme preview updates immediately
3. Click "Apply Theme" to confirm

#### Using Custom Colors
1. Click on the **Primary Color** color picker
2. Select your desired color
3. Click on the **Accent Color** color picker
4. Select your complementary color
5. The hex code for each color displays next to the picker
6. Click "Apply Theme" to apply your custom colors

#### Enabling High Contrast
1. Check the **"High Contrast Mode"** checkbox
2. The system will increase contrast across all UI elements
3. Include this setting when applying your theme

#### Resetting to Defaults
- Click the **"Reset to Default"** button to restore the original Light theme with default healthcare colors
  - Primary: #0876ad (Medical Blue)
  - Accent: #1ABC9C (Teal/Care Color)
  - High Contrast: Off

## Technical Implementation

### Architecture

The theme system is built with three components:

#### 1. **HTML Form Controls** (index.html)
```html
<form id="themeForm">
    <!-- Theme selection radio buttons -->
    <!-- Color picker inputs -->
    <!-- High contrast checkbox -->
    <!-- Submit and reset buttons -->
</form>
```

#### 2. **CSS Variables & Classes** (css/styles.css)
- Uses CSS custom properties for dynamic theming:
  - `--primary-color`: Main brand color
  - `--teal-color`: Accent color
  - `--success-color`: Green status color
  - And 15+ more theming variables

- Theme classes apply variable overrides:
  - `.theme-light`: Default light theme
  - `.theme-dark`: Dark theme with dark backgrounds
  - `.theme-blue`: Blue-focused theme
  - `.theme-green`: Green-focused theme
  - `.high-contrast`: Enhanced contrast mode

#### 3. **JavaScript Logic** (js/app.js)

**Key Methods:**

- **`loadTheme()`** - Restores saved theme from localStorage on page load
- **`applyTheme(themeName, primaryColor, accentColor, highContrast)`** - Applies theme and saves preferences
- **`adjustColor(color, percent)`** - Creates lighter/darker variations of custom colors
- **`resetTheme()`** - Restores default healthcare theme
- **`handleThemeForm(e)`** - Handles form submission and validation

### Data Persistence

Theme preferences are stored in localStorage with the following keys:
- `careflow_theme`: Selected theme name (light/dark/blue/green)
- `careflow_primaryColor`: Primary color hex code
- `careflow_accentColor`: Accent color hex code
- `careflow_highContrast`: High contrast mode status (true/false)

### Color System

#### Default Healthcare Colors
```
Primary Blue:     #0088CC  (Medical trust, professional)
Primary Dark:     #005BA3  (Darker shade for interactions)
Primary Light:    #66B3FF  (Lighter shade for backgrounds)
Teal/Accent:      #1ABC9C  (Care, healing, hospitality)
Success Green:    #2ECC71  (Available, healthy status)
Warning Orange:   #F39C12  (Pending, alert status)
Danger Red:       #E74C3C  (Occupied, error status)
Hospital Gray:    #95A5A6  (Neutral, professional)
Clinical White:   #FFFFFF  (Clean, sterile backgrounds)
Dark Gray:        #1F2937  (Dark mode backgrounds)
```

## Accessibility Features

### Color Blindness Considerations
- The system uses multiple indicators beyond color (icons, text, patterns)
- Sufficient contrast ratios for WCAG AA compliance (4.5:1 for text)

### Vision Support
- **High Contrast Mode**: Increases borders and shadows
- **Dark Theme**: Reduces glare and eye strain in low-light environments
- **Custom Colors**: Users can select colors they find easiest to read

### Keyboard Navigation
- All theme controls are accessible via Tab and Enter keys
- Color pickers work with keyboard input

## Troubleshooting

### Theme Not Persisting
**Problem**: Theme reverts to default after page reload
**Solution**: 
1. Check if browser has localStorage enabled
2. Check browser privacy settings
3. Ensure cookies/storage are not being cleared on exit

### Colors Not Updating
**Problem**: Custom colors don't appear on all elements
**Solution**: 
1. Ensure the color hex code is valid (e.g., #RRGGBB format)
2. Try applying the theme again
3. Clear browser cache and reload

### High Contrast Mode Affecting Layout
**Problem**: High contrast mode changes element spacing
**Solution**: 
1. This is expected behavior to increase borders
2. Switch to a different theme if spacing is critical
3. The layout will still be fully functional

## Browser Compatibility

- **Chrome/Edge**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **IE 11**: Limited support (CSS variables may not work fully)

### Required Features
- CSS Custom Properties (CSS Variables)
- HTML5 localStorage API
- HTML5 Color Input Type

## Future Enhancements

Potential features for future versions:
- Theme scheduling (auto-switch based on time of day)
- Custom theme creation and saving multiple presets
- Theme import/export functionality
- Accessibility audit report generation
- Color blind simulation mode
- Theme preview modal before applying
- Font size customization
- Layout density options (comfortable/compact)

## Support

For issues or suggestions regarding the theme system:
1. Check this documentation
2. Review the browser console for error messages
3. Clear browser cache and localStorage to reset to defaults
4. Contact system administrator if problems persist

---

**Version**: 1.0  
**Last Updated**: January 2026  
**Framework**: Vanilla HTML5, CSS3, JavaScript ES6
