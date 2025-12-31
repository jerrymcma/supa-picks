# Supa Picks - AI-Powered Sports Game Predictions

Supa Picks is a cutting-edge sports game prediction platform that delivers 90%+ win rate predictions using advanced AI technology. Built with Next.js 14, TypeScript, Supabase, and Gemini AI.

## 🎯 Features

- **AI-Powered Picks**: Gemini AI with real-time data grounding analyzes thousands of data points
- **6 Sport Categories**: MLB, NBA, NFL, PGA, NASCAR, and Flex
- **90%+ Win Rate**: Industry-leading accuracy on premium picks
- **Subscription Tiers**: 
  - Free: 3 picks to try
  - Monthly: $18/month for unlimited picks
  - Yearly: $188/year (save $28)
- **Sportsbook Integration**: Deep links to DraftKings, FanDuel, BetMGM, Caesars, BetRivers
- **Performance Tracking**: Transparent, verified track record
- **Beautiful UI**: Modern, responsive design with Tailwind CSS

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **AI**: Google Gemini AI with Grounding
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ and npm 9+
- Supabase account
- Stripe account
- Google Gemini API key

## 🛠️ Setup

### 1. Clone and Install

```bash
cd winpicks-web
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Copy from .env.local.example
cp .env.local.example .env.local
```

Fill in your environment variables:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXTAUTH_SECRET=your_nextauth_secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_pk
STRIPE_SECRET_KEY=your_stripe_sk
STRIPE_WEBHOOK_SECRET=your_webhook_secret
STRIPE_PRICE_ID_MONTHLY=price_xxx_monthly
STRIPE_PRICE_ID_YEARLY=price_xxx_yearly
GEMINI_API_KEY=your_gemini_api_key
WINPICKS_INTERNAL_API_KEY=super_secret_internal_key
```

### 3. Database Setup

Run the SQL schema in your Supabase SQL Editor:

```bash
# File: supabase/schema.sql
```

This creates:
- Users table with subscription tracking
- Picks table with AI-generated predictions
- Sports events table
- Performance stats table
- Sportsbooks table
- Notifications table

### 4. Stripe Setup

1. Create products and prices in Stripe Dashboard:
   - Monthly Subscription: $18/month
   - Yearly Subscription: $188/year
2. Copy the price IDs to your `.env.local`
3. Set up webhook endpoint: `https://your-domain.com/api/stripe/webhook`
4. Add webhook events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`

### 5. Secure Premium Picks API

1. Generate a strong value for `WINPICKS_INTERNAL_API_KEY` and add it to your hosting provider’s environment configuration.
2. Provide the same value (securely) to trusted clients (e.g., Android app) for authenticated access.
3. The premium endpoint lives at `/api/picks/premium` and requires the header `x-api-key: WINPICKS_INTERNAL_API_KEY`.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🚢 Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

## 🎨 Project Structure

```
winpicks-web/
├── src/
│   ├── app/                    # Next.js 14 App Router
│   │   ├── api/               # API routes
│   │   │   ├── picks/         # Picks endpoints
│   │   │   └── stripe/        # Stripe webhooks & checkout
│   │   ├── dashboard/         # User dashboard
│   │   ├── picks/             # Picks page
│   │   ├── pricing/           # Pricing page
│   │   ├── performance/       # Track record page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Landing page
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── PickCard.tsx
│   ├── hooks/                 # Custom React hooks
│   │   ├── useUser.ts
│   │   ├── usePicks.ts
│   │   └── usePerformance.ts
│   ├── lib/                   # Core libraries
│   │   ├── supabase.ts        # Supabase client
│   │   ├── stripe.ts          # Stripe integration
│   │   └── gemini.ts          # Gemini AI integration
│   ├── types/                 # TypeScript types
│   │   └── index.ts
│   └── utils/                 # Utility functions
│       └── helpers.ts
├── supabase/
│   └── schema.sql             # Database schema
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## 🔑 Key Features Implementation

### AI Pick Generation

Located in `src/lib/gemini.ts`:
- Uses Gemini 2.0 Flash with Grounding
- Real-time sports data analysis
- Sport-specific factor analysis
- Confidence scoring (0-100)
- Pick type detection (moneyline, spread, over/under, prop)

### Subscription Management

- Stripe Checkout for subscriptions
- Billing portal for management
- Webhook handling for status updates
- Free tier with 3 picks
- Automatic upgrade/downgrade

### Performance Tracking

- Real-time win rate calculation
- Sport-specific statistics
- Historical data tracking
- ROI calculations
- Transparent reporting

## 🤝 Contributing

This is a production application. Contributions welcome!

## 📄 License

Proprietary - All Rights Reserved

## 🆘 Support

For support, email help@supapicks.com

## ⚠️ Legal Disclaimer

Supa Picks provides sports predictions and analytics for entertainment and informational purposes. We do not place bets or process gambling transactions. Users are responsible for their own decisions. Past performance does not guarantee future results.
