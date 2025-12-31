import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  Trophy, 
  TrendingUp, 
  Target, 
  Zap, 
  Shield, 
  BarChart3,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="gradient-hero text-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <Trophy className="h-5 w-5 text-yellow-300" />
                <span className="text-sm font-medium">90%+ Win Rate on Premium Picks</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Predict More Winners with<br />
                <span className="text-yellow-300">AI-Powered Sports Predictions</span>
              </h1>
              
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Move beyond 60% accuracy. Get our 90%+ AI-powered game predictions. 
                Experience cutting-edge sports prediction technology you won't find anywhere else.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link
                  href="/signup"
                  className="btn btn-lg bg-white text-primary-700 hover:bg-gray-100 shadow-xl"
                >
                  Get 3 Free Predictions
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  href="/picks"
                  className="btn btn-lg bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/30"
                >
                  View Today's Picks
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="text-3xl font-bold mb-1">90%</div>
                  <div className="text-sm text-blue-100">Win Rate</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="text-3xl font-bold mb-1">6</div>
                  <div className="text-sm text-blue-100">Sports</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="text-3xl font-bold mb-1">$2.8K</div>
                  <div className="text-sm text-blue-100">Avg. Monthly ROI</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Value Proposition */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                The Supa Picks Advantage
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                $18/month investment. $2,800 average monthly returns. The math speaks for itself.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="card text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 mb-4">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  AI-Powered Analysis
                </h3>
                <p className="text-gray-600">
                  Cutting-edge Gemini AI with real-time data grounding analyzes thousands of data points instantly.
                </p>
              </div>

              <div className="card text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-success-100 text-success-600 mb-4">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  90%+ Accuracy
                </h3>
                <p className="text-gray-600">
                  Our advanced algorithms deliver industry-leading 90%+ win rates on premium picks.
                </p>
              </div>

              <div className="card text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-warning-100 text-warning-600 mb-4">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  156x ROI Potential
                </h3>
                <p className="text-gray-600">
                  Turn your $18 monthly investment into $2,800+ returns on sportsbook wins.
                </p>
              </div>

              <div className="card text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 text-purple-600 mb-4">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  6 Sports Categories
                </h3>
                <p className="text-gray-600">
                  MLB, NBA, NFL, PGA, NASCAR, and Flex picks. Year-round winning opportunities.
                </p>
              </div>

              <div className="card text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 mb-4">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Transparent Track Record
                </h3>
                <p className="text-gray-600">
                  Every pick tracked and verified. No hidden losses. Full transparency.
                </p>
              </div>

              <div className="card text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 text-red-600 mb-4">
                  <Trophy className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Sportsbook Integration
                </h3>
                <p className="text-gray-600">
                  Seamless integration with DraftKings, FanDuel, BetMGM, and more.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                How Supa Picks Works
              </h2>
              <p className="text-lg text-gray-600">
                Three simple steps to winning more
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-600 text-white text-2xl font-bold mb-4">
                  1
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Get Your Picks
                </h3>
                <p className="text-gray-600">
                  Access AI-analyzed picks with 90%+ accuracy across 6 sports categories daily.
                </p>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-600 text-white text-2xl font-bold mb-4">
                  2
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Place Your Bets
                </h3>
                <p className="text-gray-600">
                  Use our sportsbook integration to quickly place bets on your favorite platforms.
                </p>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-600 text-white text-2xl font-bold mb-4">
                  3
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Watch Your Bankroll Grow
                </h3>
                <p className="text-gray-600">
                  Track your wins and enjoy 156x ROI potential on your Supa Picks investment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing CTA */}
        <section className="py-16 bg-primary-600">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white">
              <h2 className="text-3xl font-bold mb-4">
                Start Winning Today
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Try 3 picks free. No credit card required. See the difference for yourself.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/signup"
                  className="btn btn-lg bg-white text-primary-700 hover:bg-gray-100 shadow-xl"
                >
                  Get Started Free
                </Link>
                <Link
                  href="/pricing"
                  className="btn btn-lg bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/30"
                >
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Trusted by Winners
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <div className="card bg-white">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "Went from 60% wins to 88% in my first month. Supa Picks paid for itself 100x over. Game changer."
                </p>
                <p className="text-sm font-semibold text-gray-900">Mike R.</p>
                <p className="text-xs text-gray-600">Sports Bettor, 2 years</p>
              </div>

              <div className="card bg-white">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "The AI analysis is incredible. They catch patterns I'd never see. Up $3,200 this month alone."
                </p>
                <p className="text-sm font-semibold text-gray-900">Sarah K.</p>
                <p className="text-xs text-gray-600">NBA Fan</p>
              </div>

              <div className="card bg-white">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "Best $188 I've ever spent. Made that back in the first week. Now it's just pure profit."
                </p>
                <p className="text-sm font-semibold text-gray-900">David L.</p>
                <p className="text-xs text-gray-600">Yearly Subscriber</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
