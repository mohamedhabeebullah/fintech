import React, { createContext, useContext, useState, useEffect } from 'react';
import { Transaction, mockTransactions } from '../data/transactions';

type Role = 'Viewer' | 'Admin';
type View = 'Dashboard' | 'Transactions' | 'Reports' | 'Settings';

interface FinanceContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  role: Role;
  setRole: (role: Role) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  currentView: View;
  setCurrentView: (view: View) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('finance_transactions');
    return saved ? JSON.parse(saved) : mockTransactions;
  });
  const [role, setRole] = useState<Role>('Admin');
  const [currentView, setCurrentView] = useState<View>('Dashboard');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('finance_dark_mode');
    return saved ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance_dark_mode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const addTransaction = (newTransaction: Omit<Transaction, 'id'>) => {
    const transactionWithId = {
      ...newTransaction,
      id: Math.max(...transactions.map(t => t.id), 0) + 1,
    };
    setTransactions(prev => [transactionWithId, ...prev]);
  };

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <FinanceContext.Provider value={{ 
      transactions, 
      addTransaction, 
      role, 
      setRole, 
      isDarkMode, 
      toggleDarkMode,
      currentView,
      setCurrentView
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within a FinanceProvider');
  return context;
};
