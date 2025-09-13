import React from 'react';
import { Play, FileText, Clock, Lock, CheckCircle } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

const LessonCard = ({ lesson, variant = 'small', isLocked = false }) => {
  const { markLessonComplete, isLessonCompleted } = useUser();
  const completed = isLessonCompleted(lesson.lessonId);

  const handleStartLesson = () => {
    if (!isLocked && !completed) {
      // Simulate lesson completion after a short delay
      setTimeout(() => {
        markLessonComplete(lesson.lessonId);
      }, 1000);
    }
  };

  const isSmallVariant = variant === 'small';

  return (
    <div className={`glass-effect rounded-xl p-4 md:p-6 hover:bg-white/15 transition-colors ${
      isLocked ? 'opacity-60' : ''
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          {lesson.contentType === 'video' ? (
            <Play className="w-5 h-5 text-accent" />
          ) : (
            <FileText className="w-5 h-5 text-accent" />
          )}
          <span className="text-accent text-sm font-medium">
            {lesson.contentType === 'video' ? 'Video' : 'Article'}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-white/50" />
          <span className="text-white/70 text-sm">{lesson.duration}m</span>
        </div>
      </div>

      <h3 className={`font-semibold text-white mb-2 ${
        isSmallVariant ? 'text-base' : 'text-lg'
      }`}>
        {lesson.title}
      </h3>
      
      <p className={`text-white/70 mb-4 ${
        isSmallVariant ? 'text-sm' : 'text-base'
      }`}>
        {lesson.description}
      </p>

      <div className="flex items-center justify-between">
        <button
          onClick={handleStartLesson}
          disabled={isLocked}
          className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
            completed
              ? 'text-green-400'
              : isLocked
              ? 'text-white/50 cursor-not-allowed'
              : 'text-white hover:text-accent'
          }`}
        >
          {isLocked ? (
            <>
              <Lock className="w-4 h-4" />
              <span>Premium</span>
            </>
          ) : completed ? (
            <>
              <CheckCircle className="w-4 h-4" />
              <span>Completed</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              <span>Start Lesson</span>
            </>
          )}
        </button>
        
        {!isSmallVariant && (
          <span className="text-white/50 text-xs">
            {lesson.category || 'General'}
          </span>
        )}
      </div>
    </div>
  );
};

export default LessonCard;