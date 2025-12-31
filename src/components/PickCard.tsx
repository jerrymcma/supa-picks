'use client';

import { Pick } from '@/types';
import { 
  formatDateTime, 
  getSportEmoji, 
  getSportColor, 
  getConfidenceColor,
  formatOdds,
} from '@/utils/helpers';
import { Lock, TrendingUp, Calendar, Target } from 'lucide-react';
import Link from 'next/link';

interface PickCardProps {
  pick: Pick;
  showLocked?: boolean;
}

export default function PickCard({ pick, showLocked = false }: PickCardProps) {
  const isLocked = showLocked && pick.is_premium;

  return (
    <div className="card hover:shadow-md transition-shadow duration-200 relative overflow-hidden">
      {/* Sport Category Badge */}
      <div className={`absolute top-0 right-0 ${getSportColor(pick.sport_category)} text-white px-3 py-1 rounded-bl-lg text-xs font-semibold`}>
        {getSportEmoji(pick.sport_category)} {pick.sport_category}
      </div>

      <div className="pt-6">
        {/* Event Info */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {pick.event_name}
          </h3>
          <div className="flex items-center text-sm text-gray-600 space-x-4">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              {formatDateTime(pick.event_date)}
            </div>
          </div>
        </div>

        {/* Pick Details */}
        {isLocked ? (
          <div className="bg-gray-50 rounded-lg p-6 text-center border-2 border-dashed border-gray-300">
            <Lock className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-900 mb-1">
              Premium Pick
            </p>
            <p className="text-xs text-gray-600 mb-4">
              Subscribe to unlock this high-confidence pick
            </p>
            <Link
              href="/pricing"
              className="btn btn-primary btn-sm"
            >
              Unlock Premium Picks
            </Link>
          </div>
        ) : (
          <>
            {/* Pick Value */}
            <div className="bg-primary-50 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-primary-700 uppercase tracking-wide">
                  Our Pick
                </span>
                <span className={`badge ${getConfidenceColor(pick.confidence)} border`}>
                  {pick.confidence.toUpperCase()}
                </span>
              </div>
              <p className="text-xl font-bold text-primary-900 mb-1">
                {pick.pick_value}
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-primary-700">{pick.pick_type.replace('_', ' ').toUpperCase()}</span>
                <span className="font-semibold text-primary-900">{formatOdds(pick.odds)}</span>
              </div>
            </div>

            {/* Confidence Score */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-700 font-medium flex items-center">
                  <Target className="h-4 w-4 mr-1" />
                  Confidence Score
                </span>
                <span className="font-bold text-gray-900">{pick.confidence_score}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-success-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${pick.confidence_score}%` }}
                />
              </div>
            </div>

            {/* Analysis */}
            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-start mb-2">
                <TrendingUp className="h-4 w-4 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-medium text-gray-700 mb-1">Analysis</p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {pick.analysis}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
