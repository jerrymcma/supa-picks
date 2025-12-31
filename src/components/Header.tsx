'use client';

import Link from 'next/link';
import { useUser } from '@/hooks/useUser';
import { Trophy, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const { user, isSubscribed } = useUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Trophy className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">
              Win<span className="text-primary-600">Picks</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link
              href="/picks"
              className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              Today's Picks
            </Link>
            <Link
              href="/sports"
              className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              Sports
            </Link>
            <Link
              href="/performance"
              className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              Track Record
            </Link>
            <Link
              href="/pricing"
              className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              Pricing
            </Link>
          </div>

          {/* User Menu */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            {user ? (
              <>
                {isSubscribed && (
                  <span className="badge bg-success-100 text-success-800 border border-success-200">
                    Premium
                  </span>
                )}
                <Link
                  href="/dashboard"
                  className="btn btn-primary btn-sm"
                >
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="btn btn-primary btn-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden rounded-md p-2 text-gray-700 hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-1 border-t border-gray-200">
            <Link
              href="/picks"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setMobileMenuOpen(false)}
            >
              Today's Picks
            </Link>
            <Link
              href="/sports"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sports
            </Link>
            <Link
              href="/performance"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setMobileMenuOpen(false)}
            >
              Track Record
            </Link>
            <Link
              href="/pricing"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <div className="pt-4 space-y-2">
              {user ? (
                <Link
                  href="/dashboard"
                  className="block btn btn-primary btn-md w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="block btn btn-secondary btn-md w-full"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    className="block btn btn-primary btn-md w-full"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
