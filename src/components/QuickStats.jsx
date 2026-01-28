import React from 'react';

const QuickStats = ({ darkMode, balance, priceData }) => {
  const totalPortfolioValue = balance.BTC * (priceData.currentPrice || 43250) + 
                            balance.ETH * 2650 + 
                            balance.BNB * 312.50 + 
                            balance.USDT;

  const stats = [
    {
      label: 'Portfolio Value',
      value: `$${totalPortfolioValue.toFixed(2)}`,
      change: '+5.2%',
      icon: '💰',
      color: 'green'
    },
    {
      label: '24h Change',
      value: '+$2,345.67',
      change: '+2.3%',
      icon: '📈',
      color: 'green'
    },
    {
      label: 'Active Orders',
      value: '3',
      change: '+1',
      icon: '📋',
      color: 'blue'
    },
    {
      label: 'Total Trades',
      value: '127',
      change: '+12',
      icon: '🔄',
      color: 'purple'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      green: 'from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700 text-green-900 dark:text-green-300',
      blue: 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700 text-blue-900 dark:text-blue-300',
      purple: 'from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-700 text-purple-900 dark:text-purple-300',
    };
    return colorMap[color] || colorMap.green;
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`bg-gradient-to-br ${getColorClasses(stat.color)} p-4 rounded-xl border-2 hover:shadow-lg transition-all duration-200 transform hover:scale-105`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">{stat.icon}</span>
            <span className="text-xs font-bold text-green-600 dark:text-green-400">
              {stat.change}
            </span>
          </div>
          <div>
            <p className="text-xs font-medium mb-1 opacity-75">{stat.label}</p>
            <p className="text-lg font-bold">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;
