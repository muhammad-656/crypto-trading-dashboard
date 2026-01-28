import { useState, useEffect } from 'react';

export const useWallet = () => {
  const [balance, setBalance] = useState({
    BTC: 0.5,
    USDT: 10000,
    ETH: 2.0,
    BNB: 10.0,
  });

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const savedBalance = localStorage.getItem('cryptoWallet');
    const savedTransactions = localStorage.getItem('cryptoTransactions');
    
    if (savedBalance) {
      setBalance(JSON.parse(savedBalance));
    }
    
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }
  }, []);

  const updateBalance = (currency, amount, type = 'trade') => {
    setBalance(prev => {
      const newBalance = {
        ...prev,
        [currency]: prev[currency] + amount
      };
      
      localStorage.setItem('cryptoWallet', JSON.stringify(newBalance));
      
      const transaction = {
        id: Date.now(),
        currency,
        amount,
        type,
        timestamp: new Date().toISOString(),
        balance: newBalance[currency]
      };
      
      setTransactions(prev => {
        const newTransactions = [transaction, ...prev];
        localStorage.setItem('cryptoTransactions', JSON.stringify(newTransactions));
        return newTransactions;
      });
      
      return newBalance;
    });
  };

  const placeOrder = (order) => {
    const { type, side, amount, price, currency } = order;
    const totalCost = amount * price;
    
    if (side === 'buy') {
      if (balance[currency] < totalCost) {
        throw new Error('Insufficient balance');
      }
      updateBalance(currency, -totalCost, 'buy');
      updateBalance(type === 'market' ? 'BTC' : type.split('/')[0], amount, 'buy');
    } else {
      if (balance[type.split('/')[0]] < amount) {
        throw new Error('Insufficient balance');
      }
      updateBalance(type.split('/')[0], -amount, 'sell');
      updateBalance(currency, totalCost, 'sell');
    }
  };

  return { balance, updateBalance, placeOrder, transactions };
};
