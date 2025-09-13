import React, { useState } from 'react';
import { Hexagon, ArrowRight, Check } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState([]);
  const { updateUser } = useUser();

  const interests = [
    { id: 'blockchain-basics', name: 'Blockchain Basics', description: 'Understanding the fundamentals' },
    { id: 'defi', name: 'DeFi Fundamentals', description: 'Decentralized Finance concepts' },
    { id: 'nfts', name: 'NFTs', description: 'Non-Fungible Tokens and digital ownership' },
    { id: 'trading', name: 'Trading Strategies', description: 'Market analysis and trading' },
    { id: 'security', name: 'Security & Wallets', description: 'Protecting your digital assets' },
    { id: 'dao', name: 'DAOs', description: 'Decentralized Autonomous Organizations' }
  ];

  const toggleInterest = (interestId) => {
    setSelectedInterests(prev => 
      prev.includes(interestId)
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId]
    );
  };

  const handleComplete = () => {
    updateUser({ interests: selectedInterests });
    onComplete();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {step === 1 && (
          <div className="text-center animate-fadeIn">
            <div className="flex justify-center mb-8">
              <Hexagon className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-extrabold text-white mb-4">
              Welcome to CryptoSynth
            </h1>
            <p className="text-xl text-white/80 mb-8 max-w-lg mx-auto">
              Your AI Co-Pilot for Navigating the Crypto Frontier. Let's personalize your learning journey.
            </p>
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center space-x-2 bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="animate-slideUp">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-semibold text-white mb-4">
                What interests you most?
              </h2>
              <p className="text-white/80">
                Select topics you'd like to learn about. We'll create a personalized path for you.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {interests.map((interest) => (
                <button
                  key={interest.id}
                  onClick={() => toggleInterest(interest.id)}
                  className={`p-6 rounded-xl text-left transition-all ${
                    selectedInterests.includes(interest.id)
                      ? 'bg-white/20 border-2 border-white/40'
                      : 'glass-effect hover:bg-white/15'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {interest.name}
                      </h3>
                      <p className="text-white/70 text-sm">
                        {interest.description}
                      </p>
                    </div>
                    {selectedInterests.includes(interest.id) && (
                      <Check className="w-6 h-6 text-white flex-shrink-0" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 rounded-lg text-white border border-white/30 hover:bg-white/10 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleComplete}
                disabled={selectedInterests.length === 0}
                className="inline-flex items-center space-x-2 bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Continue</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;