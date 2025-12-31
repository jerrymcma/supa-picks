import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle, Zap } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Try 3 picks free. Upgrade anytime for unlimited access to 90%+ win rate picks.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Free Tier */}
            <div className="card bg-white">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Free Trial
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">$0</span>
                </div>
                <p className="text-gray-600">Try before you buy</p>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-success-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">3 Free Premium Picks</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-success-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">All 6 Sport Categories</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-success-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Basic Analytics</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-success-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">No Credit Card Required</span>
                </li>
              </ul>

              <Link
                href="/signup"
                className="btn btn-secondary btn-md w-full"
              >
                Get Started Free
              </Link>
            </div>

            {/* Monthly Tier */}
            <div className="card bg-white border-2 border-primary-600 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="badge bg-primary-600 text-white px-4 py-1 text-xs font-semibold">
                  MOST POPULAR
                </span>
              </div>

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Monthly Unlimited
                </h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-gray-900">$18</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <p className="text-gray-600">Best for trying premium</p>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-success-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">Unlimited Premium Picks</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-success-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">All 6 Sport Categories</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-success-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Real-time Notifications</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-success-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Advanced Analytics Dashboard</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-success-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Sportsbook Integration</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-success-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">90%+ Win Rate Picks</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-success-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Cancel Anytime</span>
                </li>
              </ul>

              <Link
                href="/signup?plan=monthly"
                className="btn btn-primary btn-md w-full"
              >
                Start Monthly Plan
              </Link>
            </div>

            {/* Yearly Tier */}
            <div className="card bg-gradient-to-br from-primary-600 to-primary-700 text-white relative overflow-hidden">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="badge bg-yellow-400 text-yellow-900 px-4 py-1 text-xs font-semibold flex items-center">
                  <Zap className="h-3 w-3 mr-1" />
                  BEST VALUE
                </span>
              </div>

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">
                  Yearly Unlimited
                </h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold">$188</span>
                  <span className="text-blue-100">/year</span>
                </div>
                <p className="text-blue-100">Save $28 vs monthly</p>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-yellow-300 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="font-medium">Everything in Monthly, plus:</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-yellow-300 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Priority Support</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-yellow-300 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Early Access to New Features</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-yellow-300 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Exclusive Parlay Picks</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-yellow-300 mr-2 mt-0.5 flex-shrink-0" />
                  <span>VIP Discord Access</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-yellow-300 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="font-medium">Lock in 2025 Pricing</span>
                </li>
              </ul>

              <Link
                href="/signup?plan=yearly"
                className="btn btn-md w-full bg-white text-primary-700 hover:bg-gray-100 shadow-xl"
              >
                Start Yearly Plan
              </Link>
            </div>
          </div>

          {/* ROI Calculator */}
          <div className="mt-16 max-w-3xl mx-auto card bg-gradient-to-r from-success-50 to-success-100 border-success-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Your Potential Returns
            </h3>
            <p className="text-gray-700 mb-6 text-center">
              Based on our 90% win rate and average user betting patterns
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-success-700 mb-1">$18</div>
                <div className="text-sm text-gray-600">Monthly Investment</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-success-700 mb-1">→</div>
                <div className="text-sm text-gray-600">Turns Into</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-success-700 mb-1">$2,800</div>
                <div className="text-sm text-gray-600">Avg. Monthly Returns</div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white rounded-lg border border-success-200">
              <p className="text-xs text-gray-600 text-center">
                <strong>Example:</strong> Starting with $500 bankroll, following our picks with $50 average bet size, 
                90% win rate = ~$2,800 monthly returns. Past performance doesn't guarantee future results. 
                Bet responsibly.
              </p>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              <div className="card bg-white">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Do I need to provide payment info for the free trial?
                </h3>
                <p className="text-gray-600">
                  No! Get 3 free premium picks with just an email. No credit card required.
                </p>
              </div>

              <div className="card bg-white">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Can I cancel anytime?
                </h3>
                <p className="text-gray-600">
                  Yes. Cancel your subscription anytime from your dashboard. No questions asked.
                </p>
              </div>

              <div className="card bg-white">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  How do you achieve 90%+ win rate?
                </h3>
                <p className="text-gray-600">
                  We use cutting-edge Gemini AI with real-time data grounding, analyzing thousands of data points 
                  including stats, trends, injuries, weather, and advanced metrics across all major sports.
                </p>
              </div>

              <div className="card bg-white">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Do you place bets for me?
                </h3>
                <p className="text-gray-600">
                  No. Supa Picks provides predictions and analytics only. You place your own bets on your 
                  preferred sportsbook. We integrate with major platforms for convenience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
