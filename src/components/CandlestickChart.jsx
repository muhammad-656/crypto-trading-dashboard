import React, { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const CandlestickChart = ({ data, darkMode }) => {
  const chartRef = useRef(null);
  
  const generateCandlestickData = () => {
    const candlesticks = [];
    const labels = [];
    let currentPrice = data.currentPrice || 43250;
    
    for (let i = 23; i >= 0; i--) {
      const open = currentPrice + (Math.random() - 0.5) * 200;
      const close = open + (Math.random() - 0.5) * 150;
      const high = Math.max(open, close) + Math.random() * 50;
      const low = Math.min(open, close) - Math.random() * 50;
      
      candlesticks.push({
        open,
        high,
        low,
        close,
        isGreen: close > open
      });
      
      labels.push(`${i}h`);
      currentPrice = close;
    }
    
    return { candlesticks, labels };
  };
  
  const { candlesticks, labels } = generateCandlestickData();
  
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Price',
        data: candlesticks.map(candle => ({
          x: candlesticks.indexOf(candle),
          y: [candle.low, candle.open, candle.close, candle.high]
        })),
        backgroundColor: candlesticks.map(candle => 
          candle.isGreen ? 'rgba(16, 185, 129, 0.8)' : 'rgba(239, 68, 68, 0.8)'
        ),
        borderColor: candlesticks.map(candle => 
          candle.isGreen ? 'rgb(16, 185, 129)' : 'rgb(239, 68, 68)'
        ),
        borderWidth: 1,
        barPercentage: 0.8,
        categoryPercentage: 0.9,
      }
    ]
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const candle = candlesticks[context.dataIndex];
            return [
              `Open: $${candle.open.toFixed(2)}`,
              `High: $${candle.high.toFixed(2)}`,
              `Low: $${candle.low.toFixed(2)}`,
              `Close: $${candle.close.toFixed(2)}`
            ];
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280'
        }
      },
      y: {
        grid: {
          color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280',
          callback: function(value) {
            return '$' + value.toFixed(0);
          }
        }
      }
    }
  };
  
  return (
    <div className="h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Price Chart</h3>
        <div className="flex space-x-2">
          {['1H', '4H', '1D', '1W'].map((timeframe) => (
            <button
              key={timeframe}
              className={`px-3 py-1 rounded text-sm ${
                timeframe === '1H'
                  ? 'bg-yellow-500 text-black font-semibold'
                  : darkMode 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {timeframe}
            </button>
          ))}
        </div>
      </div>
      <div className="h-80">
        <Bar ref={chartRef} data={chartData} options={options} />
      </div>
    </div>
  );
};

export default CandlestickChart;
