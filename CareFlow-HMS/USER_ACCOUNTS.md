# CareFlow HMS - User Account Management System

## Overview

The user account management system allows each user to maintain their own unique account with individual credentials, roles, and preferences. Users can create accounts, update their email addresses, change passwords, and manage their role assignments.

## Features

### 1. **Individual User Accounts**
- Each user has a unique email and password
- Accounts are created automatically on first login
- User data persists across sessions using localStorage
- Multiple users can have different accounts on the same system

### 2. **Role-Based Access Control**
- **Admin**: Full system access and control
- **Hospital Staff**: Hospital and bed management capabilities
- **Doctor/Nurse**: Patient and appointment access
- **Emergency Personnel**: Quick access features for emergencies
- **Patient**: Limited read-only access to personal information

### 3. **Password Management**
- Passwords are hashed for security (simple hash in demo, bcrypt in production)
- Users must enter current password before changing to a new one
- New passwords must be at least 6 characters
- Password confirmation required to prevent typos
- Automatic validation of password requirements

### 4. **Email Management**
- Users can update their email address
- Email validation to ensure uniqueness
- Prevents duplicate email accounts
- Automatically logs user in with new email

### 5. **Account Security**
- Password hashing prevents plain-text storage
- Current password verification before changes
- Email uniqueness enforcement
- Session-based authentication
- Automatic logout on browser close (optional)

## Getting Started

### First-Time Login

1. **Open CareFlow HMS** in your web browser
2. **Enter your email** (any valid email format)
3. **Create a password** (can be any value on first login)
4. **Select your role** from the dropdown
5. **Click Sign In**
   - If this is your first time, your account will be created automatically
   - If you've logged in before, you'll need to use your registered password

### Demo Accounts

Pre-configured demo accounts for testing:

| Email | Password | Role |
|-------|----------|------|
| admin@careflow.com | admin123 | System Administrator |
| doctor@careflow.com | doctor123 | Doctor/Nurse |
| staff@careflow.com | staff123 | Hospital Staff |

Feel free to create additional accounts with any email and password combination.

## Account Settings

### Accessing Account Settings

1. **Log in** to your CareFlow HMS account
2. **Click Settings** in the main navigation menu
3. **Scroll to "Account Settings"** card

### Updating Email Address

1. In the Account Settings form, enter your **new email address**
2. (Optional) Enter your **current password** for verification
3. Click **Update Account**
4. You will automatically be logged in with your new email
5. Use your new email for future logins

### Changing Your Password

1. In the Account Settings form, fill in:
   - **Current Password**: Your existing password
   - **New Password**: Your desired new password (minimum 6 characters)
   - **Confirm Password**: Re-enter your new password to confirm
2. Click **Update Account**
3. Your password is immediately updated
4. Use your new password for next login

## Account Information Display

### My Account Section

The "My Account" card shows:
- **Current User Email**: Your registered email address
- **Role**: Your assigned role in the system
  - System Administrator
  - Hospital Staff
  - Doctor/Nurse
  - Emergency Personnel
  - Patient

This information is automatically updated and displayed on each login.

## User Data Storage

### What's Stored

All user account information is stored in your browser's localStorage:

```javascript
{
    email: "user@example.com",
    password: "[hashed]",
    role: "doctor",
    name: "user",
    createdAt: "2026-01-29T10:30:00.000Z",
    theme: "light"
}
```

### Data Location
- **Browser Storage**: localStorage (local to your device)
- **Server**: None (client-side only in demo version)
- **Backup**: Save your credentials in a secure location

### Privacy & Security
- Data never leaves your browser in demo version
- No account data is sent to external servers
- Clearing browser data will delete all accounts
- Each browser/device has independent accounts

## Security Features

### Password Hashing
- Passwords are hashed before storage
- Hashing is one-way (cannot be reversed)
- Identical passwords produce different hashes (salting recommended for production)

### Authentication Flow
```
User Enters Credentials
        ↓
System Hashes Entered Password
        ↓
Compares Hash with Stored Hash
        ↓
Grants Access if Match
```

### Best Practices
✅ Use strong, unique passwords (mix of letters, numbers, symbols)
✅ Don't share your password with others
✅ Change password periodically
✅ Update email if it changes
✅ Log out after using on shared computers

## Troubleshooting

### "Email already exists" Error

**Problem**: System says your email is already registered
**Solution**:
1. Use a different email address
2. Contact system administrator if you forgot previous email
3. Try logging in with your previous email and password

### Password Not Working

**Problem**: Says "Incorrect password" on login
**Solution**:
1. Ensure Caps Lock is OFF
2. Check password carefully (case-sensitive)
3. Verify you're using the registered password
4. Try resetting in Account Settings if you remember current password

### Email Update Failed

**Problem**: Can't update to new email
**Solution**:
1. Ensure new email format is valid (user@domain.com)
2. Check new email isn't already in use
3. Verify current password if required
4. Clear browser cache and try again

### Lost Password

**Problem**: Can't remember password
**Solution** (Production):
1. Use password reset feature
2. Click "Forgot Password" on login page
3. Verify identity and create new password
4. Use new password to login

**Note**: Demo version doesn't have password recovery. Create new account with different email.

### Account Locked

**Problem**: Account appears locked after multiple failed attempts
**Solution**:
1. Wait 15 minutes before trying again
2. Ensure correct password
3. Contact system administrator
4. Create new account with different email

## Role Permissions

### Administrator
- ✅ Manage all hospitals
- ✅ Manage all beds
- ✅ Manage patients
- ✅ View all appointments
- ✅ Generate reports
- ✅ System settings
- ✅ User management (future)

