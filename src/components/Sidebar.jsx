import React, { useState } from 'react';

const Sidebar = ({ darkMode, activeTab, setActiveTab }) => {
  const [expandedSection, setExpandedSection] = useState(null);

  const menuItems = [
    { icon: '📊', label: 'Markets', id: 'markets', active: activeTab === 'markets' },
    { icon: '💹', label: 'Spot', id: 'trading', active: activeTab === 'trading' },
    { icon: '📈', label: 'Futures', id: 'futures', active: activeTab === 'futures' },
    { icon: '⭐', label: 'Watchlist', id: 'watchlist', active: activeTab === 'watchlist' },
    { icon: '💼', label: 'Wallet', id: 'wallet', active: activeTab === 'wallet' },
    { icon: '⚙️', label: 'Settings', id: 'settings', active: activeTab === 'settings' },
  ];

  const handleMenuClick = (itemId) => {
    console.log(`Navigating to: ${itemId}`);
    setActiveTab(itemId);
  };

  const handleVolumeClick = () => {
    console.log('24h Volume section clicked');
    setExpandedSection(expandedSection === 'volume' ? null : 'volume');
  };

  return (
    <div className={`w-64 ${darkMode ? 'bg-gradient-to-b from-dark-surface to-dark-bg border-dark-border' : 'bg-gradient-to-b from-white to-gray-50 border-gray-200'} border-r flex flex-col shadow-xl`}>
      <div className="p-6 border-b border-gray-200 dark:border-dark-border bg-gradient-to-r from-accent to-accent-hover">
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <span className="text-3xl">🚀</span>
          <span>CryptoExchange</span>
        </h1>
        <p className="text-yellow-100 text-sm mt-1">Professional Trading Platform</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleMenuClick(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 ${
              item.active
                ? 'bg-gradient-to-r from-accent to-accent-hover text-white shadow-lg shadow-accent/30 animate-pulse-slow'
                : darkMode 
                  ? 'text-gray-300 hover:bg-gray-700 hover:text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
            {item.active && (
              <span className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></span>
            )}
          </button>
        ))}
      </nav>

      {/* 24h Volume Section */}
      <div className="p-4 border-t border-gray-200 dark:border-dark-border">
        <button
          onClick={handleVolumeClick}
          className={`w-full p-4 rounded-xl transition-all duration-200 ${
            darkMode 
              ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30 hover:from-blue-900/50 hover:to-purple-900/50' 
              : 'bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="text-left">
              <p className={`text-sm font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                24h Volume
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Total trading volume
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">📊</span>
              <span className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                $2.4B
              </span>
            </div>
          </div>
          
          {expandedSection === 'volume' && (
            <div className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>BTC/USDT:</span>
                <span className="font-bold">$890M</span>
              </div>
              <div className="flex justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>ETH/USDT:</span>
                <span className="font-bold">$567M</span>
              </div>
              <div className="flex justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Others:</span>
                <span className="font-bold">$943M</span>
              </div>
            </div>
          )}
        </button>
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-t border-gray-200 dark:border-dark-border">
        <p className={`text-xs font-bold mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Quick Actions
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => console.log('Deposit clicked')}
            className={`p-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              darkMode 
                ? 'bg-green-900/30 text-green-400 hover:bg-green-900/50' 
                : 'bg-green-50 text-green-600 hover:bg-green-100'
            }`}
          >
            💰 Deposit
          </button>
          <button
            onClick={() => console.log('Withdraw clicked')}
            className={`p-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              darkMode 
                ? 'bg-red-900/30 text-red-400 hover:bg-red-900/50' 
                : 'bg-red-50 text-red-600 hover:bg-red-100'
            }`}
          >
            💸 Withdraw
          </button>
          <button
            onClick={() => console.log('History clicked')}
            className={`p-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              darkMode 
                ? 'bg-blue-900/30 text-blue-400 hover:bg-blue-900/50' 
                : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
            }`}
          >
            📜 History
          </button>
          <button
            onClick={() => console.log('Support clicked')}
            className={`p-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              darkMode 
                ? 'bg-purple-900/30 text-purple-400 hover:bg-purple-900/50' 
                : 'bg-purple-50 text-purple-600 hover:bg-purple-100'
            }`}
          >
            🆘 Support
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-dark-border">
        <div className="text-center">
          <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            Version 1.0.0
          </p>
          <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'} mt-1`}>
            2024 CryptoExchange
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
