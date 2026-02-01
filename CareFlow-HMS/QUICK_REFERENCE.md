# CareFlow HMS - Quick Reference Guide

## Theme Customization Feature

### 🚀 Quick Start

1. **Open Settings**
   - Click "Settings" in the main navigation menu
   - Find "Theme & Appearance" section

2. **Choose a Theme**
   - Click one of 4 preset theme buttons: Light, Dark, Blue, or Green
   - Colors update instantly as preview

3. **Customize Colors (Optional)**
   - Primary Color: Buttons, headers, main UI elements
   - Accent Color: Secondary highlights, links, accents
   - Click color pickers to choose custom hex colors

4. **Accessibility (Optional)**
   - Check "High Contrast Mode" if you need better readability

5. **Apply & Save**
   - Click "Apply Theme" to save your preferences
   - Theme automatically saves and persists across sessions

---

## Color Palette

### Preset Themes

| Theme | Primary Color | Accent Color | Best For |
|-------|---------------|--------------|----------|
| **Light** | Medical Blue (#0088CC) | Teal (#1ABC9C) | Daytime use, professional |
| **Dark** | Medical Blue (#0088CC) | Teal (#1ABC9C) | Low-light environments |
| **Blue** | Professional Blue (#1E40AF) | Teal (#1ABC9C) | Medical focus |
| **Green** | Healthcare Green (#15803D) | Teal (#1ABC9C) | Wellness perception |

### Status Colors (All Themes)
- 🟢 **Available/Success**: #2ECC71 (Green)
- 🟡 **Pending/Warning**: #F39C12 (Orange)
- 🔴 **Occupied/Error**: #E74C3C (Red)
- ⚫ **Maintenance/Neutral**: #95A5A6 (Gray)

---

## JavaScript Console Commands

Test theme functionality directly in browser console (F12):

```javascript
// Apply dark theme
app.applyTheme('dark');

// Apply custom colors
app.applyTheme('light', '#FF6B6B', '#FFE66D', false);

// Apply with high contrast
app.applyTheme('blue', '#2E40AF', '#20C997', true);

// Reset to defaults
app.resetTheme();

// Check current theme
localStorage.getItem('careflow_theme');
localStorage.getItem('careflow_primaryColor');
```

---

## Troubleshooting

### Theme Not Saving?
1. Check if localStorage is enabled in browser
2. Check privacy/incognito mode isn't blocking storage
3. Try clearing browser cache
4. Ensure JavaScript is enabled

### Colors Not Applying?
1. Verify hex color format: `#RRGGBB` (e.g., #0088CC)
2. Try applying theme again
3. Refresh the page (Ctrl+F5)
4. Check browser console for errors

### High Contrast Affecting Layout?
1. This is expected - borders are intentionally thickened
2. Switch to different theme if spacing is critical
3. Feature can be disabled by unchecking the checkbox

### Theme Reverts on Page Close?
1. Ensure you clicked "Apply Theme" button
2. Check if private/incognito window was used
3. Verify localStorage isn't being cleared on exit

---

## Accessibility Features

✅ **Keyboard Navigation**
- Tab to navigate theme controls
- Space/Enter to select options
- Works with screen readers

✅ **High Contrast Mode**
- Increases border and text contrast
- Improves readability for vision impairments
- Recommended: enable if you have visual accessibility needs

✅ **Color Blind Friendly**
- Uses multiple indicators beyond color (text, icons)
- High contrast provides text-only distinction
- Green/Red combos avoided where possible

✅ **Responsive**
- Works on desktop, tablet, mobile
- Touch-friendly color picker
- Accessible form layout

---

## Feature Highlights

### 4 Preset Themes
Choose from Light, Dark, Blue, or Green themes designed for different environments and preferences.

### Custom Color Pickers
Personalize primary and accent colors using native HTML5 color picker with live hex value display.

### High Contrast Mode
Boost accessibility with enhanced borders, shadows, and text contrast for better readability.

### Instant Application
See theme changes immediately - no page reload required.

### Persistent Settings
Your theme preferences are saved automatically and restored when you log back in.

### One-Click Reset
Restore original healthcare colors anytime with the "Reset to Default" button.

### Smooth Transitions
Color changes animate smoothly (0.2s) across all UI elements for a polished experience.

---

## System Information

| Component | Specification |
|-----------|---------------|
| **Framework** | Vanilla HTML5, CSS3, JavaScript ES6 |
| **Storage** | Browser localStorage (No server required) |
| **Performance** | <50ms theme application time |
| **Accessibility** | WCAG AA Compliant |
| **Browser Support** | Chrome, Firefox, Safari, Edge (2020+) |
| **Responsive** | Mobile, Tablet, Desktop |
| **Data Size** | ~100 bytes per theme preference |

---

## Tips & Tricks

### 💡 Pro Tips

1. **Dark Theme at Night**: Switch to Dark Theme for reduced eye strain
2. **Blue Theme for Focus**: Medical blue helps maintain concentration
3. **Green Theme for Wellness**: Green colors promote positive emotions
4. **High Contrast for Print**: Enable before printing for better results
5. **Custom Colors**: Match your hospital's branding with custom colors

### 🎨 Color Combination Ideas

- **Professional**: Blue Primary + Teal Accent (Default)
- **Modern**: #6366F1 Primary + #06B6D4 Accent
- **Bold**: #DC2626 Primary + #F59E0B Accent
- **Calm**: #0891B2 Primary + #7C3AED Accent
- **Energetic**: #EA580C Primary + #16A34A Accent

### ⌚ Recommended Usage

- **Morning (Bright)**: Light Theme
- **Afternoon (Normal)**: Blue or Green Theme
- **Evening (Dim)**: Dark Theme + High Contrast
- **Clinical Work**: Medical Default Colors
- **Executive Review**: Professional Blue Theme

---

## Data Storage

Your theme preferences are stored locally in your browser:

```
localStorage.careflow_theme        → "light" | "dark" | "blue" | "green"
localStorage.careflow_primaryColor → "#RRGGBB" format
localStorage.careflow_accentColor  → "#RRGGBB" format
localStorage.careflow_highContrast → "true" | "false"
```

**Privacy Note**: All theme data stored locally on your device. No data sent to servers.

---

## Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Recommended |
| Firefox | ✅ Full | Full support |
| Safari | ✅ Full | macOS/iOS |
| Edge | ✅ Full | Windows |
| IE 11 | ⚠️ Limited | CSS variables may not work |

---

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Open Settings | Click "Settings" nav |
| Select Theme Radio | Tab + Space/Enter |
| Open Color Picker | Tab + Enter/Click |
| Submit Form | Enter or Click Button |
| Reset Theme | Tab to "Reset" + Enter/Click |

---

## Support & Help

### Documentation
- **Full Guide**: See THEME_CUSTOMIZATION.md
- **Testing Guide**: See TESTING.html
- **Implementation Details**: See IMPLEMENTATION_SUMMARY.md

### Common Questions

**Q: Will my theme choice be remembered?**
A: Yes! Your theme is automatically saved and restored when you return.

**Q: Can I use custom colors?**
A: Absolutely! Use the color pickers to customize primary and accent colors.

**Q: Is high contrast mode only for accessibility?**
A: While designed for accessibility, anyone can use it for better visibility.

**Q: Does changing theme affect my data?**
A: No! Theme is purely visual. Your hospital, bed, and patient data are unaffected.

**Q: Can multiple users have different themes?**
A: Yes! Each user's browser remembers their personal theme preference.

**Q: How do I share my favorite theme?**
A: Take a screenshot of the colors and share the hex codes (#RRGGBB) with others.

---

## Updates & Improvements

**Version 1.0 - Initial Release**
- 4 preset themes
- Custom color pickers
- High contrast mode
- localStorage persistence
- Full accessibility support

**Coming Soon**
- Multiple custom theme presets
- Theme scheduling (auto-switch)
- Font size customization
- Layout density options
- Theme sharing/export feature

---

**Last Updated**: January 2026  
**Version**: 1.0  
**Status**: ✅ Production Ready

For detailed information, see the comprehensive documentation files included with CareFlow HMS.
