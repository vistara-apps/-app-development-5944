import React from 'react';
import { Check, AlertTriangle, Shield } from 'lucide-react';

const SecurityChecklist = ({ items, completedItems, onToggle, variant = 'checklist' }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-400';
      case 'medium':
        return 'text-yellow-400';
      case 'low':
        return 'text-green-400';
      default:
        return 'text-white/70';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="w-4 h-4" />;
      case 'medium':
        return <Shield className="w-4 h-4" />;
      default:
        return <Shield className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isCompleted = completedItems.includes(item.id);
        
        return (
          <div
            key={item.id}
            className={`flex items-start space-x-3 p-3 rounded-lg transition-colors cursor-pointer ${
              isCompleted ? 'bg-green-500/10 border border-green-500/20' : 'bg-white/5 hover:bg-white/10'
            }`}
            onClick={() => onToggle(item.id)}
          >
            <div className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
              isCompleted 
                ? 'bg-green-500 border-green-500' 
                : 'border-white/30 hover:border-white/50'
            }`}>
              {isCompleted && <Check className="w-3 h-3 text-white" />}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className={`text-sm ${isCompleted ? 'text-white line-through' : 'text-white'}`}>
                  {item.text}
                </span>
                <div className={`flex items-center space-x-1 ${getPriorityColor(item.priority)}`}>
                  {getPriorityIcon(item.priority)}
                  <span className="text-xs capitalize">{item.priority}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SecurityChecklist;