import React from 'react';
import { TrendingUp, TrendingDown, Eye, EyeOff, Lock } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

const ProjectCard = ({ project, showDetailedMetrics = true }) => {
  const { addToWatchlist, removeFromWatchlist, isProjectWatched } = useUser();
  const isWatched = isProjectWatched(project.projectId);
  const isPositiveChange = project.keyMetrics.change24h.startsWith('+');

  const handleWatchlistToggle = () => {
    if (isWatched) {
      removeFromWatchlist(project.projectId);
    } else {
      addToWatchlist(project.projectId);
    }
  };

  return (
    <div className="glass-effect rounded-xl p-6 hover:bg-white/15 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="text-lg font-semibold text-white">{project.name}</h3>
            <span className="text-white/70 text-sm">({project.ticker})</span>
          </div>
          {project.category && (
            <span className="inline-block bg-white/10 text-white/70 px-2 py-1 rounded text-xs">
              {project.category}
            </span>
          )}
        </div>
        
        <button
          onClick={handleWatchlistToggle}
          className="text-white/70 hover:text-white transition-colors"
        >
          {isWatched ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
        </button>
      </div>

      <p className="text-white/70 text-sm mb-4 line-clamp-2">
        {project.description}
      </p>

      {showDetailedMetrics ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-white/50 text-xs mb-1">Market Cap</div>
              <div className="text-white font-medium">{project.keyMetrics.marketCap}</div>
            </div>
            <div>
              <div className="text-white/50 text-xs mb-1">24h Change</div>
              <div className={`font-medium flex items-center space-x-1 ${
                isPositiveChange ? 'text-green-400' : 'text-red-400'
              }`}>
                {isPositiveChange ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span>{project.keyMetrics.change24h}</span>
              </div>
            </div>
          </div>

          {project.keyMetrics.price && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-white/50 text-xs mb-1">Price</div>
                <div className="text-white font-medium">{project.keyMetrics.price}</div>
              </div>
              <div>
                <div className="text-white/50 text-xs mb-1">Volume</div>
                <div className="text-white font-medium">{project.keyMetrics.volume}</div>
              </div>
            </div>
          )}

          {project.risks && project.risks.length > 0 && (
            <div>
              <div className="text-white/50 text-xs mb-2">Key Risks</div>
              <div className="space-y-1">
                {project.risks.slice(0, 2).map((risk, index) => (
                  <div key={index} className="text-orange-300 text-xs">
                    • {risk}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-center justify-center py-8 border border-white/20 rounded-lg">
          <div className="text-center">
            <Lock className="w-8 h-8 text-white/50 mx-auto mb-2" />
            <p className="text-white/70 text-sm">Detailed metrics</p>
            <p className="text-white/50 text-xs">Premium feature</p>
          </div>
        </div>
      )}

      <button className="w-full mt-4 bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
        View Analysis
      </button>
    </div>
  );
};

export default ProjectCard;