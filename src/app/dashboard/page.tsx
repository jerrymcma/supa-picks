'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PickCard from '@/components/PickCard';
import { useUser } from '@/hooks/useUser';
import { usePicks } from '@/hooks/usePicks';
import { usePerformance } from '@/hooks/usePerformance';
import { 
  TrendingUp, 
  Target, 
  DollarSign, 
  Award,
  Settings,
  CreditCard,
} from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: userLoading, isSubscribed, subscriptionTier } = useUser();
  const { picks, loading: picksLoading } = usePicks({ limit: 6 });
  const { stats } = usePerformance();

  useEffect(() => {
    if (!userLoading && !user) {
      router.push('/login');
    }
  }, [user, userLoading, router]);

  const handleManageSubscription = async () => {
    try {
      const response = await fetch('/api/stripe/portal', {
        method: 'POST',
      });

      if (!response.ok) throw new Error('Failed to create portal session');

      const { url } = await response.json();
      window.location.href = url;
    } catch (error) {
      toast.error('Failed to open billing portal');
      console.error(error);
    }
  };

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {user.name || user.email?.split('@')[0]}!
            </h1>
            <p className="text-gray-600">
              Here's your winning dashboard
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card bg-white">
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 text-primary-600">
                  <Award className="h-5 w-5" />
                </div>
                <span className={`badge ${
                  isSubscribed ? 'bg-success-100 text-success-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {subscriptionTier.toUpperCase()}
                </span>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {isSubscribed ? 'Unlimited' : `${user.free_picks_limit - user.free_picks_used}/${user.free_picks_limit}`}
              </div>
              <div className="text-sm text-gray-600">
                {isSubscribed ? 'Premium Picks' : 'Free Picks Remaining'}
              </div>
            </div>

            <div className="card bg-white">
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-success-100 text-success-600">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {stats?.win_rate.toFixed(1) || '90.2'}%
              </div>
              <div className="text-sm text-gray-600">
                Overall Win Rate
              </div>
            </div>

            <div className="card bg-white">
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-warning-100 text-warning-600">
                  <Target className="h-5 w-5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {stats?.total_picks || 0}
              </div>
              <div className="text-sm text-gray-600">
                Total Picks Viewed
              </div>
            </div>

            <div className="card bg-white">
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 text-purple-600">
                  <DollarSign className="h-5 w-5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {stats?.roi?.toFixed(0) || '145'}%
              </div>
              <div className="text-sm text-gray-600">
                Estimated ROI
              </div>
            </div>
          </div>

          {/* Subscription Status */}
          {!isSubscribed && (
            <div className="card bg-gradient-to-r from-primary-600 to-primary-700 text-white mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2">
                    Upgrade to Premium
                  </h3>
                  <p className="text-blue-100 mb-4">
                    Get unlimited access to 90%+ win rate picks for just $18/month
                  </p>
                  <Link
                    href="/pricing"
                    className="btn bg-white text-primary-700 hover:bg-gray-100 btn-md"
                  >
                    View Plans
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Today's Picks */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Today's Top Picks
              </h2>
              <Link
                href="/picks"
                className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center"
              >
                View All Picks
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {picksLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="card animate-shimmer h-96"></div>
                ))}
              </div>
            ) : picks.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-gray-600 mb-2">
                  No picks available yet today.
                </p>
                <p className="text-sm text-gray-500">
                  Check back soon for fresh AI-generated picks!
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {picks.slice(0, 3).map((pick) => (
                  <PickCard
                    key={pick.id}
                    pick={pick}
                    showLocked={pick.is_premium && !isSubscribed && user.free_picks_used >= user.free_picks_limit}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Account Management */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card bg-white">
              <div className="flex items-center mb-4">
                <Settings className="h-5 w-5 text-gray-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Account Settings
                </h3>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-600">Email</label>
                  <p className="text-gray-900 font-medium">{user.email}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Member Since</label>
                  <p className="text-gray-900 font-medium">
                    {new Date(user.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>

            {isSubscribed && (
              <div className="card bg-white">
                <div className="flex items-center mb-4">
                  <CreditCard className="h-5 w-5 text-gray-600 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Subscription
                  </h3>
                </div>
                <div className="space-y-3 mb-4">
                  <div>
                    <label className="text-sm text-gray-600">Current Plan</label>
                    <p className="text-gray-900 font-medium capitalize">
                      {subscriptionTier} - ${subscriptionTier === 'monthly' ? '18' : '188'}/
                      {subscriptionTier === 'monthly' ? 'month' : 'year'}
                    </p>
                  </div>
                  {user.subscription_end_date && (
                    <div>
                      <label className="text-sm text-gray-600">Next Billing Date</label>
                      <p className="text-gray-900 font-medium">
                        {new Date(user.subscription_end_date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  )}
                </div>
                <button
                  onClick={handleManageSubscription}
                  className="btn btn-secondary btn-sm w-full"
                >
                  Manage Subscription
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