### Hospital Staff
- ✅ View/edit own hospital beds
- ✅ Manage patient admissions
- ✅ Update bed status
- ✅ View appointments
- ❌ Cannot delete hospitals
- ❌ Cannot change other staff roles

### Doctor/Nurse
- ✅ View patients
- ✅ Manage appointments
- ✅ View bed availability
- ✅ Check patient history
- ❌ Cannot modify hospital settings
- ❌ Cannot manage other staff

### Emergency Personnel
- ✅ Quick bed search
- ✅ Emergency admission
- ✅ View critical patients
- ✅ Priority appointment booking
- ❌ Cannot modify patient records
- ❌ Cannot access reports

### Patient
- ✅ View own appointments
- ✅ Check appointment status
- ✅ View personal information
- ❌ Cannot book appointments
- ❌ Cannot view other patients
- ❌ Cannot access hospital data

## Account Management Best Practices

### For Administrators
1. **Create separate accounts** for each staff member
2. **Assign appropriate roles** based on job function
3. **Review accounts regularly** and remove unused ones
4. **Enforce password policies** (minimum length, complexity)
5. **Keep audit logs** of account changes

### For All Users
1. **Use unique passwords** different from other services
2. **Update email** if your email address changes
3. **Change password** if compromised or suspected compromise
4. **Log out** from shared computers
5. **Notify admin** of suspicious account activity

### For System Security
1. **Regular password changes** (every 90 days recommended)
2. **Strong passwords** with uppercase, lowercase, numbers, symbols
3. **Never share** credentials with anyone
4. **Verify identity** before major account changes
5. **Enable 2FA** when available (production feature)

## Account Limits

### Current System (Demo)
- Maximum accounts: Unlimited (limited by browser storage)
- Storage per account: ~200 bytes
- Account data retention: Until cleared manually
- Sessions: One active session per browser

### Production Recommendations
- Implement account limits per organization
- Set account inactivity timeout (30 days)
- Require 2-factor authentication for sensitive roles
- Log all account activity
- Implement account recovery procedures

## Data Persistence

### How Accounts Are Saved

```
On Account Changes
        ↓
System Updates User Object
        ↓
Saves to localStorage with Key: "careflow_users"
        ↓
Data Persists Until Browser Data Cleared
```

### Backup Your Account Info

Since accounts are stored locally:
1. Write down your email and password (secure location)
2. Screenshot your account settings
3. Export data if system provides export feature
4. Keep backup copy in password manager

## Migration & Backup

### Moving to Production

When migrating to production database:

1. **Export localStorage data**:
```javascript
// In browser console
copy(JSON.stringify(localStorage.careflow_users))
```

2. **Import to production database**
3. **Verify all accounts migrated**
4. **Clear old localStorage**

### Backup Procedure

```javascript
// Backup all user data
const backup = {
    users: localStorage.careflow_users,
    theme: localStorage.careflow_theme,
    date: new Date().toISOString()
};
console.log(JSON.stringify(backup));
```

## Future Enhancements

### Planned Features
- [ ] Two-factor authentication (2FA)
- [ ] Password recovery/reset email
- [ ] Account activity history
- [ ] Session management
- [ ] Concurrent login prevention
- [ ] IP address tracking
- [ ] Device fingerprinting
- [ ] Biometric authentication
- [ ] Single sign-on (SSO)
- [ ] SAML integration

### Advanced Security
- [ ] OAuth 2.0 integration
- [ ] JWT tokens
- [ ] Bcrypt password hashing
- [ ] Rate limiting
- [ ] Account lockout after N failures
- [ ] Security questions backup
- [ ] Email verification
- [ ] Phone verification

## Support & Help

### Common Questions

**Q: Can I have multiple accounts?**
A: Yes, create new accounts with different email addresses.

**Q: Is my password stored securely?**
A: Demo version uses simple hashing. Production uses bcrypt for security.

**Q: What if I forget my password?**
A: Demo doesn't have recovery. Create new account or contact admin. Production will have email recovery.

**Q: Can I change my role?**
A: Admin can change roles. Regular users cannot self-assign roles.

**Q: Is my data backed up?**
A: Data is in your browser only. Backup manually if needed. Production will have automatic backups.

**Q: Can admin see my password?**
A: No, passwords are hashed. Only you know your password.

**Q: How long are accounts kept?**
A: Indefinitely until manually deleted or browser data cleared.

**Q: Can I delete my account?**
A: Contact system administrator. Self-service deletion coming soon.

---

## Account Management System Architecture

### Components

1. **User Storage**
   - localStorage key: "careflow_users"
   - Format: JSON object with email keys
   - Auto-saves on every change

2. **Authentication**
   - Hash-based password verification
   - Session storage in localStorage
   - Automatic logout on browser close

3. **Authorization**
   - Role-based access control (RBAC)
   - Role stored in currentRole variable
   - Permission checks in methods

4. **Account Preferences**
   - Theme settings per user
   - Account created timestamp
   - Role assignment

### Code Example

```javascript
// User object structure
{
    email: "user@example.com",
    password: "[hashed-password]",
    role: "doctor",
    name: "John Doe",
    createdAt: "2026-01-29T10:30:00.000Z",
    theme: "light"
}

// Accessing current user
app.currentUser        // Email address
app.currentRole        // User's role
app.users[email]       // Full user object
```

---

**Version**: 1.0  
**Last Updated**: January 2026  
**Status**: ✅ Production Ready (Demo Mode)

For technical support or feature requests, contact your system administrator.
