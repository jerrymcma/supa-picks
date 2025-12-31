# Win Picks - Deployment Guide

Complete guide to deploying Win Picks to production.

## Prerequisites Checklist

- [ ] Supabase project created
- [ ] Database schema executed
- [ ] Stripe account setup with products/prices
- [ ] Stripe webhook configured
- [ ] Gemini API key obtained
- [ ] GitHub repository created (optional)
- [ ] Vercel account created

## Step 1: Supabase Setup

### 1.1 Create Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your project URL and anon key

### 1.2 Run Database Schema
1. Open SQL Editor in Supabase Dashboard
2. Copy contents from `supabase/schema.sql`
3. Run the SQL script
4. Verify tables are created

### 1.3 Configure RLS Policies
The schema already includes Row Level Security policies. Verify they're enabled.

### 1.4 Get Service Role Key
1. Go to Project Settings > API
2. Copy the `service_role` key (keep this secret!)

## Step 2: Stripe Setup

### 2.1 Create Products
1. Go to Stripe Dashboard > Products
2. Create "Monthly Unlimited" product
   - Price: $18/month
   - Recurring billing
   - Copy the Price ID
3. Create "Yearly Unlimited" product
   - Price: $188/year
   - Recurring billing
   - Copy the Price ID

### 2.2 Configure Webhook
1. Go to Developers > Webhooks
2. Add endpoint: `https://your-domain.com/api/stripe/webhook`
3. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`
4. Copy the webhook signing secret

## Step 3: Gemini AI Setup

### 3.1 Get API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create API key
3. Enable Gemini API
4. Copy the API key

### 3.2 Enable Grounding (Optional but Recommended)
Ensure your Gemini API has access to Search Grounding for real-time data.

## Step 4: Environment Variables

Create `.env.local` file with all required variables:

```env
# App Configuration
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
NEXT_PUBLIC_APP_NAME=Win Picks

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...

# NextAuth
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=generated_secret_here

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
STRIPE_SECRET_KEY=sk_live_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_PRICE_ID_MONTHLY=price_xxx
STRIPE_PRICE_ID_YEARLY=price_xxx

# Gemini AI
GEMINI_API_KEY=AIzaxxxxx

# Environment
NODE_ENV=production
```

## Step 5: Deploy to Vercel

### Option A: GitHub Integration (Recommended)

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/winpicks.git
git push -u origin main
```

2. Import to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select "winpicks-web" as root directory
   - Add all environment variables
   - Deploy!

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd winpicks-web
vercel --prod
```

### 5.1 Configure Environment Variables in Vercel

Add all variables from Step 4 in:
- Vercel Dashboard > Your Project > Settings > Environment Variables

### 5.2 Update URLs

After deployment:
1. Note your Vercel URL (e.g., `winpicks.vercel.app`)
2. Update `NEXT_PUBLIC_APP_URL` and `NEXTAUTH_URL`
3. Update Stripe webhook URL
4. Redeploy

## Step 6: Custom Domain (Optional)

### 6.1 Add Domain in Vercel
1. Go to Project Settings > Domains
2. Add your domain (e.g., `winpicks.com`)
3. Follow DNS configuration instructions

### 6.2 Update Environment Variables
Update `NEXT_PUBLIC_APP_URL` to use custom domain.

## Step 7: Testing

### 7.1 Test Authentication
- Sign up for account
- Verify email functionality
- Test login/logout

### 7.2 Test Free Tier
- View 3 free picks
- Verify pick generation
- Check pick display

### 7.3 Test Subscription Flow
1. Click "Upgrade" button
2. Complete Stripe Checkout (use test card: 4242 4242 4242 4242)
3. Verify subscription activated
4. Check unlimited pick access
5. Test billing portal

### 7.4 Test Webhooks
1. Trigger subscription events in Stripe
2. Check webhook logs in Vercel
3. Verify database updates

## Step 8: Monitoring

### 8.1 Vercel Analytics
Enable in Project Settings > Analytics

### 8.2 Stripe Dashboard
Monitor subscriptions, revenue, failed payments

### 8.3 Supabase Logs
Check database queries and auth logs

### 8.4 Error Tracking (Recommended)
Consider adding Sentry:
```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

## Step 9: Post-Deployment

### 9.1 Seed Sample Picks
Run the pick generation API or manually add picks via Supabase

### 9.2 Update Performance Stats
The database includes sample stats showing 90% win rate

### 9.3 Test Sportsbook Links
Verify deep links work correctly

## Troubleshooting

### Build Errors
- Check all environment variables are set
- Verify TypeScript compilation: `npm run type-check`
- Check ESLint: `npm run lint`

### Authentication Issues
- Verify Supabase URL and keys
- Check NEXTAUTH_SECRET is set
- Ensure NEXTAUTH_URL matches deployment URL

### Payment Issues
- Verify Stripe keys (use test keys for testing)
- Check webhook endpoint is accessible
- Review Stripe logs for errors

### Database Issues
- Verify RLS policies are correctly set
- Check service role key for admin operations
- Review Supabase logs

## Security Checklist

- [ ] All environment variables are secret (not in code)
- [ ] NEXTAUTH_SECRET is securely generated
- [ ] Stripe webhook secret is configured
- [ ] Supabase service role key is protected
- [ ] RLS policies are enabled and tested
- [ ] HTTPS is enforced
- [ ] API routes have proper authentication
- [ ] Rate limiting considered (Vercel provides some)

## Performance Optimization

- [ ] Images optimized (Next.js Image component)
- [ ] API routes cached where appropriate
- [ ] Database queries optimized with indexes
- [ ] Tailwind CSS purged in production
- [ ] Static generation used where possible

## Maintenance

### Regular Tasks
- Monitor error logs
- Check subscription metrics
- Review pick performance
- Update AI model parameters
- Respond to user feedback

### Scaling Considerations
- Supabase can handle significant load
- Vercel scales automatically
- Consider Redis for caching if needed
- Monitor Gemini AI usage/costs

## Support

For issues:
1. Check Vercel deployment logs
2. Review Supabase logs
3. Check Stripe webhook logs
4. Review application error tracking

---

## Quick Deploy Command

```bash
# One-command deploy (after setup)
cd winpicks-web && npm run build && vercel --prod
```

## Success Criteria

Your deployment is successful when:
- ✅ Landing page loads
- ✅ Users can sign up
- ✅ Free picks are visible
- ✅ Stripe checkout works
- ✅ Subscriptions activate correctly
- ✅ Premium picks unlock for subscribers
- ✅ Performance page shows stats
- ✅ Dashboard displays user info

Congratulations! 🎉 Win Picks is now live!
