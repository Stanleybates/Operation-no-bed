# CareFlow HMS - User Account Management Quick Start

## Creating Your Account

### Step 1: Open the Application
Open `index.html` in your web browser

### Step 2: Enter Your Details
- **Email**: Any email address (or use demo accounts below)
- **Password**: Any password (minimum 6 characters recommended)
- **Role**: Select your role from the dropdown

### Step 3: Click Sign In
- If first time: Account created automatically
- If existing: Authenticates with stored password

### Demo Accounts

Ready-to-use demo accounts:

```
Account 1 (Administrator)
Email:    admin@careflow.com
Password: admin123
Role:     Administrator

Account 2 (Doctor)
Email:    doctor@careflow.com
Password: doctor123
Role:     Doctor

Account 3 (Staff)
Email:    staff@careflow.com
Password: staff123
Role:     Hospital Staff
```

## Managing Your Account

### Update Email
1. Go to **Settings** → **Account Settings**
2. Enter new email in the email field
3. Enter current password
4. Click **Update Account**
5. You're now logged in with new email

### Change Password
1. Go to **Settings** → **Account Settings**
2. Fill in:
   - Current Password
   - New Password (min 6 chars)
   - Confirm Password
3. Click **Update Account**
4. Next login: use new password

### View Account Info
1. Go to **Settings** → **My Account**
2. See your email and current role

## Roles & Permissions

| Role | Access |
|------|--------|
| **Administrator** | Full system access |
| **Hospital Staff** | Manage hospitals & beds |
| **Doctor/Nurse** | Manage patients & appointments |
| **Emergency** | Quick emergency features |
| **Patient** | View own information |

## Troubleshooting

### Can't Log In
- Check email and password are correct
- Ensure Caps Lock is OFF
- Try demo account to verify system works
- Create new account with different email

### Password Not Working
- Verify you entered correct password
- Remember passwords are case-sensitive
- Try recovering password if available
- Create new account as fallback

### Can't Update Email
- Ensure new email format is valid
- Check email isn't already in use
- Verify you entered current password
- Clear browser cache and try again

## Security Tips

✅ **DO:**
- Use strong passwords (mix of letters, numbers, symbols)
- Change password if compromised
- Log out from shared computers
- Update email if it changes
- Remember your credentials

❌ **DON'T:**
- Share your password with anyone
- Write password where others can see
- Use same password as other services
- Log in on public WiFi without VPN
- Leave logged-in computer unattended

## Quick Commands (Browser Console)

Open browser console (F12) to:

```javascript
// Check current user
console.log(app.currentUser);

// Check current role
console.log(app.currentRole);

// View all users
console.log(app.users);

// Check if email exists
console.log(app.users['email@example.com']);

// Manually change role (admin only)
app.currentRole = 'admin';
localStorage.setItem('careflow_role', 'admin');
```

## Default Behavior

- **Auto-Login**: If logged in before, system remembers you
- **Auto-Logout**: Close browser to log out
- **Account Storage**: Saved in your browser (localStorage)
- **Multi-Account**: Create multiple accounts with different emails
- **Role Assignment**: Select on login or admin can assign

## Next Steps

1. **Create Account**: Use a new email or demo account
2. **Explore Settings**: Check My Account and Theme options
3. **Update Profile**: Change password/email as needed
4. **Set Preferences**: Choose your theme and appearance
5. **Use System**: Navigate to dashboard and start using CareFlow

---

**For detailed information**, see USER_ACCOUNTS.md
