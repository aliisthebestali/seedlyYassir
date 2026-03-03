# Seedly Authentication System

## Overview
The authentication system uses Supabase with email confirmation flow. Users sign up, confirm their email, and then login.

## Authentication Flow

### Sign-Up Flow
1. User enters email and password on `/auth/sign-up`
2. `signUp()` is called with redirect to `/auth/callback`
3. Supabase sends confirmation email to user
4. User is redirected to `/auth/sign-up-success` page
5. User clicks link in email
6. Email link redirects to `/auth/callback?code=...`
7. Callback route exchanges code for session
8. User is redirected to `/dashboard`

### Login Flow
1. User enters email and password on `/auth/login`
2. `signInWithPassword()` is called
3. User is redirected directly to `/dashboard`

### Forgot Password Flow
1. User clicks "Forgot password?" on login page
2. User enters email address
3. `resetPasswordForEmail()` is called with redirect to `/auth/callback?type=recovery`
4. Supabase sends password reset email
5. User clicks link in email
6. Email link redirects to `/auth/callback?code=...&type=recovery`
7. Callback route exchanges code and redirects to `/auth/reset-password`
8. User enters new password
9. `updateUser()` is called
10. User is redirected to login

## Key Files

- `/app/auth/login/page.tsx` - Login page with forgot password
- `/app/auth/sign-up/page.tsx` - Sign-up page
- `/app/auth/sign-up-success/page.tsx` - Post-signup confirmation page
- `/app/auth/reset-password/page.tsx` - Password reset form
- `/app/auth/callback/route.ts` - OAuth callback handler
- `/middleware.ts` - Session management and route protection
- `/lib/supabase/client.ts` - Browser client setup
- `/lib/supabase/proxy.ts` - Server client setup
- `/lib/supabase/server.ts` - Server-side client

## Environment Variables Required

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_JWT_SECRET=your_jwt_secret
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## Supabase Configuration

### Email Templates
You need to configure email templates in Supabase for:
1. **Confirmation email** - Sent after signup
2. **Password recovery email** - Sent when user requests password reset

Both should include the confirmation/recovery link with the code parameter.

### Redirect URLs
In Supabase dashboard, add to Auth > URL Configuration:
- `http://localhost:3000/auth/callback` (development)
- `https://yourdomain.com/auth/callback` (production)

## Testing the Auth Flow

### Sign-Up
1. Go to `/auth/sign-up`
2. Enter email and password
3. Click "Sign up"
4. Should be redirected to `/auth/sign-up-success`
5. Check email for confirmation link
6. Click link - should be redirected to `/dashboard`

### Login
1. Go to `/auth/login`
2. Enter email and password
3. Click "Login"
4. Should be redirected to `/dashboard`

### Forgot Password
1. On `/auth/login`, click "Forgot password?"
2. Enter email
3. Click "Send Reset Link"
4. Check email for reset link
5. Click link - should be redirected to `/auth/reset-password`
6. Enter new password and confirm
7. Click "Reset Password"
8. Should be redirected to `/auth/login`

## Common Issues

### "You can't access this website localhost"
- **Cause**: Redirect URL doesn't match Supabase configuration
- **Fix**: Add `http://localhost:3000/auth/callback` to Supabase URL Configuration

### Email not received
- **Cause**: Email templates not configured in Supabase
- **Fix**: Go to Supabase > Auth > Email Templates and ensure both are enabled

### "Invalid or expired reset link"
- **Cause**: Link expired (valid for 24 hours) or code invalid
- **Fix**: Request a new password reset

### Getting logged out randomly
- **Cause**: Session cookies not being set properly
- **Fix**: Check middleware is configured and cookies are enabled

## Security Notes

- Passwords are hashed by Supabase (bcrypt)
- Session tokens expire after inactivity
- Email confirmation required before login
- Password reset links valid for 24 hours
- All auth endpoints are protected by CORS
