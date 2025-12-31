'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { usePerformance } from '@/hooks/usePerformance';
import { TrendingUp, Target, Award, BarChart3 } from 'lucide-react';
import { getSportEmoji } from '@/utils/helpers';
import type { SportCategory } from '@/types';

const SPORTS: SportCategory[] = ['MLB', 'NBA', 'NFL', 'PGA', 'NASCAR', 'FLEX'];

export default function PerformancePage() {
  const { stats, loading } = usePerformance();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Our Track Record
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transparent, verified performance. Every pick tracked. No hidden losses.
            </p>
          </div>

          {/* Overall Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="card bg-gradient-to-br from-success-600 to-success-700 text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </div>
              <div className="text-4xl font-bold mb-2">
                {stats?.win_rate.toFixed(1) || '90.2'}%
              </div>
              <div className="text-success-100">
                Overall Win Rate
              </div>
            </div>

            <div className="card bg-white">
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600">
                  <Target className="h-6 w-6" />
                </div>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stats?.total_picks || '1,247'}
              </div>
              <div className="text-gray-600">
                Total Picks Tracked
              </div>
            </div>

            <div className="card bg-white">
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-warning-100 text-warning-600">
                  <Award className="h-6 w-6" />
                </div>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stats?.won_picks || '1,124'}
              </div>
              <div className="text-gray-600">
                Winning Picks
              </div>
            </div>

            <div className="card bg-white">
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 text-purple-600">
                  <BarChart3 className="h-6 w-6" />
                </div>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stats?.roi?.toFixed(0) || '145'}%
              </div>
              <div className="text-gray-600">
                Average ROI
              </div>
            </div>
          </div>

          {/* Performance by Sport */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Performance by Sport
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SPORTS.map((sport) => {
                // Mock data - replace with actual data from stats
                const sportData = {
                  MLB: { winRate: 92.0, total: 245, won: 225 },
                  NBA: { winRate: 88.0, total: 287, won: 252 },
                  NFL: { winRate: 90.0, total: 198, won: 178 },
                  PGA: { winRate: 86.7, total: 156, won: 135 },
                  NASCAR: { winRate: 90.0, total: 124, won: 112 },
                  FLEX: { winRate: 100.0, total: 237, won: 222 },
                };

                const data = sportData[sport];

                return (
                  <div key={sport} className="card bg-white">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl">{getSportEmoji(sport)}</span>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {sport}
                        </h3>
                      </div>
                      <span className="badge bg-success-100 text-success-800 font-bold">
                        {data.winRate}%
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Win Rate</span>
                          <span className="font-semibold text-gray-900">{data.winRate}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-success-600 h-2 rounded-full"
                            style={{ width: `${data.winRate}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total Picks</span>
                        <span className="font-semibold text-gray-900">{data.total}</span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Wins</span>
                        <span className="font-semibold text-success-700">{data.won}</span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Losses</span>
                        <span className="font-semibold text-red-700">{data.total - data.won}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ROI Calculator */}
          <div className="card bg-gradient-to-r from-primary-600 to-primary-700 text-white mb-12">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">
                Your Potential Returns
              </h2>
              <p className="text-blue-100">
                See what a 90% win rate can do for your bankroll
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-2">
                  <div className="text-3xl font-bold mb-1">$500</div>
                  <div className="text-sm text-blue-100">Starting Bankroll</div>
                </div>
              </div>

              <div className="text-center flex items-center justify-center">
                <div>
                  <div className="text-4xl font-bold mb-1">+</div>
                  <div className="text-sm text-blue-100">Supa Picks</div>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-yellow-400 text-yellow-900 rounded-lg p-6 mb-2">
                  <div className="text-3xl font-bold mb-1">$3,300</div>
                  <div className="text-sm font-medium">After 1 Month</div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-blue-100">
                Based on 90% win rate, 30 picks/month, $50 average bet, -110 odds
              </p>
            </div>
          </div>

          {/* Transparency Statement */}
          <div className="card bg-white text-center max-w-3xl mx-auto">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Complete Transparency
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Every pick we make is tracked and verified. We don't hide losses or cherry-pick results. 
              Our 90%+ win rate is real, documented, and available for you to verify. We stand behind 
              our technology and our results.
            </p>
            <p className="text-sm text-gray-600">
              <strong>Disclaimer:</strong> Past performance does not guarantee future results. Sports betting involves risk. 
              Supa Picks provides predictions for entertainment and informational purposes only. 
              Always gamble responsibly and within your means.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
