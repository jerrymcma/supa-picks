# 🚀 Deploy Supa Picks NOW - Personalized Guide

## You're Ready! Everything is Configured ✅

All your credentials are set. Follow these steps to deploy in **5 minutes**.

---

## Step 1: Generate NEXTAUTH_SECRET (30 seconds)

Open PowerShell and run:

```powershell
[Convert]::ToBase64String((1..32|%{Get-Random -Max 256}))
```

**Copy the output** - you'll need it for Step 4. It will look like: `X3p2YmF3R1hJK2VuZz09...`

---

## Step 2: Deploy to Vercel (2 minutes)

Open PowerShell and run these commands:

```powershell
# Navigate to web app
cd C:\Users\Jerry\AndroidStudioProjects\WinPicks\winpicks-web

# Deploy (CLI will create the project for you)
vercel --prod
```

**Answer the prompts:**
- Set up and deploy? → **Y**
- Link to existing project? → **N**
- Project name? → **supa-picks** (or your choice)
- Directory? → **./** (just press Enter)

**Save your Vercel URL!** It will be displayed like:
```
https://supa-picks-abc123.vercel.app
```

---

## Step 3: Add Environment Variables in Vercel (3 minutes)

1. Go to: https://vercel.com/dashboard
2. Click your project (supa-picks)
3. Go to: **Settings** → **Environment Variables**

**Add these 10 variables** (click "Add New" for each):

### Variable 1
- **Name**: `NEXT_PUBLIC_APP_URL`
- **Value**: `https://[YOUR-VERCEL-URL-FROM-STEP-2]`
- **Environments**: ✅ Production, ✅ Preview, ✅ Development

### Variable 2
- **Name**: `NEXT_PUBLIC_APP_NAME`
- **Value**: `Supa Picks`
- **Environments**: ✅ Production, ✅ Preview, ✅ Development

### Variable 3
- **Name**: `NEXT_PUBLIC_SUPABASE_URL`
- **Value**: `https://dvrrgfrclkxoseioywek.supabase.co`
- **Environments**: ✅ Production, ✅ Preview, ✅ Development

### Variable 4
- **Name**: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Value**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2cnJnZnJjbGt4b3NlaW95d2VrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYyNTcwNjgsImV4cCI6MjA4MTgzMzA2OH0.k9uz6MxPJLlIZznsWzR665D5IfFUNEIhXy3w8eCXzjc`
- **Environments**: ✅ Production, ✅ Preview, ✅ Development

### Variable 5
- **Name**: `SUPABASE_SERVICE_ROLE_KEY`
- **Value**: `sb_secret_D6lQJG91PUjluRuTt5FwBA_gtsfoCA9`
- **Environments**: ✅ Production, ✅ Preview, ✅ Development

### Variable 6
- **Name**: `NEXTAUTH_URL`
- **Value**: `https://[YOUR-VERCEL-URL-FROM-STEP-2]` (same as Variable 1)
- **Environments**: ✅ Production, ✅ Preview, ✅ Development

### Variable 7
- **Name**: `NEXTAUTH_SECRET`
- **Value**: `[OUTPUT-FROM-STEP-1]`
- **Environments**: ✅ Production, ✅ Preview, ✅ Development

### Variable 8
- **Name**: `GEMINI_API_KEY`
- **Value**: `AIzaSyByck53qk39Ittw4ZBMFasSoROUPvYqzkE`
- **Environments**: ✅ Production, ✅ Preview, ✅ Development

### Variable 9
- **Name**: `WINPICKS_INTERNAL_API_KEY`
- **Value**: `7d4lf7c7e210b981a7e5501d5b0067ecc27ac2b0952476a216292b6ed25e53eb`
- **Environments**: ✅ Production, ✅ Preview, ✅ Development

### Variable 10
- **Name**: `NODE_ENV`
- **Value**: `production`
- **Environments**: ✅ Production, ✅ Preview, ✅ Development

---

## Step 4: Redeploy with Configuration (1 minute)

In PowerShell:

```powershell
vercel --prod
```

---

## Step 5: Test Your Deployment! (1 minute)

Visit your Vercel URL: `https://[your-project].vercel.app`

**Test checklist:**
- [ ] Landing page loads
- [ ] Click "Sign Up" and create account
- [ ] Check email for verification
- [ ] Login works
- [ ] Navigate to Picks page
- [ ] See 3 free picks

---

## Step 6: Update Android App (30 seconds)

Edit: `C:\Users\Jerry\AndroidStudioProjects\WinPicks\local.properties`

Change line 8 from:
```
WINPICKS_API_BASE_URL=http://10.0.0.165:3000
```

To:
```
WINPICKS_API_BASE_URL=https://[YOUR-VERCEL-URL]
```

(Don't add trailing slash!)

---

## ✅ You're Done!

Your app is now live and accessible from anywhere! 🎉

**What you have:**
- ✅ Live website at Vercel URL
- ✅ Users can sign up and login
- ✅ AI picks are being generated
- ✅ Android app can connect to production API
- ✅ Everything runs in the cloud

---

## 📱 Next Steps

1. **Test the website** - Sign up, view picks, check dashboard
2. **Test Android app** - Rebuild and connect to Vercel API
3. **Set up Stripe** (optional, when ready for payments) - See `VERCEL_SETUP.md`
4. **Add custom domain** (optional) - Configure in Vercel settings

---

## 🚨 Quick Troubleshooting

### Build fails during deployment
```powershell
cd C:\Users\Jerry\AndroidStudioProjects\WinPicks\winpicks-web
npm run build
```
Fix any errors shown, then redeploy.

### Can't login to website
- Verify `NEXTAUTH_URL` matches your Vercel URL exactly
- Verify `NEXTAUTH_SECRET` is set correctly
- Redeploy after fixing

### No picks showing
- Check `GEMINI_API_KEY` is correct
- View Vercel logs: `vercel logs`
- Check for API errors

---

## 📞 Need Help?

- **Vercel logs**: `vercel logs`
- **Detailed guide**: See `VERCEL_SETUP.md`
- **Checklist**: See `VERCEL_CHECKLIST.md`
- **Commands**: See `VERCEL_COMMANDS.txt`

---

**Ready? Run the PowerShell command in Step 1 and let's go!** 🚀
