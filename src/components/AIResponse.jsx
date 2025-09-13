import React from 'react';
import { Bot, Lightbulb } from 'lucide-react';

const AIResponse = ({ content, variant = 'text' }) => {
  if (variant === 'list') {
    return (
      <div className="bg-white/5 rounded-lg p-4 border border-white/10">
        <div className="flex items-start space-x-3">
          <Bot className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h4 className="text-white font-medium mb-2">AI Recommendations</h4>
            <ul className="space-y-2">
              {content.items?.map((item, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <Lightbulb className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                  <span className="text-white/80 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/5 rounded-lg p-4 border border-white/10">
      <div className="flex items-start space-x-3">
        <Bot className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
        <div className="flex-1">
          <p className="text-white/80 text-sm leading-relaxed">
            {content.content || content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIResponse;