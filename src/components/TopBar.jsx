import React, { useState } from 'react';

const TopBar = ({ selectedPair, priceData, darkMode, setDarkMode, user, onLogout }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, text: 'BTC price alert: $43,500 reached', time: '2 min ago', type: 'alert' },
    { id: 2, text: 'Your order was filled successfully', time: '15 min ago', type: 'success' },
    { id: 3, text: 'Market volatility increased', time: '1 hour ago', type: 'warning' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      // Add search functionality here
    }
  };

  const handleNotificationClick = (notification) => {
    console.log('Notification clicked:', notification);
    setShowNotifications(false);
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
    setShowUserMenu(false);
  };

  const handleBillingClick = () => {
    console.log('Billing clicked');
    setShowUserMenu(false);
  };

  const handleAnalyticsClick = () => {
    console.log('Analytics clicked');
    setShowUserMenu(false);
  };

  return (
    <>
      <div className={`bg-gradient-to-r from-white to-gray-50 dark:from-dark-surface dark:to-gray-800 border-b border-gray-200 dark:border-dark-border shadow-lg`}>
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
                  {selectedPair}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {new Date().toLocaleString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    ${priceData.currentPrice?.toFixed(2)}
                  </p>
                  <p className={`text-sm font-bold ${priceData.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {priceData.change24h >= 0 ? '+' : ''}{priceData.change24h?.toFixed(2)}%
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-700">
                  <p className="text-green-600 dark:text-green-400 text-xs">24h High</p>
                  <p className="text-green-900 dark:text-green-300 font-bold">
                    ${priceData.high24h?.toFixed(2)}
                  </p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-700">
                  <p className="text-red-600 dark:text-red-400 text-xs">24h Low</p>
                  <p className="text-red-900 dark:text-red-300 font-bold">
                    ${priceData.low24h?.toFixed(2)}
                  </p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-200 dark:border-blue-700">
                  <p className="text-blue-600 dark:text-blue-400 text-xs">24h Volume</p>
                  <p className="text-blue-900 dark:text-blue-300 font-bold">
                    ${(priceData.volume24h / 1000000).toFixed(1)}M
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search Button */}
              <div className="relative">
                <button 
                  onClick={() => setShowSearch(!showSearch)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  title="Search"
                >
                  <span className="text-xl">🔍</span>
                </button>
                
                {showSearch && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-dark-surface rounded-lg shadow-xl border border-gray-200 dark:border-dark-border z-50 p-4">
                    <form onSubmit={handleSearch}>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search pairs, orders, or settings..."
                        className={`w-full px-3 py-2 rounded-lg border ${
                          darkMode 
                            ? 'bg-gray-700 border-gray-600 text-white' 
                            : 'bg-white border-gray-300 text-gray-900'
                        } focus:ring-2 focus:ring-accent focus:border-transparent`}
                        autoFocus
                      />
                      <div className="flex space-x-2 mt-2">
                        <button
                          type="submit"
                          className="px-3 py-1 bg-accent text-white rounded text-sm hover:bg-accent-hover"
                        >
                          Search
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowSearch(false)}
                          className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded text-sm hover:bg-gray-300 dark:hover:bg-gray-600"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
              
              {/* Notifications Button */}
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative"
                  title="Notifications"
                >
                  <span className="text-xl">🔔</span>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-dark-surface rounded-lg shadow-xl border border-gray-200 dark:border-dark-border z-50">
                    <div className="p-4 border-b border-gray-200 dark:border-dark-border">
                      <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map(notification => (
                        <div
                          key={notification.id}
                          onClick={() => handleNotificationClick(notification)}
                          className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                        >
                          <p className="text-sm text-gray-900 dark:text-white">{notification.text}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notification.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-gray-200 dark:border-dark-border">
                      <button className="text-sm text-accent hover:underline">View all notifications</button>
                    </div>
                  </div>
                )}
              </div>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-accent to-accent-hover rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">
                      {user?.firstName?.charAt(0) || user?.email?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {user?.firstName || 'User'}
                  </span>
                  <span className="text-gray-400">▼</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-dark-surface rounded-lg shadow-xl border border-gray-200 dark:border-dark-border z-50">
                    <div className="p-4 border-b border-gray-200 dark:border-dark-border">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {user?.firstName} {user?.lastName}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {user?.email}
                      </p>
                    </div>
                    <div className="p-2">
                      <button 
                        onClick={handleProfileClick}
                        className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm"
                      >
                        👤 Profile
                      </button>
                      <button 
                        onClick={handleBillingClick}
                        className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm"
                      >
                        💳 Billing
                      </button>
                      <button 
                        onClick={handleAnalyticsClick}
                        className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm"
                      >
                        📊 Analytics
                      </button>
                      <hr className="my-2 border-gray-200 dark:border-dark-border" />
                      <button
                        onClick={onLogout}
                        className="w-full text-left px-3 py-2 rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-sm text-red-600 dark:text-red-400"
                      >
                        🚪 Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  darkMode 
                    ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-400' 
                    : 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                }`}
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {(showUserMenu || showNotifications || showSearch) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setShowUserMenu(false);
            setShowNotifications(false);
            setShowSearch(false);
          }}
        />
      )}
    </>
  );
};

export default TopBar;
