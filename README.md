# React Auth + Protected Routes + LocalStorage

## Setup

1. **Clone & install**
   ```bash
   npm install
   ```

2. **Create Firebase project**
   - Go to [Firebase Console](https://console.firebase.google.com)
   - Create a new project → Add web app → Copy config
   - Enable **Authentication → Google** sign-in method

3. **Add environment variables**
   ```bash
   cp .env.example .env
   # Fill in your Firebase values
   ```

4. **Run**
   ```bash
   npm run dev
   ```

## What's built

| Feature | Details |
|---|---|
| Google Auth | Firebase Authentication with popup |
| Protected Route | `/dashboard` redirects to `/` if not logged in |
| LocalStorage TTL | User data auto-clears after 24 hours |
| Session restore | On refresh, checks TTL before restoring session |
| Logout | Clears localStorage + signs out from Firebase |

## TTL explained (for your Loom)

TTL = Time To Live. It's a timestamp set when the user logs in that marks when the stored data should be considered expired. On every page load, we compare `Date.now()` against `expiresAt`. If expired → clear storage and treat the user as logged out. This prevents stale sessions from persisting indefinitely without needing a server.

## LocalStorage structure

```json
{
  "name": "Katha Pawale",
  "email": "katha@example.com",
  "uid": "firebase_uid",
  "photo": "https://...",
  "expiresAt": 1718000000000
}
```
