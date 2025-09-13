import React, { useState } from 'react';
import { Shield, Lock, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react';
import SecurityChecklist from '../components/SecurityChecklist';

const Security = () => {
  const [completedItems, setCompletedItems] = useState([]);

  const securityGuides = [
    {
      id: 'wallet-setup',
      title: 'Setting Up a Secure Wallet',
      description: 'Step-by-step guide to creating and securing your first crypto wallet',
      difficulty: 'Beginner',
      estimatedTime: '10 minutes',
      steps: [
        'Choose a reputable wallet provider',
        'Download from official sources only',
        'Create a strong password',
        'Write down your seed phrase offline',
        'Store seed phrase in a secure location',
        'Enable two-factor authentication',
        'Test wallet with small amount first'
      ]
    },
    {
      id: 'private-key-management',
      title: 'Private Key Management',
      description: 'Best practices for protecting your private keys and seed phrases',
      difficulty: 'Intermediate',
      estimatedTime: '15 minutes',
      steps: [
        'Never share your private keys',
        'Use hardware wallets for large amounts',
        'Create multiple backups of seed phrases',
        'Store backups in different locations',
        'Consider using a safety deposit box',
        'Use metal storage for seed phrases',
        'Regularly verify backup integrity'
      ]
    },
    {
      id: 'scam-prevention',
      title: 'Recognizing Common Scams',
      description: 'Learn to identify and avoid cryptocurrency scams and phishing attempts',
      difficulty: 'Beginner',
      estimatedTime: '12 minutes',
      steps: [
        'Always verify website URLs',
        'Be suspicious of guaranteed returns',
        'Never send crypto to claim rewards',
        'Verify social media accounts',
        'Double-check wallet addresses',
        'Be wary of urgent requests',
        'Research before investing'
      ]
    }
  ];

  const essentialChecklist = [
    { id: 'secure-wallet', text: 'Set up a hardware or reputable software wallet', priority: 'high' },
    { id: 'backup-seed', text: 'Back up your seed phrase in multiple secure locations', priority: 'high' },
    { id: 'enable-2fa', text: 'Enable two-factor authentication on all accounts', priority: 'high' },
    { id: 'verify-addresses', text: 'Always verify recipient addresses before sending', priority: 'medium' },
    { id: 'regular-updates', text: 'Keep wallet software updated', priority: 'medium' },
    { id: 'test-transactions', text: 'Test with small amounts first', priority: 'medium' },
    { id: 'cold-storage', text: 'Use cold storage for long-term holdings', priority: 'low' },
    { id: 'multiple-wallets', text: 'Consider using multiple wallets for different purposes', priority: 'low' }
  ];

  const toggleChecklistItem = (itemId) => {
    setCompletedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="glass-effect rounded-xl p-6 md:p-8">
        <div className="flex items-center space-x-3 mb-4">
          <Shield className="w-8 h-8 text-white" />
          <h1 className="text-4xl font-bold text-white">Security Hub</h1>
        </div>
        <p className="text-white/80 text-base leading-6">
          Protect your digital assets with proven security practices and step-by-step guides
        </p>
      </div>

      {/* Security Score */}
      <div className="glass-effect rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Your Security Score</h2>
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-white">
              {Math.round((completedItems.length / essentialChecklist.length) * 100)}%
            </div>
            <div className="w-12 h-12 relative">
              <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 48 48">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="3"
                  fill="none"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="white"
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray={`${(completedItems.length / essentialChecklist.length) * 126} 126`}
                  className="transition-all duration-500"
                />
              </svg>
            </div>
          </div>
        </div>
        <p className="text-white/70 text-sm">
          Complete the essential security checklist to improve your score
        </p>
      </div>

      {/* Essential Security Checklist */}
      <div className="glass-effect rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Essential Security Checklist</h2>
        <SecurityChecklist 
          items={essentialChecklist}
          completedItems={completedItems}
          onToggle={toggleChecklistItem}
          variant="checklist"
        />
      </div>

      {/* Security Alert */}
      <div className="glass-effect rounded-xl p-6 border border-orange-500/30">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Security Alert</h3>
            <p className="text-white/80 text-sm mb-4">
              Recent phishing attacks targeting crypto users have increased. Always verify URLs and never enter your seed phrase on websites.
            </p>
            <button className="text-orange-400 hover:text-orange-300 text-sm font-medium">
              Learn more about current threats →
            </button>
          </div>
        </div>
      </div>

      {/* Security Guides */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-6">Security Guides</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityGuides.map((guide) => (
            <div key={guide.id} className="glass-effect rounded-xl p-6 hover:bg-white/15 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  guide.difficulty === 'Beginner' 
                    ? 'bg-green-500/20 text-green-300' 
                    : 'bg-yellow-500/20 text-yellow-300'
                }`}>
                  {guide.difficulty}
                </span>
                <span className="text-white/70 text-xs">{guide.estimatedTime}</span>
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">{guide.title}</h3>
              <p className="text-white/70 text-sm mb-4">{guide.description}</p>
              
              <div className="space-y-2 mb-4">
                {guide.steps.slice(0, 3).map((step, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs">{index + 1}</span>
                    </div>
                    <span className="text-white/70 text-sm">{step}</span>
                  </div>
                ))}
                {guide.steps.length > 3 && (
                  <div className="text-white/50 text-sm ml-6">
                    +{guide.steps.length - 3} more steps
                  </div>
                )}
              </div>
              
              <button className="flex items-center space-x-2 text-accent hover:text-accent/80 text-sm font-medium">
                <span>Start Guide</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Tips */}
      <div className="glass-effect rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Quick Security Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <Lock className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-white font-medium mb-1">Use Strong Passwords</h4>
              <p className="text-white/70 text-sm">Create unique, complex passwords for all your crypto accounts</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-white font-medium mb-1">Verify Everything</h4>
              <p className="text-white/70 text-sm">Double-check addresses, amounts, and website URLs before proceeding</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Security;