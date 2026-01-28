import React, { useState } from 'react';
import { marketPairs } from '../data/marketData';

const MarketOverview = ({ darkMode, onSelectPair }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('volume');
  const [viewMode, setViewMode] = useState('table');
  const [selectedPairs, setSelectedPairs] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  const filteredPairs = marketPairs
    .filter(pair => 
      pair.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(pair => !showFavorites || selectedPairs.includes(pair.symbol))
    .sort((a, b) => {
      switch(sortBy) {
        case 'price':
          return b.price - a.price;
        case 'change':
          return b.change - a.change;
        case 'volume':
          return parseFloat(b.volume.replace('B', '').replace('M', '')) - 
                 parseFloat(a.volume.replace('B', '').replace('M', ''));
        default:
          return 0;
      }
    });

  const formatVolume = (volume) => {
    if (volume.includes('B')) return `${parseFloat(volume)}B`;
    return `${parseFloat(volume)}M`;
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    console.log('Searching for:', e.target.value);
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    console.log('Sorting by:', sort);
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    console.log('View mode changed to:', mode);
  };

  const handlePairClick = (pair) => {
    console.log('Pair selected:', pair.symbol);
    onSelectPair(pair.symbol);
  };

  const toggleFavorite = (pairSymbol) => {
    setSelectedPairs(prev => 
      prev.includes(pairSymbol) 
        ? prev.filter(p => p !== pairSymbol)
        : [...prev, pairSymbol]
    );
    console.log('Favorite toggled for:', pairSymbol);
  };

  const toggleShowFavorites = () => {
    setShowFavorites(!showFavorites);
    console.log('Show favorites:', !showFavorites);
  };

  const handleRefresh = () => {
    console.log('Market data refreshed');
    // Add refresh functionality
  };

  const handleExport = () => {
    console.log('Market data exported');
    // Add export functionality
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
          Market Overview
        </h2>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <input
            type="text"
            placeholder="Search pairs..."
            value={searchTerm}
            onChange={handleSearch}
            className={`px-4 py-2 rounded-xl border-2 transition-all duration-200 focus:ring-2 focus:ring-accent focus:border-transparent ${
              darkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
            }`}
          />
          
          <select
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
            className={`px-4 py-2 rounded-xl border-2 transition-all duration-200 focus:ring-2 focus:ring-accent focus:border-transparent ${
              darkMode 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          >
            <option value="volume">Sort by Volume</option>
            <option value="price">Sort by Price</option>
            <option value="change">Sort by Change</option>
          </select>

          <button
            onClick={() => toggleShowFavorites()}
            className={`px-4 py-2 rounded-xl border-2 transition-all duration-200 ${
              showFavorites
                ? 'bg-accent text-white border-accent'
                : darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
            }`}
          >
            ⭐ {showFavorites ? 'All' : 'Favorites'}
          </button>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-2">
          <button
            onClick={() => handleViewModeChange('table')}
            className={`px-3 py-1 rounded-lg text-sm font-bold transition-all duration-200 ${
              viewMode === 'table'
                ? 'bg-accent text-white'
                : darkMode 
                  ? 'bg-gray-700 text-gray-300' 
                  : 'bg-gray-200 text-gray-700'
            }`}
          >
            📊 Table
          </button>
          <button
            onClick={() => handleViewModeChange('grid')}
            className={`px-3 py-1 rounded-lg text-sm font-bold transition-all duration-200 ${
              viewMode === 'grid'
                ? 'bg-accent text-white'
                : darkMode 
                  ? 'bg-gray-700 text-gray-300' 
                  : 'bg-gray-200 text-gray-700'
            }`}
          >
            ⚡ Grid
          </button>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={handleRefresh}
            className="px-3 py-1 rounded-lg text-sm font-bold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200"
          >
            🔄 Refresh
          </button>
          <button
            onClick={handleExport}
            className="px-3 py-1 rounded-lg text-sm font-bold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200"
          >
            📥 Export
          </button>
        </div>
      </div>

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="overflow-x-auto">
          <div className="min-w-full">
            <div className="grid grid-cols-6 gap-4 text-sm font-bold text-gray-600 dark:text-gray-400 pb-3 border-b border-gray-200 dark:border-gray-600">
              <div>Pair</div>
              <div className="text-right">Price</div>
              <div className="text-right">24h Change</div>
              <div className="text-right">24h High</div>
              <div className="text-right">24h Low</div>
              <div className="text-right">Volume</div>
            </div>
            
            <div className="space-y-2">
              {filteredPairs.map((pair, index) => (
                <div
                  key={pair.symbol}
                  className="grid grid-cols-6 gap-4 p-4 rounded-xl cursor-pointer transition-all duration-200 transform hover:scale-[1.02] group"
                >
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(pair.symbol);
                      }}
                      className="text-lg hover:scale-125 transition-transform"
                    >
                      {selectedPairs.includes(pair.symbol) ? '⭐' : '☆'}
                    </button>
                    <span 
                      className="font-semibold text-gray-900 dark:text-white hover:text-accent dark:hover:text-accent transition-colors"
                      onClick={() => handlePairClick(pair)}
                    >
                      {pair.symbol}
                    </span>
                  </div>
                  <div 
                    className="text-right font-mono text-gray-900 dark:text-white hover:text-accent dark:hover:text-accent transition-colors cursor-pointer"
                    onClick={() => handlePairClick(pair)}
                  >
                    ${pair.price.toFixed(pair.price < 1 ? 4 : 2)}
                  </div>
                  <div className={`text-right font-bold ${pair.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {pair.change >= 0 ? '+' : ''}{pair.change.toFixed(2)}%
                  </div>
                  <div className="text-right font-mono text-gray-600 dark:text-gray-400">
                    ${pair.high24h.toFixed(2)}
                  </div>
                  <div className="text-right font-mono text-gray-600 dark:text-gray-400">
                    ${pair.low24h.toFixed(2)}
                  </div>
                  <div className="text-right font-mono text-gray-600 dark:text-gray-400">
                    {formatVolume(pair.volume)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredPairs.map((pair) => (
            <div
              key={pair.symbol}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
              onClick={() => handlePairClick(pair)}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{pair.symbol}</h3>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${pair.price.toFixed(pair.price < 1 ? 4 : 2)}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(pair.symbol);
                  }}
                  className="text-xl hover:scale-125 transition-transform"
                >
                  {selectedPairs.includes(pair.symbol) ? '⭐' : '☆'}
                </button>
              </div>
              
              <div className={`text-sm font-bold mb-2 ${pair.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {pair.change >= 0 ? '+' : ''}{pair.change.toFixed(2)}%
              </div>
              
              <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                <div className="flex justify-between">
                  <span>High:</span>
                  <span>${pair.high24h.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Low:</span>
                  <span>${pair.low24h.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Volume:</span>
                  <span>{formatVolume(pair.volume)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredPairs.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            No pairs found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filters
          </p>
        </div>
      )}
    </div>
  );
};

export default MarketOverview;
