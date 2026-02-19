'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function LoginForm() {
  const [emailOrUserId, setEmailOrUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showDataInfo, setShowDataInfo] = useState(false);
  const { login, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await login(emailOrUserId, password);
      // Redirect will be handled by the auth context or router
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-pink-500/20 rounded-full blur-xl animate-pulse delay-500"></div>
      </div>
      
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md"></div>
      
      <div className="relative z-10 w-full max-w-md p-8">
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-8 relative overflow-hidden">
          {/* Glass effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 opacity-50"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-8">
              <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2 animate-pulse">
                StreamFlix
              </h1>
              <p className="text-white/80 text-sm">Welcome back to your entertainment</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Email or User ID
                </label>
                <input
                  type="text"
                  value={emailOrUserId}
                  onChange={(e) => setEmailOrUserId(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
                  placeholder="Enter your email or user ID"
                  required
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
                  placeholder="Enter your password"
                  required
                />
              </div>

              {error && (
                <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-3 backdrop-blur-sm">
                  <p className="text-red-200 text-sm flex items-center">
                    <span className="mr-2">⚠️</span>
                    {error}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-6 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:from-cyan-600 hover:via-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg relative overflow-hidden group"
              >
                <span className="relative z-10">
                  {isLoading ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      Signing in...
                    </>
                  ) : (
                    <>
                      <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                      Sign In
                    </>
                  )}
                </span>
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => setShowDataInfo(!showDataInfo)}
                className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors duration-300 underline decoration-2 hover:decoration-4"
              >
                📊 Where is my data stored?
              </button>
              
              {showDataInfo && (
                <div className="mt-4 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                  <h4 className="text-white font-semibold mb-2 text-cyan-400">🗄️ User Data Storage</h4>
                  <div className="text-white/80 text-sm space-y-2">
                    <p>🔐 <strong>Authentication:</strong> JWT tokens in localStorage</p>
                    <p>🗄️ <strong>Database:</strong> Aiven PostgreSQL (secure cloud)</p>
                    <p>🔒 <strong>Security:</strong> bcryptjs password hashing</p>
                    <p>📱 <strong>Storage:</strong> Encrypted passwords only</p>
                    <div className="mt-3 p-3 bg-black/20 rounded-lg">
                      <p className="text-xs text-white/60">✅ Your data is securely stored and encrypted</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 text-center">
                <p className="text-white/70">
                  Don't have an account?{' '}
                  <a href="/auth/register" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 font-medium">
                    Sign up
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
