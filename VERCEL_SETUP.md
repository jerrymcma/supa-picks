# Supa Picks - Vercel Deployment Guide

This guide will walk you through deploying Supa Picks to Vercel with your existing Supabase configuration.

## ✅ What You Already Have

Based on your `local.properties`, you already have:
- ✅ Supabase project URL: `https://dvrrgfrclkxoseioywek.supabase.co`
- ✅ Supabase anon key
- ✅ Internal API key for Android app
- ✅ Gemini API key (in `.env.local`)

## 🚀 Quick Start - Deploy to Vercel in 10 Minutes

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Navigate to Your Web Project

```bash
cd winpicks-web
```

### Step 3: Login to Vercel

```bash
vercel login
```

This will open your browser to authenticate.

### Step 4: Prepare Environment Variables

You need to set up these environment variables in Vercel. Create a file called `vercel-env-setup.txt` (don't commit this!) with your values:

```bash
# App Configuration
NEXT_PUBLIC_APP_URL=https://your-project-name.vercel.app
NEXT_PUBLIC_APP_NAME=Supa Picks

# Supabase (YOU ALREADY HAVE THESE)
NEXT_PUBLIC_SUPABASE_URL=https://dvrrgfrclkxoseioywek.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2cnJnZnJjbGt4b3NlaW95d2VrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYyNTcwNjgsImV4cCI6MjA4MTgzMzA2OH0.k9uz6MxPJLlIZznsWzR665D5IfFUNEIhXy3w8eCXzjc
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY

# NextAuth (Generate a new secret)
NEXTAUTH_URL=https://your-project-name.vercel.app
NEXTAUTH_SECRET=YOUR_NEXTAUTH_SECRET

# Stripe (Set these up if you haven't)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_or_pk_live_xxx
STRIPE_SECRET_KEY=sk_test_or_sk_live_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_PRICE_ID_MONTHLY=price_xxx
STRIPE_PRICE_ID_YEARLY=price_xxx

# Gemini AI (YOU ALREADY HAVE THIS)
GEMINI_API_KEY=AIzaSyByck53qk39Ittw4ZBMFasSoROUPvYqzkE

# Internal API Key (YOU ALREADY HAVE THIS)
WINPICKS_INTERNAL_API_KEY=7d4lf7c7e210b981a7e5501d5b0067ecc27ac2b0952476a216292b6ed25e53eb

# Environment
NODE_ENV=production
```

### Step 5: Deploy to Vercel

```bash
vercel --prod
```

During the first deploy, Vercel will ask:
1. **Set up and deploy?** → Yes
2. **Which scope?** → Select your account
3. **Link to existing project?** → No (first time)
4. **What's your project's name?** → `supa-picks` (or your preferred name)
5. **In which directory is your code located?** → `./` (current directory)

After the deploy completes, you'll get a URL like: `https://supa-picks.vercel.app`

### Step 6: Add Environment Variables via Vercel Dashboard

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click on your newly created project
3. Go to **Settings** → **Environment Variables**
4. Add each variable from Step 4 above:
   - Click **Add New**
   - Enter the key name (e.g., `NEXT_PUBLIC_SUPABASE_URL`)
   - Enter the value
   - Select **Production**, **Preview**, and **Development**
   - Click **Save**

**Important variables to add:**

```
NEXT_PUBLIC_APP_URL → https://[your-project].vercel.app
NEXT_PUBLIC_APP_NAME → Supa Picks
NEXT_PUBLIC_SUPABASE_URL → https://dvrrgfrclkxoseioywek.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY → [your anon key from local.properties]
SUPABASE_SERVICE_ROLE_KEY → [get from Supabase dashboard]
NEXTAUTH_URL → https://[your-project].vercel.app
NEXTAUTH_SECRET → [generate with command below]
GEMINI_API_KEY → AIzaSyByck53qk39Ittw4ZBMFasSoROUPvYqzkE
WINPICKS_INTERNAL_API_KEY → 7d4lf7c7e210b981a7e5501d5b0067ecc27ac2b0952476a216292b6ed25e53eb
```

### Step 7: Generate NEXTAUTH_SECRET

Run this command in PowerShell:

```powershell
[Convert]::ToBase64String((1..32|%{Get-Random -Max 256}))
```

Or in Git Bash/WSL:

```bash
openssl rand -base64 32
```

### Step 8: Get Supabase Service Role Key

1. Go to [supabase.com](https://supabase.com)
2. Select your project (`dvrrgfrclkxoseioywek`)
3. Go to **Project Settings** → **API**
4. Copy the `service_role` key (it's secret, don't expose it!)
5. Add it to Vercel environment variables

### Step 9: Redeploy with Environment Variables

After adding all environment variables:

```bash
vercel --prod
```

## 📋 Missing Setup: Stripe Configuration

If you haven't set up Stripe yet, here's what you need:

### 1. Create Stripe Account
- Go to [stripe.com](https://stripe.com)
- Sign up for an account
- You can use test mode for now

### 2. Create Products

1. Go to **Products** → **Add product**
2. Create **Monthly Unlimited** subscription:
   - Name: `Monthly Unlimited`
   - Description: `Unlimited AI-powered sports picks`
   - Price: `$18.00` / month
   - Recurring billing
   - Copy the **Price ID** (starts with `price_`)
3. Create **Yearly Unlimited** subscription:
   - Name: `Yearly Unlimited`
   - Description: `Unlimited AI-powered sports picks - Save $28/year`
   - Price: `$188.00` / year
   - Recurring billing
   - Copy the **Price ID**

### 3. Get API Keys

1. Go to **Developers** → **API keys**
2. Copy **Publishable key** (starts with `pk_test_`)
3. Copy **Secret key** (starts with `sk_test_`)

### 4. Set Up Webhook

1. Go to **Developers** → **Webhooks**
2. Click **Add endpoint**
3. Endpoint URL: `https://your-project.vercel.app/api/stripe/webhook`
4. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`
5. Copy the **Signing secret** (starts with `whsec_`)

### 5. Add Stripe Variables to Vercel

Add these to your Vercel environment variables:
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_PRICE_ID_MONTHLY`
- `STRIPE_PRICE_ID_YEARLY`

## 🔧 Update Android App to Use Vercel URL

After deployment, update your Android app to point to the production URL:

### Update `local.properties`

```properties
SUPABASE_URL=https://dvrrgfrclkxoseioywek.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2cnJnZnJjbGt4b3NlaW95d2VrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYyNTcwNjgsImV4cCI6MjA4MTgzMzA2OH0.k9uz6MxPJLlIZznsWzR665D5IfFUNEIhXy3w8eCXzjc
WINPICKS_API_BASE_URL=https://your-project.vercel.app
WINPICKS_INTERNAL_API_KEY=7d4lf7c7e210b981a7e5501d5b0067ecc27ac2b0952476a216292b6ed25e53eb
sdk.dir=C\:\\Users\\Jerry\\AppData\\Local\\Android\\Sdk
```

## 🧪 Testing Your Deployment

### 1. Visit Your Deployed Site

Open `https://your-project.vercel.app` in your browser.

### 2. Test Authentication

- Click **Sign Up**
- Create a test account with your email
- Check your email for verification
- Log in

### 3. Test Free Picks

- Navigate to the Picks page
- You should see up to 3 free picks
- Verify they load correctly

### 4. Test Subscription Flow (if Stripe is configured)

- Click **Upgrade** or **Pricing**
- Click on a subscription plan
- Use Stripe test card: `4242 4242 4242 4242`
- Expiry: Any future date (e.g., `12/34`)
- CVC: Any 3 digits (e.g., `123`)
- Complete checkout
- Verify you can see premium picks

## 📊 Monitoring Your Deployment

### Vercel Dashboard

- **Deployments**: View deployment history and logs
- **Analytics**: Track page views and performance
- **Logs**: Real-time function logs for debugging

### Check Deployment Logs

If something goes wrong:

```bash
vercel logs
```

Or view them in the Vercel dashboard under the **Deployments** tab.

## 🔄 Updating Your Deployment

Whenever you make changes:

```bash
cd winpicks-web
npm run build  # Test locally first
vercel --prod  # Deploy to production
```

Or set up continuous deployment with GitHub:

1. Push your code to GitHub
2. In Vercel dashboard, go to **Settings** → **Git**
3. Connect your GitHub repository
4. Enable automatic deployments on push to `main` branch

## 🌐 Custom Domain (Optional)

### Add Your Own Domain

1. Go to your project in Vercel
2. Navigate to **Settings** → **Domains**
3. Click **Add Domain**
4. Enter your domain (e.g., `supapicks.com`)
5. Follow DNS configuration instructions
6. Update environment variables:
   - `NEXT_PUBLIC_APP_URL=https://supapicks.com`
   - `NEXTAUTH_URL=https://supapicks.com`
7. Update Stripe webhook URL to new domain
8. Redeploy

## ✅ Deployment Checklist

Use this checklist to ensure everything is configured:

- [ ] Vercel CLI installed
- [ ] Logged into Vercel
- [ ] Initial deployment completed
- [ ] All environment variables added to Vercel
- [ ] NEXTAUTH_SECRET generated and added
- [ ] Supabase service role key obtained and added
- [ ] Stripe products created (optional)
- [ ] Stripe webhook configured (optional)
- [ ] Deployment URL updated in environment variables
- [ ] Android app `local.properties` updated with Vercel URL
- [ ] Website accessible at Vercel URL
- [ ] Authentication working
- [ ] Free picks loading
- [ ] Subscription flow working (if Stripe configured)

## 🆘 Troubleshooting

### Build Fails

Check Vercel deployment logs for errors:
```bash
vercel logs
```

Common issues:
- Missing environment variables
- TypeScript compilation errors
- Missing dependencies

### Environment Variables Not Working

1. Ensure they're added in Vercel dashboard
2. Check spelling (they're case-sensitive)
3. Redeploy after adding new variables
4. For public variables, use `NEXT_PUBLIC_` prefix

### Authentication Issues

- Verify `NEXTAUTH_URL` matches your Vercel URL
- Check `NEXTAUTH_SECRET` is set
- Ensure Supabase keys are correct

### Stripe Webhook Not Working

- Verify webhook URL is correct in Stripe dashboard
- Check `STRIPE_WEBHOOK_SECRET` is set correctly
- Test webhook delivery in Stripe dashboard

### Can't Access from Android App

- Verify `WINPICKS_API_BASE_URL` in `local.properties`
- Ensure internal API key matches Vercel environment variable
- Check CORS settings (already configured in `vercel.json`)

## 📞 Need Help?

If you run into issues:

1. Check Vercel deployment logs
2. Check Supabase logs
3. Check browser console for errors
4. Review environment variables in Vercel dashboard

## 🎉 Success!

Once everything is deployed and working:

✅ Your Next.js app is live on Vercel
✅ It's connected to Supabase for data and auth
✅ Gemini AI is generating sports picks
✅ Stripe handles subscriptions (if configured)
✅ Your Android app can connect to the production API

Welcome to the cloud! 🚀
