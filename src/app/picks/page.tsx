'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PickCard from '@/components/PickCard';
import { usePicks } from '@/hooks/usePicks';
import { useUser } from '@/hooks/useUser';
import { SportCategory } from '@/types';
import { getSportEmoji } from '@/utils/helpers';
import { Filter, TrendingUp } from 'lucide-react';

const SPORTS: SportCategory[] = ['MLB', 'NBA', 'NFL', 'PGA', 'NASCAR', 'FLEX'];

export default function PicksPage() {
  const [selectedSport, setSelectedSport] = useState<SportCategory | undefined>();
  const { picks, loading } = usePicks({ sport: selectedSport, limit: 20 });
  const { canAccessPremium, hasFreePicks } = useUser();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Today's Winning Picks
            </h1>
            <p className="text-gray-600">
              AI-powered predictions with 90%+ accuracy across all major sports
            </p>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Filter className="h-5 w-5 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">Filter by Sport:</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedSport(undefined)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  !selectedSport
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                All Sports
              </button>
              {SPORTS.map((sport) => (
                <button
                  key={sport}
                  onClick={() => setSelectedSport(sport)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedSport === sport
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {getSportEmoji(sport)} {sport}
                </button>
              ))}
            </div>
          </div>

          {/* Performance Banner */}
          <div className="card bg-gradient-to-r from-success-50 to-success-100 border-success-200 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-success-600 text-white">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Supa Picks Performance
                  </h3>
                  <p className="text-sm text-gray-600">
                    Track record speaks for itself
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-success-700">90.2%</div>
                <div className="text-sm text-gray-600">Current Win Rate</div>
              </div>
            </div>
          </div>

          {/* Picks Grid */}
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card animate-shimmer h-96"></div>
              ))}
            </div>
          ) : picks.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-gray-600 mb-4">
                No picks available for {selectedSport || 'today'} yet.
              </p>
              <p className="text-sm text-gray-500">
                Check back soon for fresh AI-generated picks!
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {picks.map((pick, index) => {
                // Show locked state for premium picks if user doesn't have access
                const shouldShowLocked = pick.is_premium && !canAccessPremium && !hasFreePicks;
                
                return (
                  <PickCard
                    key={pick.id}
                    pick={pick}
                    showLocked={shouldShowLocked}
                  />
                );
              })}
            </div>
          )}

          {/* CTA for non-subscribers */}
          {!canAccessPremium && (
            <div className="mt-12 card bg-gradient-hero text-white text-center">
              <h3 className="text-2xl font-bold mb-2">
                Unlock All Premium Picks
              </h3>
              <p className="text-blue-100 mb-6">
                Get unlimited access to 90%+ win rate picks for just $18/month
              </p>
              <a
                href="/pricing"
                className="btn btn-lg bg-white text-primary-700 hover:bg-gray-100 shadow-xl inline-flex items-center"
              >
                View Pricing Plans
              </a>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
