import React, { useState } from 'react';
import { Search, Filter, Clock, Play, FileText } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import LessonCard from '../components/LessonCard';
import LearningPathProgress from '../components/LearningPathProgress';

const Learning = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { user } = useUser();

  const learningPaths = [
    {
      pathId: 'path_1',
      name: 'Blockchain Fundamentals',
      description: 'Master the basics of blockchain technology',
      suggestedOrder: ['lesson_1', 'lesson_2', 'lesson_3'],
      progress: 67
    },
    {
      pathId: 'path_2',
      name: 'DeFi Essentials',
      description: 'Understanding decentralized finance',
      suggestedOrder: ['lesson_4', 'lesson_5', 'lesson_6'],
      progress: 33
    }
  ];

  const allLessons = [
    {
      lessonId: 'lesson_1',
      title: 'What is Blockchain?',
      contentType: 'video',
      duration: 2,
      description: 'Learn the fundamental concepts behind blockchain technology',
      category: 'basics'
    },
    {
      lessonId: 'lesson_2',
      title: 'Understanding Wallets',
      contentType: 'text',
      duration: 3,
      description: 'How to safely store and manage your cryptocurrencies',
      category: 'security'
    },
    {
      lessonId: 'lesson_3',
      title: 'Cryptocurrency Mining',
      contentType: 'video',
      duration: 4,
      description: 'How new coins are created and validated',
      category: 'basics'
    },
    {
      lessonId: 'lesson_4',
      title: 'Introduction to DeFi',
      contentType: 'text',
      duration: 3,
      description: 'Decentralized Finance fundamentals',
      category: 'defi'
    },
    {
      lessonId: 'lesson_5',
      title: 'Liquidity Pools Explained',
      contentType: 'video',
      duration: 5,
      description: 'How liquidity pools work in DeFi protocols',
      category: 'defi'
    },
    {
      lessonId: 'lesson_6',
      title: 'NFT Marketplace Guide',
      contentType: 'text',
      duration: 4,
      description: 'How to buy, sell, and create NFTs',
      category: 'nfts'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Topics' },
    { id: 'basics', name: 'Blockchain Basics' },
    { id: 'defi', name: 'DeFi' },
    { id: 'nfts', name: 'NFTs' },
    { id: 'security', name: 'Security' }
  ];

  const filteredLessons = allLessons.filter(lesson => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lesson.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || lesson.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="glass-effect rounded-xl p-6 md:p-8">
        <h1 className="text-4xl font-bold text-white mb-2">Learning Hub</h1>
        <p className="text-white/80 text-base leading-6">
          Expand your crypto knowledge with AI-powered personalized learning paths
        </p>
      </div>

      {/* Learning Paths */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-6">Your Learning Paths</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {learningPaths.map((path) => (
            <div key={path.pathId} className="glass-effect rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">{path.name}</h3>
              <p className="text-white/70 text-sm mb-4">{path.description}</p>
              <LearningPathProgress progress={path.progress} variant="linear" />
              <div className="flex justify-between items-center mt-4">
                <span className="text-white/70 text-sm">
                  {Math.round(path.progress)}% Complete
                </span>
                <button className="text-accent hover:text-accent/80 text-sm font-medium">
                  Continue →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="glass-effect rounded-xl p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
            <input
              type="text"
              placeholder="Search lessons..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/40"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-white/70" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id} className="bg-primary text-white">
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Lessons Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white">All Lessons</h2>
          <span className="text-white/70 text-sm">
            {filteredLessons.length} lesson{filteredLessons.length !== 1 ? 's' : ''} found
          </span>
        </div>
        
        {user.subscriptionTier === 'free' && (
          <div className="glass-effect rounded-xl p-4 mb-6 border border-yellow-500/30">
            <p className="text-white/80 text-sm">
              🔓 Unlock all lessons and AI-powered recommendations with Premium for just $5/month
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredLessons.map((lesson, index) => (
            <LessonCard 
              key={lesson.lessonId} 
              lesson={lesson} 
              variant="large"
              isLocked={user.subscriptionTier === 'free' && index >= 3}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Learning;