import Link from 'next/link';
import { Trophy } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Trophy className="h-8 w-8 text-primary-500" />
              <span className="text-xl font-bold text-white">
                Win<span className="text-primary-500">Picks</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 mb-4 max-w-md">
              AI-powered sports betting analytics delivering 90%+ winning pick rates. 
              Get the edge you need with cutting-edge data analysis technology.
            </p>
            <p className="text-xs text-gray-500">
              <strong>Disclaimer:</strong> Supa Picks provides sports predictions and analytics for entertainment and informational purposes. 
              We do not place bets or process gambling transactions. Users are responsible for their own betting decisions and should gamble responsibly.
            </p>
          </div>

          {/* Sports */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Sports
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/sports/mlb" className="text-sm hover:text-white transition-colors">
                  ⚾ MLB
                </Link>
              </li>
              <li>
                <Link href="/sports/nba" className="text-sm hover:text-white transition-colors">
                  🏀 NBA
                </Link>
              </li>
              <li>
                <Link href="/sports/nfl" className="text-sm hover:text-white transition-colors">
                  🏈 NFL
                </Link>
              </li>
              <li>
                <Link href="/sports/pga" className="text-sm hover:text-white transition-colors">
                  ⛳ PGA
                </Link>
              </li>
              <li>
                <Link href="/sports/nascar" className="text-sm hover:text-white transition-colors">
                  🏎️ NASCAR
                </Link>
              </li>
              <li>
                <Link href="/sports/flex" className="text-sm hover:text-white transition-colors">
                  🎯 Flex
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/performance" className="text-sm hover:text-white transition-colors">
                  Track Record
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} Supa Picks. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-xs text-gray-500 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-xs text-gray-500 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/responsible-gaming" className="text-xs text-gray-500 hover:text-white transition-colors">
                Responsible Gaming
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
