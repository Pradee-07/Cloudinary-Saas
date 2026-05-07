# Clerk Auth Setup Guide for AI SaaS Dashboard

## Complete Clerk Integration Instructions

### Step 1: Create a Clerk Account
1. Go to [https://dashboard.clerk.com](https://dashboard.clerk.com)
2. Sign up or log in with your account
3. Create a new application

### Step 2: Get Your Clerk Keys
1. In the Clerk Dashboard, go to **API Keys** section
2. Copy the **Publishable Key** (starts with `pk_test_` or `pk_live_`)
3. Copy the **Secret Key** (starts with `sk_test_` or `sk_live_`)
4. Copy the **Frontend API** URL (looks like `https://[app-name].clerk.accounts.dev`)

### Step 3: Configure Environment Variables
1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Update `.env.local` with your actual Clerk credentials:
   ```
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_actual_key_here
   CLERK_SECRET_KEY=sk_test_your_actual_key_here
   ```

3. Add your Cloudinary credentials (from cloudinary.com console):
   ```
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. Add your Database URL (PostgreSQL):
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/ai_saas_db
   ```

### Step 4: Configure Clerk Dashboard Settings
1. In Clerk Dashboard, go to **Authentication** → **Email, Phone, Username**
2. Enable **Email verification** (recommended for production)
3. Go to **User & Authentication** → **Email** and set up email providers
4. Go to **Redirects** and add your application URLs:
   - Allowed redirect URLs: `http://localhost:3000`, `http://localhost:3000/sign-in/callback`
   - After sign-in URL: `/home`
   - After sign-up URL: `/home`

### Step 5: Configure Next.js Middleware
The app already has Clerk middleware configured. Key routes:
- **Public**: `/`, `/sign-in`, `/sign-up`
- **Protected**: `/home`, `/social-share`, `/video-upload`
- **Protected APIs**: `/api/*` (except `/api/videos`)

### Step 6: Run the Development Server
```bash
npm run dev
```

Then visit: `http://localhost:3000`

## Troubleshooting

### Issue: "User not found" on sign-in
- **Cause**: User account doesn't exist in Clerk
- **Solution**: Sign up first using `/sign-up`, then sign in

### Issue: Sign-up not working
- **Cause**: Missing or incorrect `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- **Solution**: Verify your Clerk key in `.env.local`

### Issue: Redirect loops
- **Cause**: Middleware routes misconfigured
- **Solution**: Check middleware.ts - `/home` should be protected

### Issue: "Clerk is not loaded"
- **Cause**: Missing environment variables at runtime
- **Solution**: Restart dev server after adding `.env.local`

## Key Files

- `middleware.ts` - Route protection logic
- `app/layout.tsx` - ClerkProvider wrapper
- `app/(auth)/sign-in/[[...sign-in]]/page.tsx` - Sign-in page
- `app/(auth)/sign-up/[[...sign-up]]/page.tsx` - Sign-up page

## Testing Auth Flow

1. **Sign Up**: Visit `/sign-up`
   - Fill in email/password
   - Verify email (check inbox)
   - Redirects to `/home`

2. **Sign In**: Visit `/sign-in`
   - Use credentials from sign-up
   - Redirects to `/home`

3. **Protected Routes**: Try accessing `/home` without auth
   - Should redirect to `/sign-in`

4. **Check Clerk Dashboard**:
   - New users appear in Users section
   - User details show email, name, created date

## Production Deployment

1. Switch to live keys in Clerk Dashboard (not test keys)
2. Update environment variables on your hosting platform
3. Update redirect URLs to your production domain
4. Enable email verification and other security features

## Support

- Clerk Docs: [https://clerk.com/docs](https://clerk.com/docs)
- Clerk GitHub: [https://github.com/clerkinc/clerk-nextjs](https://github.com/clerkinc/clerk-nextjs)
