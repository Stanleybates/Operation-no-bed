# CareFlow HMS - Quick Reference Guide

**Quick access information for CareFlow Hospital Management System**

---

## Login Credentials

```
DEMO ACCOUNT 1 - Administrator
├─ Email: admin@careflow.com
├─ Password: admin123
└─ Role: System Administrator

DEMO ACCOUNT 2 - Doctor
├─ Email: doctor@careflow.com
├─ Password: doctor123
└─ Role: Doctor / Nurse
```

---

## Main Navigation

| Tab | Purpose | Key Features |
|-----|---------|--------------|
| 🏠 Dashboard | Home page with analytics | KPIs, charts, activity feed |
| 🏥 Hospitals | Manage hospital facilities | Add, edit, delete hospitals |
| 🛏️ Beds | Manage bed inventory | Add beds, change status |
| 👥 Patients | Patient management | Register, edit, track patients |
| 📅 Appointments | Schedule appointments | Book, confirm, track |
| 📊 Reports | Generate reports | Analytics, occupancy, export |
| ⚙️ Settings | System settings | Theme, user info, system info |

---

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Close Modal | Escape |
| Search | Ctrl + F |
| Print | Ctrl + P |
| Save (varies) | Ctrl + S |

---

## Color Indicators

| Color | Meaning | Status |
|-------|---------|--------|
| 🟢 Green | Good/Available | Active, ready, healthy |
| 🔴 Red | Critical/Occupied | Alert, error, occupied |
| 🟡 Yellow | Warning/Maintenance | Caution, needs attention |
| ⚪ Gray | Neutral/Inactive | Normal, inactive, disabled |

---

## Bed Status Legend

| Status | Color | Meaning |
|--------|-------|---------|
| Available | 🟢 Green | Empty bed ready for patient |
| Occupied | 🔴 Red | Patient currently in bed |
| Maintenance | 🟡 Yellow | Bed being serviced/repaired |

---

## Patient Status

| Status | Meaning |
|--------|---------|
| Admitted | Currently in hospital |
| Discharged | Left hospital |
| Under Observation | Being monitored |

---

## Appointment Status

| Status | Meaning |
|--------|---------|
| Pending | Waiting for confirmation |
| Confirmed | Appointment confirmed |
| Completed | Visit finished |
| Cancelled | Appointment cancelled |

---

## Common Tasks (Quick Steps)

### Add Hospital
1. Hospitals tab → Add Hospital
2. Fill form (name required)
3. Save Hospital

### Add Bed
1. Beds tab → Add Bed
2. Select hospital
3. Enter bed number, ward, floor
4. Save Bed

### Register Patient
1. Patients tab → Add Patient
2. Fill patient info (name, age required)
3. Select hospital
4. Register Patient

### Schedule Appointment
1. Appointments tab → Add Appointment
2. Select patient and hospital
3. Enter date, time, doctor
4. Schedule Appointment

### Change Bed Status
1. Beds tab
2. Click status badge
3. Status cycles automatically
4. Updates immediately

### Generate Report
1. Reports tab
2. Click Generate Report
3. Select date range and hospital
4. Click Generate

### Change Theme
1. Settings tab
2. Select theme (Light/Dark/Blue)
3. Click Save Theme
4. Applies immediately

---

## Dashboard KPI Cards Explained

| Card | Shows |
|------|-------|
| 🏥 Total Hospitals | Number of registered hospitals |
| 🛏️ Available Beds | Ready beds without patients |
| 👥 Active Patients | Currently admitted patients |
| ⏱️ Avg Wait Time | Average appointment wait |

---

## Data Persistence

✓ **Auto-saved** - All changes save automatically
✓ **Browser storage** - Data stored locally
✓ **Survives refresh** - Data persists after F5
✓ **No server needed** - Works completely offline
✗ **Not synced** - Different devices have separate data

---

## File Locations

```
CareFlow-HMS/
├── index.html              Main file
├── css/
│   ├── styles.css         Main styles
│   └── responsive.css     Mobile styles
├── js/
│   └── app.js            Application logic
└── [documentation files]
```

---

## Browser Support

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+
✅ Mobile browsers (all)
❌ Internet Explorer

---

## Features Overview

### Hospital Management
- ✅ Add hospitals
- ✅ Edit hospital info
- ✅ Delete hospitals
- ✅ View occupancy rates
- ✅ Search hospitals

### Bed Management
- ✅ Add beds to hospitals
- ✅ Change bed status (Available/Occupied/Maintenance)
- ✅ Delete beds
- ✅ Filter by hospital/status
- ✅ Track bed inventory

### Patient Management
- ✅ Register patients
- ✅ Edit patient info
- ✅ Delete records
- ✅ Assign to hospitals
- ✅ Track patient status

