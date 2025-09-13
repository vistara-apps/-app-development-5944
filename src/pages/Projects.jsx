import React, { useState } from 'react';
import { Search, TrendingUp, TrendingDown, Eye, Star } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('marketCap');
  const { user } = useUser();

  const projects = [
    {
      projectId: 'project_1',
      name: 'Ethereum',
      ticker: 'ETH',
      description: 'The world\'s programmable blockchain platform for decentralized applications',
      keyMetrics: { 
        marketCap: '$280B', 
        change24h: '+2.4%',
        price: '$2,340',
        volume: '$12.8B'
      },
      risks: ['Medium volatility', 'Regulatory uncertainty'],
      category: 'Layer 1'
    },
    {
      projectId: 'project_2',
      name: 'Polygon',
      ticker: 'MATIC',
      description: 'Ethereum scaling and infrastructure development platform',
      keyMetrics: { 
        marketCap: '$8.2B', 
        change24h: '+5.1%',
        price: '$0.89',
        volume: '$425M'
      },
      risks: ['Competition from other Layer 2s'],
      category: 'Layer 2'
    },
    {
      projectId: 'project_3',
      name: 'Chainlink',
      ticker: 'LINK',
      description: 'Decentralized oracle network connecting blockchains to real-world data',
      keyMetrics: { 
        marketCap: '$7.8B', 
        change24h: '-1.2%',
        price: '$13.45',
        volume: '$289M'
      },
      risks: ['Oracle centralization concerns'],
      category: 'Oracle'
    },
    {
      projectId: 'project_4',
      name: 'Uniswap',
      ticker: 'UNI',
      description: 'Leading decentralized exchange protocol on Ethereum',
      keyMetrics: { 
        marketCap: '$5.1B', 
        change24h: '+3.8%',
        price: '$6.78',
        volume: '$156M'
      },
      risks: ['Competition from CEXs', 'Regulatory pressure'],
      category: 'DeFi'
    },
    {
      projectId: 'project_5',
      name: 'Solana',
      ticker: 'SOL',
      description: 'High-performance blockchain supporting crypto apps and marketplaces',
      keyMetrics: { 
        marketCap: '$45.2B', 
        change24h: '+7.3%',
        price: '$98.45',
        volume: '$2.1B'
      },
      risks: ['Network stability issues', 'Centralization concerns'],
      category: 'Layer 1'
    },
    {
      projectId: 'project_6',
      name: 'Aave',
      ticker: 'AAVE',
      description: 'Open source and non-custodial liquidity protocol',
      keyMetrics: { 
        marketCap: '$2.8B', 
        change24h: '+4.2%',
        price: '$178.90',
        volume: '$89M'
      },
      risks: ['Smart contract risk', 'Liquidation risks'],
      category: 'DeFi'
    }
  ];

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.ticker.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === 'marketCap') {
      const aValue = parseFloat(a.keyMetrics.marketCap.replace(/[$B]/g, ''));
      const bValue = parseFloat(b.keyMetrics.marketCap.replace(/[$B]/g, ''));
      return bValue - aValue;
    }
    if (sortBy === 'change24h') {
      const aValue = parseFloat(a.keyMetrics.change24h.replace('%', ''));
      const bValue = parseFloat(b.keyMetrics.change24h.replace('%', ''));
      return bValue - aValue;
    }
    return 0;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="glass-effect rounded-xl p-6 md:p-8">
        <h1 className="text-4xl font-bold text-white mb-2">Project Analysis</h1>
        <p className="text-white/80 text-base leading-6">
          Discover and analyze promising crypto projects with AI-powered insights
        </p>
      </div>

      {/* Market Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <span className="text-white/70 text-sm">Market Trend</span>
          </div>
          <div className="text-2xl font-bold text-white">Bullish</div>
          <div className="text-green-400 text-sm">+4.2% today</div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Eye className="w-5 h-5 text-blue-400" />
            <span className="text-white/70 text-sm">Projects Tracked</span>
          </div>
          <div className="text-2xl font-bold text-white">{projects.length}</div>
          <div className="text-white/70 text-sm">Active monitoring</div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Star className="w-5 h-5 text-yellow-400" />
            <span className="text-white/70 text-sm">Watchlist</span>
          </div>
          <div className="text-2xl font-bold text-white">{user.watchlist.length}</div>
          <div className="text-white/70 text-sm">Projects saved</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="glass-effect rounded-xl p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/40"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40"
          >
            <option value="marketCap" className="bg-primary text-white">Market Cap</option>
            <option value="change24h" className="bg-primary text-white">24h Change</option>
          </select>
        </div>
      </div>

      {/* Premium Notice */}
      {user.subscriptionTier === 'free' && (
        <div className="glass-effect rounded-xl p-4 border border-yellow-500/30">
          <p className="text-white/80 text-sm">
            🔓 Unlock detailed AI analysis, risk assessments, and unlimited project tracking with Premium
          </p>
        </div>
      )}

      {/* Projects Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white">All Projects</h2>
          <span className="text-white/70 text-sm">
            {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} found
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProjects.map((project, index) => (
            <ProjectCard 
              key={project.projectId} 
              project={project}
              showDetailedMetrics={user.subscriptionTier === 'premium' || index < 3}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;