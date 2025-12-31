# Win Picks - Quick Start Guide

Get Win Picks running locally in 10 minutes!

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
cd winpicks-web
npm install
```

### 2. Set Up Environment Variables

```bash
# Copy the example file
cp .env.local.example .env.local

# Edit .env.local with your keys
```

Minimum required for local development:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
GEMINI_API_KEY=your_gemini_api_key
NEXTAUTH_SECRET=run_this_command: openssl rand -base64 32
```

### 3. Set Up Database

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Go to SQL Editor
3. Copy and run the entire `supabase/schema.sql` file
4. Verify tables were created in Table Editor

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) - You should see the Win Picks landing page!

## 🎯 What You Get

✅ **Landing Page** - Beautiful hero section with value proposition  
✅ **Pricing Page** - 3 subscription tiers with Stripe integration  
✅ **Picks Page** - AI-generated sports picks with filters  
✅ **Dashboard** - User account management and stats  
✅ **Performance Page** - Transparent track record display  
✅ **Authentication** - Sign up/login with Supabase Auth  
✅ **Subscriptions** - Stripe payment processing  
✅ **AI Picks** - Gemini AI with real-time data grounding  

## 📱 Features Breakdown

### Free Tier (No Login Required)
- View landing page
- See pricing
- Browse public picks
- View track record

### Free Account (3 Picks)
- Sign up with email
- Access 3 free premium picks
- View performance stats
- Personal dashboard

### Premium ($18/month or $188/year)
- Unlimited premium picks
- All 6 sports categories
- Advanced analytics
- Sportsbook integration
- Real-time notifications

## 🛠️ Development Workflow

### File Structure
```
src/
├── app/              # Pages (Next.js 14 App Router)
│   ├── page.tsx      # Landing page
│   ├── picks/        # Picks page
│   ├── pricing/      # Pricing page
│   ├── dashboard/    # User dashboard
│   └── api/          # API endpoints
├── components/       # React components
├── hooks/            # Custom hooks
├── lib/              # Core integrations
└── utils/            # Helper functions
```

### Key Files to Know

- **`src/lib/gemini.ts`** - AI pick generation logic
- **`src/lib/stripe.ts`** - Subscription management
- **`src/lib/supabase.ts`** - Database client
- **`src/app/api/picks/generate/route.ts`** - Pick generation API
- **`src/app/api/stripe/webhook/route.ts`** - Stripe webhooks
- **`supabase/schema.sql`** - Database structure

### Making Changes

**To add a new sport:**
1. Add to `SportCategory` type in `src/types/index.ts`
2. Update `SPORTS` arrays in pick pages
3. Add emoji in `getSportEmoji()` in `src/utils/helpers.ts`
4. Update database seed data

**To modify pricing:**
1. Update Stripe products/prices
2. Change `SUBSCRIPTION_PLANS` in `src/lib/stripe.ts`
3. Update pricing page text

**To customize AI analysis:**
1. Edit `buildAnalysisPrompt()` in `src/lib/gemini.ts`
2. Modify `getSportSpecificFactors()`
3. Adjust confidence thresholds

## 🧪 Testing

### Test Users
Create test accounts with different tiers:
```
free-user@test.com     # Free tier (3 picks)
monthly-user@test.com  # Monthly subscriber
yearly-user@test.com   # Yearly subscriber
```

### Test Payments (Stripe Test Mode)
```
Card: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits
ZIP: Any 5 digits
```

### Generate Test Picks
Call the API endpoint:
```bash
curl -X POST http://localhost:3000/api/picks/generate \
  -H "Content-Type: application/json" \
  -d '{
    "sport": "NBA",
    "event": {
      "id": "test-123",
      "event_name": "Lakers vs Celtics",
      "home_team": "Lakers",
      "away_team": "Celtics",
      "event_date": "2025-01-15T20:00:00Z"
    }
  }'
```

## 🐛 Common Issues

### "Supabase connection failed"
- Check your `.env.local` has correct Supabase URL and keys
- Verify Supabase project is active
- Ensure database schema is installed

### "Stripe webhook not working"
- Use Stripe CLI for local testing: `stripe listen --forward-to localhost:3000/api/stripe/webhook`
- Check webhook secret matches

### "Gemini API errors"
- Verify API key is correct
- Check API quota/billing
- Ensure Gemini API is enabled in Google Cloud

### "Authentication not working"
- Check NEXTAUTH_SECRET is set
- Verify Supabase Auth is enabled
- Clear browser cookies

## 📚 Next Steps

1. **Customize branding** - Update colors in `tailwind.config.ts`
2. **Add your logo** - Replace `<Trophy>` icon in Header
3. **Connect real sports APIs** - Integrate The Odds API or similar
4. **Set up email** - Configure Supabase email templates
5. **Add analytics** - Install Vercel Analytics or Google Analytics
6. **Deploy to production** - Follow `DEPLOYMENT.md`

## 🎓 Learning Resources

- [Next.js 14 Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Stripe Docs](https://stripe.com/docs)
- [Gemini AI Docs](https://ai.google.dev/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 💡 Pro Tips

1. **Development**: Use `npm run dev` for hot reload
2. **Type safety**: Run `npm run type-check` before committing
3. **Linting**: Run `npm run lint` to catch issues
4. **Database**: Use Supabase Studio for easy data management
5. **Payments**: Test with Stripe test mode before going live
6. **AI**: Monitor Gemini API usage to manage costs

## 🆘 Need Help?

- Check `README.md` for detailed documentation
- Review `DEPLOYMENT.md` for production setup
- Examine code comments for implementation details

---

**Ready to build the best sports picks app? Let's go! 🚀**

```bash
npm run dev
```
