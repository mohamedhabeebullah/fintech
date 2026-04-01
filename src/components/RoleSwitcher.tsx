import React from 'react';
import { User, ShieldCheck } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const RoleSwitcher: React.FC = () => {
  const { role, setRole } = useFinance();

  return (
    <div className="flex items-center space-x-2 bg-card border border-border p-1 rounded-xl shadow-inner">
      <button
        onClick={() => setRole('Viewer')}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
          role === 'Viewer'
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
        }`}
      >
        <User className="w-4 h-4" />
        <span className="text-sm font-medium">Viewer</span>
      </button>
      <button
        onClick={() => setRole('Admin')}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
          role === 'Admin'
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
        }`}
      >
        <ShieldCheck className="w-4 h-4" />
        <span className="text-sm font-medium">Admin</span>
      </button>
    </div>
  );
};

export default RoleSwitcher;
