# 🚀 Supa Picks - Quick Deploy to Vercel (5 Minutes)

## What You Already Have ✅
- Supabase project URL
- Supabase anon key
- Gemini API key
- Internal API key

## What You Need 📋
1. **Supabase Service Role Key** (2 mins)
   - Go to [supabase.com](https://supabase.com) → Your Project → Settings → API
   - Copy the `service_role` secret key

2. **NEXTAUTH_SECRET** (1 min)
   - Run in PowerShell:
   ```powershell
   [Convert]::ToBase64String((1..32|%{Get-Random -Max 256}))
   ```
   - Copy the output

3. **Vercel Account** (2 mins if new)
   - Sign up at [vercel.com](https://vercel.com)

## Deploy Now! 🎯

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Navigate and Deploy
```bash
cd winpicks-web
vercel --prod
```

During setup, answer:
- **Set up and deploy?** → Yes
- **Link to existing project?** → No
- **Project name?** → supa-picks (or your choice)
- **Directory?** → `./`

You'll get a URL like: `https://supa-picks.vercel.app`

### 4. Add Environment Variables

Go to [Vercel Dashboard](https://vercel.com/dashboard) → Your Project → Settings → Environment Variables

**Copy-paste these** (update the bracketed values):

```
NEXT_PUBLIC_APP_URL=[your-vercel-url]
NEXT_PUBLIC_APP_NAME=Supa Picks
NEXT_PUBLIC_SUPABASE_URL=https://dvrrgfrclkxoseioywek.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2cnJnZnJjbGt4b3NlaW95d2VrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYyNTcwNjgsImV4cCI6MjA4MTgzMzA2OH0.k9uz6MxPJLlIZznsWzR665D5IfFUNEIhXy3w8eCXzjc
SUPABASE_SERVICE_ROLE_KEY=[from-step-2-above]
NEXTAUTH_URL=[your-vercel-url]
NEXTAUTH_SECRET=[from-step-2-above]
GEMINI_API_KEY=AIzaSyByck53qk39Ittw4ZBMFasSoROUPvYqzkE
WINPICKS_INTERNAL_API_KEY=7d4lf7c7e210b981a7e5501d5b0067ecc27ac2b0952476a216292b6ed25e53eb
NODE_ENV=production
```

For each variable:
1. Click **Add New**
2. Enter name and value
3. Select **Production**, **Preview**, **Development**
4. Click **Save**

### 5. Redeploy
```bash
vercel --prod
```

### 6. Test It!
Visit your Vercel URL:
- Sign up with email
- View free picks
- Check performance page

### 7. Update Android App
Edit `local.properties`:
```properties
WINPICKS_API_BASE_URL=https://[your-vercel-url]
```

## Done! 🎉

Your app is now live at: `https://[your-vercel-url]`

## Stripe (Optional - Add Later)

When you want to add payments:
1. Create Stripe account
2. Create products ($18/mo, $188/yr)
3. Add 5 Stripe variables to Vercel
4. Configure webhook
5. Redeploy

See `VERCEL_SETUP.md` for detailed Stripe instructions.

## Need Help? 🆘

- **Build fails**: Run `npm run build` locally to see errors
- **Environment variables**: Check spelling and redeploy
- **Authentication issues**: Verify `NEXTAUTH_URL` matches Vercel URL
- **Detailed guide**: See `VERCEL_SETUP.md`

## Next Steps

1. ✅ Test website at Vercel URL
2. ✅ Test Android app connection
3. ⏳ Set up Stripe for payments (optional)
4. ⏳ Add custom domain (optional)
5. ⏳ Enable Vercel Analytics (optional)