### Appointment Scheduling
- ✅ Book appointments
- ✅ Assign doctors
- ✅ Set date/time
- ✅ Confirm appointments
- ✅ Track appointment history

### Reports & Analytics
- ✅ Real-time KPI dashboard
- ✅ Bed status charts
- ✅ Occupancy reports
- ✅ Export as text
- ✅ Date range filtering

### Themes & Customization
- ✅ Light theme
- ✅ Dark theme
- ✅ Blue theme
- ✅ Theme persistence
- ✅ Reset to default

---

## Common Issues - Quick Fixes

| Problem | Fix |
|---------|-----|
| Can't login | Check email/password, try demo credentials |
| Data not saving | Clear browser cache, check storage quota |
| Styles not loading | Check CSS files exist, clear cache |
| Modal won't open | Refresh page, check browser console |
| Slow performance | Clear old activity logs, try different browser |

---

## Form Field Requirements

### Hospital Form
- **Name** ✓ Required
- Address, city, state, ZIP - Recommended
- Phone, email - Recommended

### Bed Form
- **Hospital** ✓ Required
- **Bed Number** ✓ Required
- **Ward** ✓ Required
- Floor, capacity - Optional

### Patient Form
- **Name** ✓ Required
- **Age** ✓ Required
- Gender, blood type - Recommended
- Email, phone, address - Recommended
- **Hospital** ✓ Required

### Appointment Form
- **Patient** ✓ Required
- **Hospital** ✓ Required
- **Date** ✓ Required
- **Time** ✓ Required
- Doctor name - Optional
- Reason, notes - Optional

---

## Performance Tips

✓ Use Chrome for best performance
✓ Clear cache if page looks wrong
✓ Close unused tabs
✓ Don't store thousands of records
✓ Export and archive old data

---

## Accessibility

- ⌨️ Keyboard navigation supported
- 🔊 Screen reader compatible
- 👀 High contrast colors
- 📱 Touch-friendly on mobile
- 🖱️ Mouse and keyboard input

---

## Data Limits

| Item | Limit |
|------|-------|
| Total Storage | ~5-10 MB |
| Current Usage | <500 KB |
| Hospitals | Unlimited |
| Beds | Unlimited |
| Patients | Unlimited |
| Appointments | Unlimited |

---

## User Roles

| Role | Permissions |
|------|------------|
| System Administrator | All features, all hospitals |
| Hospital Staff | Manage own hospital |
| Doctor/Nurse | View patients, appointments |
| Emergency Personnel | Quick access to critical info |
| Staff Member | View-only access |
| Patient | View own records |

---

## Top Features

1. **Real-time Dashboard** - Live analytics and KPIs
2. **Bed Management** - Track inventory and status
3. **Patient Management** - Complete patient records
4. **Appointment System** - Schedule and track visits
5. **Reports** - Custom reports with export
6. **Theme Support** - 3 color themes
7. **Responsive Design** - Works on any device
8. **No Installation** - Just open in browser
9. **Offline Support** - Works without internet
10. **Zero Dependencies** - No external libraries

---

## Getting Started (30 seconds)

1. Open index.html in browser
2. Use demo credentials (admin@careflow.com / admin123)
3. Explore dashboard
4. Try adding hospital, bed, or patient
5. Check Settings for theme options

---

## Advanced Features

### Search Functionality
- Search hospitals by name/city
- Search patients by name/ID
- Search appointments by patient
- Real-time filtering

### Filtering
- Filter beds by hospital/status
- Filter patients by status
- Filter appointments by date
- Multi-criteria filtering

### Reporting
- Generate occupancy reports
- Export as text files
- Date range selection
- Hospital-specific reports

### Activity Tracking
- All actions logged
- Timestamp for each activity
- Activity feed on dashboard
- Historical records

---

## Theme Colors

**Light Theme (Default)**
- Background: White (#FFFFFF)
- Text: Dark gray (#333333)
- Primary: Medical blue (#0088CC)

**Dark Theme**
- Background: Dark gray (#1E1E1E)
- Text: White (#FFFFFF)
- Primary: Medical blue (#0088CC)

**Blue Theme**
- Background: White (#FFFFFF)
- Text: Dark blue (#003366)
- Primary: Healthcare blue (#0066AA)

---

## Next Steps

1. ✅ Open index.html
2. ✅ Login with demo account
3. ✅ Explore all tabs
4. ✅ Add sample data
5. ✅ Try different themes
6. ✅ Generate reports
7. ✅ Read User Manual for details
8. ✅ Check Technical Documentation for development

---

## Support Resources

- **README.md** - Project overview
- **USER_MANUAL.md** - Detailed user guide
- **TECHNICAL_DOCUMENTATION.md** - Developer reference
- **REBUILD_SUMMARY.md** - What was fixed
- **This file** - Quick reference

---

**CareFlow HMS v1.0**
*Quick Reference Guide*
*January 30, 2026*
