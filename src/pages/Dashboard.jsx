import React from 'react';
import { ArrowRight, TrendingUp, BookOpen, Shield, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import LessonCard from '../components/LessonCard';
import ProjectCard from '../components/ProjectCard';
import AIResponse from '../components/AIResponse';

const Dashboard = () => {
  const { user, learningProgress } = useUser();
  
  const completedLessons = learningProgress.filter(p => p.completed).length;
  const progressPercentage = Math.round((completedLessons / 12) * 100);

  const recommendedLessons = [
    {
      lessonId: 'lesson_1',
      title: 'What is Blockchain?',
      contentType: 'video',
      duration: 2,
      description: 'Learn the fundamental concepts behind blockchain technology'
    },
    {
      lessonId: 'lesson_2',
      title: 'Understanding Wallets',
      contentType: 'text',
      duration: 3,
      description: 'How to safely store and manage your cryptocurrencies'
    }
  ];

  const trendingProjects = [
    {
      projectId: 'project_1',
      name: 'Ethereum',
      ticker: 'ETH',
      description: 'The world\'s programmable blockchain',
      keyMetrics: { marketCap: '$280B', change24h: '+2.4%' },
      risks: ['Medium']
    },
    {
      projectId: 'project_2',
      name: 'Polygon',
      ticker: 'MATIC',
      description: 'Ethereum scaling and infrastructure',
      keyMetrics: { marketCap: '$8.2B', change24h: '+5.1%' },
      risks: ['Low']
    }
  ];

  const aiInsight = {
    type: 'text',
    content: `Based on your interests in ${user.interests.join(', ')}, I recommend starting with blockchain fundamentals. You've completed ${completedLessons} lessons so far - great progress! Next, explore DeFi concepts to build on your foundation.`
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Section */}
      <div className="glass-effect rounded-xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              Welcome back!
            </h1>
            <p className="text-white/80 text-base leading-6">
              Continue your crypto learning journey with personalized recommendations.
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{completedLessons}</div>
              <div className="text-sm text-white/70">Lessons</div>
            </div>
            <div className="w-16 h-16 relative">
              <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="4"
                  fill="none"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="white"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={`${progressPercentage * 1.76} 176`}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-semibold text-sm">{progressPercentage}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="glass-effect rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Star className="w-5 h-5 text-yellow-400" />
          <h2 className="text-xl font-semibold text-white">AI Insights</h2>
        </div>
        <AIResponse content={aiInsight} />
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/learning"
          className="glass-effect rounded-xl p-6 hover:bg-white/15 transition-colors group"
        >
          <BookOpen className="w-8 h-8 text-white mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Continue Learning</h3>
          <p className="text-white/70 text-sm mb-4">
            Pick up where you left off with bite-sized lessons
          </p>
          <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          to="/projects"
          className="glass-effect rounded-xl p-6 hover:bg-white/15 transition-colors group"
        >
          <TrendingUp className="w-8 h-8 text-white mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Explore Projects</h3>
          <p className="text-white/70 text-sm mb-4">
            Discover promising crypto projects with AI analysis
          </p>
          <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          to="/security"
          className="glass-effect rounded-xl p-6 hover:bg-white/15 transition-colors group"
        >
          <Shield className="w-8 h-8 text-white mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Security Hub</h3>
          <p className="text-white/70 text-sm mb-4">
            Learn how to protect your digital assets
          </p>
          <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Recommended Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recommended Lessons */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-white">Recommended for You</h2>
            <Link
              to="/learning"
              className="text-white/70 hover:text-white transition-colors text-sm"
            >
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {recommendedLessons.map((lesson) => (
              <LessonCard key={lesson.lessonId} lesson={lesson} variant="small" />
            ))}
          </div>
        </div>

        {/* Trending Projects */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-white">Trending Projects</h2>
            <Link
              to="/projects"
              className="text-white/70 hover:text-white transition-colors text-sm"
            >
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {trendingProjects.map((project) => (
              <ProjectCard key={project.projectId} project={project} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;