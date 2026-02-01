# CareFlow HMS - User Manual

**Version:** 1.0
**Date:** January 30, 2026
**Audience:** Hospital staff, doctors, administrators

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Login & Authentication](#login--authentication)
3. [Dashboard Overview](#dashboard-overview)
4. [Hospital Management](#hospital-management)
5. [Bed Management](#bed-management)
6. [Patient Management](#patient-management)
7. [Appointment Scheduling](#appointment-scheduling)
8. [Reports & Analytics](#reports--analytics)
9. [Theme & Settings](#theme--settings)
10. [Frequently Asked Questions](#frequently-asked-questions)

---

## Getting Started

### System Requirements

- **Browser:** Chrome, Firefox, Safari, or Edge (latest versions)
- **Internet:** Optional (works offline with cached data)
- **Screen Size:** Works on desktop, tablet, and mobile
- **Storage:** No installation required

### First Time Setup

1. **Open the Application**
   - Open `index.html` in your web browser
   - You should see the CareFlow HMS login page

2. **Login with Demo Account**
   - **Email:** admin@careflow.com
   - **Password:** admin123
   - **Role:** System Administrator
   - Click **Sign In**

3. **Explore the Dashboard**
   - You'll see real-time analytics
   - Sample data is pre-loaded
   - All features are available

4. **Customize Your Experience**
   - Go to Settings tab
   - Change theme if desired
   - View system information

---

## Login & Authentication

### Demo Accounts

**Account 1: Administrator**
```
Email: admin@careflow.com
Password: admin123
Role: System Administrator
Access: Full system access
```

**Account 2: Doctor**
```
Email: doctor@careflow.com
Password: doctor123
Role: Doctor/Nurse
Access: Patient and appointment management
```

### How to Login

1. Enter your **email address**
2. Enter your **password**
3. Select your **role** from dropdown
4. Click **Sign In** button
5. Dashboard loads with your permissions

### Forgot Password?

*(Feature to be added in future version)*
- Currently, use demo credentials
- Contact system administrator for account issues

### Logout

- Click your **name** in top-right corner
- Click **Logout** button
- You'll return to login page
- Session ends safely

### User Roles

| Role | Access Level | Permissions |
|------|--------------|------------|
| System Administrator | Full | All features, all data |
| Hospital Staff | Medium | Manage own hospital |
| Doctor/Nurse | Medium | View patients, appointments |
| Emergency Personnel | High-Priority | Quick access to critical info |
| Staff | Low | View-only access |
| Patient | Personal | View own records |

---

## Dashboard Overview

### What is the Dashboard?

The dashboard is your home page after login. It shows:
- **Key Performance Indicators (KPIs)** - 4 important metrics
- **Bed Status Chart** - Visual representation of bed availability
- **Hospital Occupancy** - Current hospital utilization
- **Activity Feed** - Recent system activities

### Main Components

**1. Top Header**
- Hospital logo and branding
- Search box to find hospitals/patients
- User menu with logout option

**2. Navigation Bar**
- Dashboard (home)
- Hospitals (manage facilities)
- Beds (manage bed inventory)
- Patients (manage patient records)
- Appointments (schedule appointments)
- Reports (generate reports)
- Settings (customize system)

**3. KPI Cards** (4 metrics)
- 🏥 **Total Hospitals** - Number of registered hospitals
- 🛏️ **Available Beds** - Beds ready for patients
- 👥 **Active Patients** - Currently admitted patients
- ⏱️ **Avg Wait Time** - Average appointment wait time

**4. Bed Status Chart**
- Visual representation of bed availability
- Shows available, occupied, and maintenance beds
- Real-time updates

**5. Hospital Occupancy**
- Shows occupancy rate per hospital
- Percentage display
- Color-coded indicators

**6. Activity Feed**
- List of recent activities
- Timestamps for each event
- Shows actions taken by users

### Reading the Dashboard

**Green indicators** = Good status (available, active, healthy)
**Red indicators** = Alert status (maintenance, overdue, issues)
**Yellow indicators** = Warning status (caution, review needed)
**Gray indicators** = Neutral status (normal, inactive)

---

## Hospital Management

### Accessing Hospital Management

1. Click **Hospitals** tab in navigation bar
2. You'll see list of all registered hospitals
3. Each hospital shows occupancy information

### Viewing Hospitals

**Hospital List Shows:**
- Hospital name and contact information
- Address (city, state)
- Total beds and occupancy rate
- Available beds count
- Action buttons (Edit, Delete)

### Adding a New Hospital

1. Click **Add Hospital** button
2. Fill in the form:
   - Hospital name (required)
   - Street address
   - City and state
   - ZIP code
   - Phone number
   - Email address
3. Click **Save Hospital**
4. Toast notification confirms success

**Form Validation:**
- Hospital name is required
- All fields are recommended
- Invalid email will be rejected

### Editing Hospital Information

1. Click **Edit** button on hospital row
2. Modal dialog opens with current data
3. Update any fields you need to change
4. Click **Save Changes**
5. Changes saved to system

**What You Can Edit:**
- Name, address, city, state, ZIP
- Phone and email contact info
- All hospital details

### Deleting a Hospital

1. Click **Delete** button on hospital row
2. Confirmation message appears
3. Click **Confirm** to delete
4. Hospital removed from system
5. All associated beds are also removed

⚠️ **Warning:** Deleting is permanent!

### Searching Hospitals

1. Use **Search** box at top of page
2. Type hospital name or city
3. Results filter automatically
4. Displays matching hospitals only
5. Clear search to show all hospitals

### Hospital Details

**Information Displayed:**
- Hospital name
- Complete address
- Phone and email
- Bed statistics:
  - Total beds
  - Occupied beds
  - Available beds
  - Maintenance beds
- Occupancy percentage

---

## Bed Management

### Accessing Bed Management

1. Click **Beds** tab in navigation bar
2. View all beds in all hospitals
3. See bed status and location

### Understanding Bed Statuses

| Status | Meaning | Color |
|--------|---------|-------|
| Available | Bed is empty and ready | 🟢 Green |
| Occupied | Patient currently in bed | 🔴 Red |
| Maintenance | Bed being serviced | 🟡 Yellow |

### Viewing Beds

**Bed List Shows:**
- Bed number (e.g., ICU-101)
- Ward name (ICU, General, Emergency, Surgery)
- Floor number
- Hospital name
- Current status
- Action buttons

### Adding a New Bed

1. Click **Add Bed** button
2. Select hospital from dropdown
3. Fill in bed details:
   - Bed number/code (e.g., ICU-101)
   - Ward name (ICU, General, Emergency, Surgery)
   - Floor number
   - Capacity
4. Click **Save Bed**
5. Bed added to inventory

**Required Fields:**
- Hospital (must select one)
- Bed number
- Ward name

### Changing Bed Status

1. Click status badge on bed row
2. Status cycles through: Available → Occupied → Maintenance → Available
3. Change updates immediately
4. Activity logged

**Use Cases:**
- **Occupied:** Patient admitted to bed
- **Available:** Patient discharged, bed cleaned
- **Maintenance:** Bed needs repair or cleaning

### Deleting a Bed

1. Click **Delete** button on bed row
2. Confirmation message appears
3. Bed removed from inventory
4. Activity logged

⚠️ **Warning:** Cannot delete if patient is in bed

### Filtering Beds

1. Use **Filter** controls
2. Select hospital (shows beds in that hospital only)
3. Select status (shows only beds with that status)
4. Results update automatically
5. Clear filters to show all beds

---

## Patient Management

### Accessing Patient Management

1. Click **Patients** tab in navigation bar
2. View all registered patients
3. See patient status and hospital assignment

### Viewing Patients

**Patient List Shows:**
- Patient name and age
- Gender and blood type
- Contact information
- Assigned hospital
- Patient status
- Registration date
- Action buttons

### Registering a New Patient

1. Click **Add Patient** button
2. Fill in patient information:
   - Full name (required)
   - Age (required)
   - Gender (select from dropdown)
   - Blood type (select from list)
   - Email address
   - Phone number
   - Street address
   - City and state
   - Emergency contact name
   - Select hospital
3. Click **Register Patient**
4. Patient added to system

**Patient Status Options:**
- **Admitted:** Currently in hospital
- **Discharged:** Left hospital
- **Under Observation:** Being monitored

### Editing Patient Information

1. Click **Edit** button on patient row
2. Modal opens with patient data
3. Update necessary information
4. Click **Save Changes**
5. Updates saved

**You Can Edit:**
- Contact information
- Address
- Emergency contact
- Hospital assignment
- Status
- Medical information

### Discharging a Patient

1. Click **Edit** on patient row
2. Change status to **Discharged**
3. Click **Save Changes**
4. Patient marked as discharged

### Deleting Patient Record

1. Click **Delete** button on patient row
2. Confirmation appears
3. Click **Confirm**
4. Patient record deleted

⚠️ **Warning:** This action is permanent!

### Searching Patients

1. Use **Search** box
2. Type patient name or ID
3. Results filter automatically
4. Shows matching patients only

### Patient Information Display

**Personal Details:**
- Name, age, gender
- Blood type
- Date of birth (if provided)

**Contact Information:**
- Email and phone number
- Address and emergency contact

**Hospital Assignment:**
- Current hospital
- Admission date
- Current status

**Medical Information:**
- Blood type
- Any allergies or conditions (if tracked)

---

## Appointment Scheduling

### Accessing Appointments

1. Click **Appointments** tab in navigation bar
2. View all scheduled appointments
3. See appointment details and status

### Viewing Appointments

**Appointment List Shows:**
- Patient name
- Doctor/specialist name
- Appointment date and time
- Hospital location
- Reason for visit
- Current status
- Action buttons

### Booking an Appointment

1. Click **Add Appointment** button
2. Fill in appointment details:
   - Select patient (dropdown)
   - Select hospital
   - Doctor/specialist name
   - Appointment date (pick from calendar)
   - Appointment time (select time slot)
   - Reason for visit
   - Optional notes
3. Click **Schedule Appointment**
4. Appointment created

**Appointment Status Options:**
- **Pending:** Awaiting confirmation
- **Confirmed:** Appointment confirmed
- **Completed:** Visit finished
- **Cancelled:** No longer needed

### Viewing Appointment Details

- Click on appointment row
- See full details and history
- View patient information
- See doctor assignment
- Check appointment notes

### Confirming an Appointment

1. Appointment shows as **Pending**
2. Doctor confirms when ready
3. Status changes to **Confirmed**
4. Patient and doctor notified

### Completing an Appointment

1. After visit occurs, click status
2. Status cycles to **Completed**
3. Appointment moved to history
4. Activity logged

### Cancelling an Appointment

1. Click **Delete** button
2. Confirmation appears
3. Click **Confirm**
4. Appointment cancelled
5. Activity logged

### Rescheduling an Appointment

1. Click **Edit** on appointment
2. Change date/time as needed
3. Click **Save Changes**
4. Appointment rescheduled
5. Activity logged

### Viewing Appointment History

1. Completed appointments shown in list
2. Marked with **Completed** status
3. Searchable by date range
4. Displays appointment outcomes

---

## Reports & Analytics

### Accessing Reports

1. Click **Reports** tab in navigation bar
2. View pre-built report templates
3. Generate custom reports

### Dashboard Analytics

**Auto-Generated Metrics:**
- 🏥 Total Hospitals
- 🛏️ Available/Occupied/Maintenance Beds
- 👥 Total Active Patients
- ⏱️ Average Appointment Wait Time
- 📊 Hospital Occupancy Rates
- 📋 Appointment Status Summary

### Generating Custom Reports

1. Click **Generate Report** button
2. Select report type (Occupancy, Appointments, etc.)
3. Choose date range (From/To dates)
4. Select hospitals to include (optional)
5. Click **Generate**
6. Report displays with calculations

### Report Contents

**Occupancy Report Includes:**
- Report date and time
- Hospital names
- Bed status breakdown
- Occupancy percentages
- Trend analysis
- Recommendations

### Exporting Reports

1. Generate report first
2. Click **Export** button
3. Report downloads as text file
4. Save to your computer
5. Open in text editor or email

**Export Format:**
- Plain text (.txt)
- Easy to email
- Compatible with all systems
- Includes all report data

### Printing Reports

1. Click **Print** button
2. System print dialog opens
3. Select printer
4. Print to PDF recommended
5. Save or print to paper

### Report History

- Reports are not automatically saved
- Generate again if needed
- Export to keep records
- No built-in archive (future feature)

---

## Theme & Settings

### Accessing Settings

1. Click **Settings** tab in navigation bar
2. View system configuration
3. Customize experience

### Changing Theme

**Available Themes:**

**Light Theme** (Default)
- White background
- Dark text
- Blue accents
- Good for bright environments

**Dark Theme**
- Dark background
- Light text
- Easier on eyes
- Good for night use

**Blue Theme**
- Healthcare-focused colors
- Professional appearance
- Accessible contrast
- Recommended for hospitals

### How to Change Theme

1. Go to **Settings** tab
2. Under "Theme Selection", choose theme
3. Click **Save Theme**
4. System updates immediately
5. Theme remembers your choice

### User Information

View your current user information:
- Email address
- User role
- Login status
- Last login time

### System Information

**View:**
- CareFlow HMS version
- Browser type and version
- Storage information
- Supported features

### Resetting Theme

1. Go to **Settings**
2. Click **Reset Theme**
3. Reverts to Light theme
4. All customizations cleared

---

## Frequently Asked Questions

### Q: What if I forget my password?

**A:** Currently, use demo credentials or contact your administrator. Password reset feature coming in v2.0.

### Q: Can I use this on my phone?

**A:** Yes! CareFlow HMS is fully responsive. Works on iPhone, Android, tablets, and desktop computers.

### Q: What happens to my data if I close the browser?

**A:** All data is saved automatically. It persists even after closing and reopening the browser.

### Q: Can multiple people use it at the same time?

**A:** Yes, from different browsers/computers. However, data is stored locally, not synced between devices in current version.

### Q: Is my data secure?

**A:** Current version stores data in browser's local storage. For production use, implement backend encryption and HTTPS.

### Q: Can I export all my data?

**A:** Yes, through Reports → Export Report feature. You can export occupancy and appointment data.

### Q: What if I make a mistake?

**A:** Use Edit and Delete functions to correct mistakes. Changes are immediate. No undo feature currently.

### Q: How much data can I store?

**A:** Browser localStorage limit is 5-10 MB. Current system stores approximately 500 KB, supporting thousands of records.

### Q: Does it work offline?

**A:** Yes! All data is stored locally. Works completely offline.

### Q: Can I add my own hospitals before starting?

**A:** Yes! Click Add Hospital and enter your hospital details. Demo data can be cleared if needed.

### Q: How do I clear demo data and start fresh?

**A:** Use browser developer tools (F12) → Application → LocalStorage → Clear All. Or contact administrator.

### Q: Is there a mobile app?

**A:** Not yet. v2.0 will include native mobile apps for iOS and Android.

### Q: Can I backup my data?

**A:** Export reports to save data. Full backup feature coming in v2.0.

### Q: Who can I contact for support?

**A:** See Technical Documentation for troubleshooting guide. Additional support coming in v2.0.

### Q: What browser should I use?

**A:** Chrome, Firefox, Safari, or Edge (latest versions). All work equally well.

### Q: Can I change the colors?

**A:** Yes! Use Settings → Theme Selection to change colors. Choose Light, Dark, or Blue theme.

### Q: Does it sync across devices?

**A:** Not in current version. Each device stores data independently. Cloud sync coming in v2.0.

### Q: Is there an admin panel?

**A:** Yes! Login as admin@careflow.com to access all administrative functions.

### Q: Can I create custom roles?

**A:** Not in v1.0. Custom roles feature coming in v2.0.

### Q: How do I report a bug?

**A:** Check Technical Documentation troubleshooting section. Document the issue and steps to reproduce.

---

## Tips & Best Practices

### General Tips

✓ **Bookmark the page** - Easy access next time
✓ **Use Chrome for best experience** - Optimized for Chrome
✓ **Clear cache occasionally** - Prevents display issues
✓ **Use Strong passwords** - When upgrading to real system
✓ **Regular backups** - Export reports periodically

### Hospital Management Tips

✓ **Keep hospital info current** - Update addresses and contact info
✓ **Use clear naming** - Hospital names should be clear and distinct
✓ **Track occupancy** - Monitor bed utilization rates
✓ **Archive old hospitals** - Delete unused facilities

### Bed Management Tips

✓ **Use consistent numbering** - ICU-101, ICU-102, etc.
✓ **Track maintenance** - Mark beds needing repairs
✓ **Update status promptly** - Keep bed status current
✓ **Plan ahead** - Monitor available beds for planning

### Patient Management Tips

✓ **Complete all information** - Helps with records
✓ **Update status regularly** - Track patient progress
✓ **Keep emergency contact current** - Important for safety
✓ **Use consistent data** - Avoid duplicate entries

### Appointment Management Tips

✓ **Schedule in advance** - Better planning
✓ **Confirm appointments** - Reduce no-shows
✓ **Add notes** - Track special requirements
✓ **Review history** - Learn from patterns

### Report Tips

✓ **Generate regularly** - Track trends
✓ **Export reports** - Keep permanent records
✓ **Review data quality** - Check for accuracy
✓ **Share with team** - Communicate insights

---

## Troubleshooting Guide

See **Technical Documentation** for detailed troubleshooting including:
- Login issues
- Data not saving
- Styling problems
- Performance issues
- Browser compatibility

---

## Keyboard Shortcuts (Future)

Coming in v2.0:
- Ctrl+K - Search
- Ctrl+S - Save
- Ctrl+P - Print
- Ctrl+E - Export
- Escape - Close modals

---

## Accessibility Features

✓ Full keyboard navigation
✓ Screen reader compatible
✓ High contrast colors
✓ Large font sizes available
✓ Touch-friendly on mobile

---

## Getting Help

1. **Read this manual** - Most questions answered here
2. **Check Technical Documentation** - Detailed technical info
3. **Review Troubleshooting** - Common issues and solutions
4. **Watch tooltips** - Hover over elements for help
5. **Contact administrator** - For account or access issues

---

**CareFlow HMS v1.0 - User Manual**
*Last Updated: January 30, 2026*
*For technical support, refer to Technical Documentation*
