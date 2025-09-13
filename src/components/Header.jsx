import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Hexagon, User, Crown } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

const Header = () => {
  const location = useLocation();
  const { user, updateUser } = useUser();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: null },
    { name: 'Learning', href: '/learning', icon: null },
    { name: 'Projects', href: '/projects', icon: null },
    { name: 'Security', href: '/security', icon: null },
  ];

  const toggleSubscription = () => {
    const newTier = user.subscriptionTier === 'free' ? 'premium' : 'free';
    updateUser({ subscriptionTier: newTier });
  };

  return (
    <header className="glass-effect border-b border-white/20">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Hexagon className="w-8 h-8 text-white" />
            <span className="text-xl font-bold text-white">CryptoSynth</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === item.href
                    ? 'text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleSubscription}
              className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                user.subscriptionTier === 'premium'
                  ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                  : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
              }`}
            >
              {user.subscriptionTier === 'premium' ? (
                <>
                  <Crown className="w-3 h-3" />
                  <span>Premium</span>
                </>
              ) : (
                <span>Upgrade</span>
              )}
            </button>
            
            <div className="flex items-center space-x-2">
              <User className="w-5 h-5 text-white/70" />
              <span className="text-sm text-white/70 hidden sm:block">{user.email}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;