# Supa Picks - Vercel Deployment Checklist

## ✅ Pre-Deployment Checklist

### Local Setup
- [x] Supabase URL configured: `https://dvrrgfrclkxoseioywek.supabase.co`
- [x] Supabase anon key configured
- [x] Gemini API key configured
- [x] Internal API key configured
- [ ] Supabase service role key obtained (from Supabase dashboard)
- [ ] NEXTAUTH_SECRET generated

### Vercel Account
- [ ] Vercel account created at [vercel.com](https://vercel.com)
- [ ] Vercel CLI installed: `npm install -g vercel`
- [ ] Logged into Vercel: `vercel login`

### Stripe Setup (Optional - Can be done later)
- [ ] Stripe account created
- [ ] Monthly product created ($18/month)
- [ ] Yearly product created ($188/year)
- [ ] Stripe publishable key obtained
- [ ] Stripe secret key obtained
- [ ] Webhook endpoint configured
- [ ] Webhook secret obtained

## 🚀 Deployment Steps

### Step 1: Get Missing Supabase Key
```
1. Go to: https://supabase.com
2. Select project: dvrrgfrclkxoseioywek
3. Settings → API
4. Copy "service_role" secret key
```

### Step 2: Generate NEXTAUTH_SECRET
Run in PowerShell:
```powershell
[Convert]::ToBase64String((1..32|%{Get-Random -Max 256}))
```

### Step 3: Deploy to Vercel
```bash
cd winpicks-web
vercel --prod
```

### Step 4: Add Environment Variables in Vercel

Go to: [Vercel Dashboard](https://vercel.com/dashboard) → Your Project → Settings → Environment Variables

Add these variables (select Production, Preview, and Development for each):

#### Required Variables

| Variable | Value | Where to Get |
|----------|-------|--------------|
| `NEXT_PUBLIC_APP_URL` | `https://[your-project].vercel.app` | From Vercel deployment |
| `NEXT_PUBLIC_APP_NAME` | `Supa Picks` | Hardcoded |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://dvrrgfrclkxoseioywek.supabase.co` | ✅ Already have |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOiJ...` | ✅ Already have (from local.properties) |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbGciOiJ...` | Supabase Dashboard → Settings → API |
| `NEXTAUTH_URL` | `https://[your-project].vercel.app` | Same as APP_URL |
| `NEXTAUTH_SECRET` | Generated string | Generate with PowerShell command above |
| `GEMINI_API_KEY` | `AIzaSyByck53qk39Ittw4ZBMFasSoROUPvYqzkE` | ✅ Already have |
| `WINPICKS_INTERNAL_API_KEY` | `7d4lf7c7e210b981a7e5501d5b0067ecc27ac2b0952476a216292b6ed25e53eb` | ✅ Already have |
| `NODE_ENV` | `production` | Hardcoded |

#### Stripe Variables (Add when you set up Stripe)

| Variable | Value | Where to Get |
|----------|-------|--------------|
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_live_xxx` or `pk_test_xxx` | Stripe Dashboard → Developers → API Keys |
| `STRIPE_SECRET_KEY` | `sk_live_xxx` or `sk_test_xxx` | Stripe Dashboard → Developers → API Keys |
| `STRIPE_WEBHOOK_SECRET` | `whsec_xxx` | Stripe Dashboard → Developers → Webhooks |
| `STRIPE_PRICE_ID_MONTHLY` | `price_xxx` | Stripe Dashboard → Products → Monthly Product |
| `STRIPE_PRICE_ID_YEARLY` | `price_xxx` | Stripe Dashboard → Products → Yearly Product |

### Step 5: Redeploy
```bash
vercel --prod
```

### Step 6: Update Android App
Update `local.properties`:
```properties
WINPICKS_API_BASE_URL=https://[your-project].vercel.app
```

## 🧪 Testing Checklist

### Basic Functionality
- [ ] Website loads at Vercel URL
- [ ] Sign up works
- [ ] Email verification works
- [ ] Login works
- [ ] Free picks load (should show 3 picks)
- [ ] Pick cards display correctly
- [ ] Performance page loads

### Stripe Integration (If Configured)
- [ ] Pricing page loads
- [ ] Stripe checkout opens
- [ ] Test payment succeeds (card: 4242 4242 4242 4242)
- [ ] Subscription activates
- [ ] Premium picks unlock
- [ ] Billing portal accessible

### Android App Integration
- [ ] Android app connects to Vercel API
- [ ] Picks load in Android app
- [ ] Authentication works from Android app

## 📝 Post-Deployment Tasks

### Immediate
- [ ] Save your Vercel URL
- [ ] Update `NEXT_PUBLIC_APP_URL` in Vercel environment variables
- [ ] Update `NEXTAUTH_URL` in Vercel environment variables
- [ ] Redeploy after URL updates

### Stripe Configuration (When Ready)
- [ ] Update Stripe webhook URL to: `https://[your-project].vercel.app/api/stripe/webhook`
- [ ] Test webhook delivery in Stripe dashboard
- [ ] Verify subscription events update database

### Optional
- [ ] Set up custom domain in Vercel
- [ ] Update environment variables with custom domain
- [ ] Enable Vercel Analytics
- [ ] Set up error monitoring (Sentry)

## 🚨 Common Issues & Solutions

### Build Fails
**Problem**: TypeScript or build errors
**Solution**: 
```bash
cd winpicks-web
npm run build
# Fix any errors shown
```

### Environment Variables Not Working
**Problem**: Variables not loading in app
**Solution**: 
1. Check spelling in Vercel dashboard
2. Ensure public variables have `NEXT_PUBLIC_` prefix
3. Redeploy after adding variables

### Authentication Not Working
**Problem**: Can't sign up or login
**Solution**:
1. Verify `NEXTAUTH_URL` matches Vercel URL
2. Check `NEXTAUTH_SECRET` is set
3. Verify Supabase keys are correct

### Picks Not Loading
**Problem**: No picks showing
**Solution**:
1. Check `GEMINI_API_KEY` is set correctly
2. Verify Supabase connection
3. Check Vercel function logs for errors

### Android App Can't Connect
**Problem**: Android app shows connection errors
**Solution**:
1. Verify `WINPICKS_API_BASE_URL` in `local.properties`
2. Ensure `WINPICKS_INTERNAL_API_KEY` matches Vercel
3. Check CORS headers (already configured in `vercel.json`)

## 📞 Quick Commands

### Deploy
```bash
cd winpicks-web
vercel --prod
```

### View Logs
```bash
vercel logs
```

### Check Deployment Status
```bash
vercel ls
```

### Environment Variables
```bash
vercel env ls
```

## 🎯 Success Criteria

Your deployment is successful when:
- ✅ Website loads at Vercel URL
- ✅ Users can sign up and login
- ✅ Free picks are visible (3 picks)
- ✅ Performance page shows stats
- ✅ Dashboard displays user info
- ✅ Android app can connect to API
- ✅ (Optional) Stripe checkout works
- ✅ (Optional) Subscriptions activate correctly

## 📚 Useful Links

- [Vercel Dashboard](https://vercel.com/dashboard)
- [Supabase Dashboard](https://supabase.com/dashboard/project/dvrrgfrclkxoseioywek)
- [Stripe Dashboard](https://dashboard.stripe.com)
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)

---

**Last Updated**: December 31, 2025
**Status**: Ready for deployment ✅
