# Firebase Admin Setup

The private dashboard lives at `/admin`.

During setup, `/admin` also accepts the temporary access code `MORNING`. That mode stores gallery and notice changes in the current browser only, so it is useful for testing the admin UI before Firebase is connected but it is not a production CMS. Remove it before handing the site over publicly.

## Firebase services

Enable these in the Firebase console:

- Authentication: Google provider
- Firestore Database

Firebase Storage is optional. This project can use Supabase Storage for uploaded notice and gallery images when `VITE_USE_SUPABASE_STORAGE=true`.

Add your Vercel domains to Firebase Authentication > Settings > Authorized domains.

## Environment variables

Set these in Vercel and in a local `.env` file when developing:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_ADMIN_EMAILS=tejsinghsaud55@gmail.com
VITE_USE_SUPABASE_STORAGE=true
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_STORAGE_BUCKET=school-images
```

`VITE_FIREBASE_ADMIN_EMAILS` controls who can enter the admin panel in the UI.

## Security rules

Update both `firestore.rules` and `storage.rules` before publishing them:

```js
request.auth.token.email in [
  "tejsinghsaud55@gmail.com"
]
```

Then publish the rules from Firebase.

Public users can read `gallery` and `notices`. Only admin emails can create, edit, or delete content.

## Supabase Storage

Create a public bucket named `school-images`. The app uploads images through `/api/upload-image`, which verifies the Firebase Google admin token before using the server-only Supabase service role key. Do not expose `SUPABASE_SERVICE_ROLE_KEY` in client-side code.
