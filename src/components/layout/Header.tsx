'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-linear-to-b from-black/80 to-transparent backdrop-blur-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-12">
            <h1
              className="text-3xl font-bold text-white cursor-pointer hover:text-cyan-400 transition-colors duration-300"
              onClick={() => router.push('/home')}
            >
              StreamFlix
            </h1>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-12">
              <button
                onClick={() => router.push('/home')}
                className="text-white hover:text-cyan-400 transition-colors duration-300 font-medium"
              >
                Home
              </button>
              <button className="text-white/70 hover:text-white transition-colors duration-300 font-medium">
                Movies
              </button>
              <button className="text-white/70 hover:text-white transition-colors duration-300 font-medium">
                TV Shows
              </button>
              <button className="text-white/70 hover:text-white transition-colors duration-300 font-medium">
                My List
              </button>
            </nav>
          </div>

          {/* User Profile */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <button className="p-2 text-white/80 hover:text-white transition-colors duration-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center space-x-2 p-2 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-colors duration-300 border border-white/20"
              >
                <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 via-transparent to-purple-500/10 opacity-50"></div>
                <div className="w-8 h-8 flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <span className="text-white text-sm hidden md:block">
                  {user?.name || 'User'}
                </span>
                <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showProfileDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-900/95 backdrop-blur-lg rounded-xl border border-white/20 shadow-xl overflow-hidden">
                  <div className="p-4 border-b border-white/10">
                    <p className="text-white font-semibold">{user?.name}</p>
                    <p className="text-white/60 text-sm">{user?.email}</p>
                    <p className="text-cyan-400 text-xs mt-1">ID: {user?.user_id}</p>
                  </div>
                  <div className="py-2">
                    <button className="w-full px-4 py-2 text-left text-white/80 hover:bg-white/10 hover:text-white transition-colors duration-300">
                      Account Settings
                    </button>
                    <button className="w-full px-4 py-2 text-left text-white/80 hover:bg-white/10 hover:text-white transition-colors duration-300">
                      My Favorites
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left text-red-400 hover:bg-red-500/10 transition-colors duration-300"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop for dropdown */}
      {showProfileDropdown && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setShowProfileDropdown(false)}
        />
      )}
    </header>
  );
}
