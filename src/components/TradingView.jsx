import React, { useState } from 'react';

const TradingView = ({ darkMode, data }) => {
  const [timeframe, setTimeframe] = useState('1D');
  const [chartType, setChartType] = useState('candlestick');
  const [showIndicators, setShowIndicators] = useState(false);
  const [selectedIndicator, setSelectedIndicator] = useState('none');
  
  const timeframes = ['1H', '4H', '1D', '1W', '1M'];
  const chartTypes = ['candlestick', 'line', 'area'];
  const indicators = ['none', 'MA', 'RSI', 'MACD', 'BB', 'Volume'];

  const handleTimeframeChange = (tf) => {
    console.log(`Timeframe changed to: ${tf}`);
    setTimeframe(tf);
  };

  const handleChartTypeChange = (type) => {
    console.log(`Chart type changed to: ${type}`);
    setChartType(type);
  };

  const handleIndicatorChange = (indicator) => {
    console.log(`Indicator changed to: ${indicator}`);
    setSelectedIndicator(indicator);
  };

  const handleFullscreen = () => {
    console.log('Fullscreen mode toggled');
    // Add fullscreen functionality
  };

  const handleDownload = () => {
    console.log('Chart download initiated');
    // Add download functionality
  };

  const handleRefresh = () => {
    console.log('Chart data refreshed');
    // Add refresh functionality
  };

  const generateMockData = () => {
    const points = [];
    let currentPrice = data.currentPrice || 43250;
    
    for (let i = 0; i < 50; i++) {
      const variation = (Math.random() - 0.5) * 200;
      currentPrice = Math.max(40000, Math.min(46000, currentPrice + variation));
      points.push({
        x: i,
        y: currentPrice,
        timestamp: Date.now() - (50 - i) * 60000
      });
    }
    
    return points;
  };

  const chartData = generateMockData();
  const maxPrice = Math.max(...chartData.map(p => p.y));
  const minPrice = Math.min(...chartData.map(p => p.y));
  const priceRange = maxPrice - minPrice;

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
          Advanced Chart
        </h3>
        
        <div className="flex space-x-2">
          {/* Chart Type Selector */}
          <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            {chartTypes.map((type) => (
              <button
                key={type}
                onClick={() => handleChartTypeChange(type)}
                className={`px-3 py-1 rounded text-xs font-bold transition-all duration-200 ${
                  chartType === type
                    ? 'bg-white dark:bg-gray-600 text-accent dark:text-accent shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
                title={`Switch to ${type} chart`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
          
          {/* Timeframe Selector */}
          <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            {timeframes.map((tf) => (
              <button
                key={tf}
                onClick={() => handleTimeframeChange(tf)}
                className={`px-3 py-1 rounded text-xs font-bold transition-all duration-200 ${
                  timeframe === tf
                    ? 'bg-white dark:bg-gray-600 text-accent dark:text-accent shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
                title={`Switch to ${tf} timeframe`}
              >
                {tf}
              </button>
            ))}
          </div>

          {/* Indicator Toggle */}
          <button
            onClick={() => setShowIndicators(!showIndicators)}
            className={`px-3 py-1 rounded text-xs font-bold transition-all duration-200 ${
              showIndicators
                ? 'bg-accent text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
            title="Toggle indicators"
          >
            📊
          </button>

          {/* Action Buttons */}
          <button
            onClick={handleRefresh}
            className="px-3 py-1 rounded text-xs font-bold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200"
            title="Refresh chart"
          >
            🔄
          </button>

          <button
            onClick={handleDownload}
            className="px-3 py-1 rounded text-xs font-bold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200"
            title="Download chart"
          >
            📥
          </button>

          <button
            onClick={handleFullscreen}
            className="px-3 py-1 rounded text-xs font-bold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200"
            title="Fullscreen"
          >
            ⛶
          </button>
        </div>
      </div>

      {/* Indicator Selector */}
      {showIndicators && (
        <div className="flex items-center space-x-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">Indicators:</span>
          <div className="flex space-x-2">
            {indicators.map((indicator) => (
              <button
                key={indicator}
                onClick={() => handleIndicatorChange(indicator)}
                className={`px-3 py-1 rounded text-xs font-bold transition-all duration-200 ${
                  selectedIndicator === indicator
                    ? 'bg-accent text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {indicator === 'none' ? 'None' : indicator}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 relative bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-600">
        {/* Chart Grid */}
        <div className="absolute inset-0 grid grid-cols-10 grid-rows-6 pointer-events-none">
          {[...Array(60)].map((_, i) => (
            <div key={i} className="border-r border-b border-gray-100 dark:border-gray-700 opacity-30"></div>
          ))}
        </div>
        
        {/* Price Labels */}
        <div className="absolute left-0 top-0 h-full w-12 flex flex-col justify-between py-4 pointer-events-none">
          {[maxPrice, maxPrice - priceRange * 0.25, maxPrice - priceRange * 0.5, maxPrice - priceRange * 0.75, minPrice].map((price, i) => (
            <div key={i} className="text-xs text-gray-500 dark:text-gray-400 font-mono">
              ${price.toFixed(0)}
            </div>
          ))}
        </div>
        
        {/* Chart Area */}
        <div className="ml-16 h-full relative">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Grid Lines */}
            {[...Array(5)].map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={i * 25}
                x2="100"
                y2={i * 25}
                stroke={darkMode ? '#374151' : '#e5e7eb'}
                strokeWidth="0.5"
              />
            ))}
            
            {/* Price Line */}
            <polyline
              points={chartData.map((point, i) => 
                `${(i / (chartData.length - 1)) * 100},${100 - ((point.y - minPrice) / priceRange) * 100}`
              ).join(' ')}
              fill="none"
              stroke={darkMode ? '#f59e0b' : '#f59e0b'}
              strokeWidth="2"
            />
            
            {/* Area Fill */}
            {chartType === 'area' && (
              <polygon
                points={`${chartData.map((point, i) => 
                  `${(i / (chartData.length - 1)) * 100},${100 - ((point.y - minPrice) / priceRange) * 100}`
                ).join(' ')} 100,100 0,100`}
                fill={darkMode ? '#f59e0b' : '#f59e0b'}
                fillOpacity="0.1"
              />
            )}
            
            {/* Current Price Indicator */}
            <circle
              cx="100"
              cy={100 - ((chartData[chartData.length - 1]?.y - minPrice) / priceRange) * 100}
              r="2"
              fill={darkMode ? '#f59e0b' : '#f59e0b'}
            />
          </svg>
        </div>
        
        {/* Current Price Badge */}
        <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
          ${chartData[chartData.length - 1]?.y.toFixed(2)}
        </div>

        {/* Selected Indicator Overlay */}
        {selectedIndicator !== 'none' && (
          <div className="absolute top-4 left-4 bg-blue-500/20 dark:bg-blue-400/20 px-3 py-1 rounded-full text-xs font-bold text-blue-700 dark:text-blue-300">
            {selectedIndicator} Active
          </div>
        )}
      </div>
      
      {/* Volume Bars */}
      <div className="h-16 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl p-2 border border-gray-200 dark:border-gray-600">
        <div className="flex items-end justify-around h-full space-x-1">
          {chartData.slice(-20).map((point, i) => (
            <button
              key={i}
              onClick={() => console.log(`Volume bar ${i} clicked: ${point.y}`)}
              className="flex-1 bg-gradient-to-t from-accent to-accent-hover rounded-t opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
              style={{ height: `${Math.random() * 100}%` }}
              title={`Volume: ${(Math.random() * 1000000).toFixed(0)}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TradingView;
