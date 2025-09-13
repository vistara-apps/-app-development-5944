import React from 'react';

const LearningPathProgress = ({ progress, variant = 'linear' }) => {
  if (variant === 'circular') {
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = `${(progress / 100) * circumference} ${circumference}`;

    return (
      <div className="w-12 h-12 relative">
        <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 48 48">
          <circle
            cx="24"
            cy="24"
            r={radius}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="3"
            fill="none"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            stroke="white"
            strokeWidth="3"
            fill="none"
            strokeDasharray={strokeDasharray}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-semibold text-xs">{Math.round(progress)}%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="w-full bg-white/20 rounded-full h-2">
        <div
          className="bg-accent h-2 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default LearningPathProgress;