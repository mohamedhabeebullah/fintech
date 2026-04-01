import React from 'react';
import { Wallet, TrendingUp, TrendingDown, Bell, Search, Menu } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import SummaryCard from '../components/SummaryCard';
import Charts from '../components/Charts';
import TransactionTable from '../components/TransactionTable';
import RoleSwitcher from '../components/RoleSwitcher';
import AddTransactionModal from '../components/AddTransactionModal';
import Insights from '../components/Insights';

const Dashboard: React.FC = () => {
  const { transactions, role, currentView } = useFinance();

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const renderContent = () => {
    switch (currentView) {
      case 'Transactions':
        return <TransactionTable />;
      case 'Reports':
        return (
          <div className="space-y-8">
            <Charts />
            <Insights />
          </div>
        );
      case 'Settings':
        return (
          <div className="space-y-6">
            <div className="modern-3d-card p-8">
              <h3 className="text-xl font-bold mb-6">Account Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-black-900 rounded-xl border border-border">
                  <div>
                    <p className="font-bold">Profile Visibility</p>
                    <p className="text-sm text-gray-500">Make your profile visible to other users</p>
                  </div>
                  <div className="w-12 h-6 bg-primary/20 rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-primary rounded-full" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-black-900 rounded-xl border border-border">
                  <div>
                    <p className="font-bold">Two-Factor Authentication</p>
                    <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                  </div>
                  <button className="text-sm font-bold text-primary">Enable</button>
                </div>
              </div>
            </div>

            <div className="modern-3d-card p-8">
              <h3 className="text-xl font-bold mb-6">Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-black-900 rounded-xl border border-border">
                  <div>
                    <p className="font-bold">Currency</p>
                    <p className="text-sm text-gray-500">Select your preferred currency</p>
                  </div>
                  <select className="bg-transparent font-bold focus:outline-none">
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                  </select>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-black-900 rounded-xl border border-border">
                  <div>
                    <p className="font-bold">Email Notifications</p>
                    <p className="text-sm text-gray-500">Receive weekly financial summaries</p>
                  </div>
                  <div className="w-12 h-6 bg-primary/20 rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-primary rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            <div className="modern-3d-card p-8 border-red-500/20">
              <h3 className="text-xl font-bold mb-6 text-red-500">Danger Zone</h3>
              <div className="flex items-center justify-between p-4 bg-red-500/5 rounded-xl border border-red-500/20">
                <div>
                  <p className="font-bold text-red-500">Delete Account</p>
                  <p className="text-sm text-gray-500">Permanently delete all your financial data</p>
                </div>
                <button className="px-4 py-2 bg-red-500 text-white rounded-lg font-bold text-sm">Delete</button>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <SummaryCard 
                title="Total Balance" 
                amount={balance} 
                icon={Wallet} 
                color="bg-primary" 
              />
              <SummaryCard 
                title="Total Income" 
                amount={totalIncome} 
                icon={TrendingUp} 
                color="bg-green-500" 
              />
              <SummaryCard 
                title="Total Expenses" 
                amount={totalExpense} 
                icon={TrendingDown} 
                color="bg-red-500" 
              />
            </div>

            {/* Insights */}
            <Insights />

            {/* Charts */}
            <Charts />

            {/* Transactions Table */}
            <TransactionTable />
          </>
        );
    }
  };

  return (
    <div className="flex-1 min-h-screen p-4 md:p-8 lg:p-12 overflow-y-auto">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h2 className="text-3xl font-black tracking-tight uppercase italic">{currentView}</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium mt-1">
            Welcome back, <span className="text-primary font-bold">{role}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <RoleSwitcher />
          <div className="flex items-center space-x-3">
            <button className="p-3 bg-card border border-border rounded-xl shadow-sm hover:bg-gray-50 dark:hover:bg-black-800 transition-all">
              <Bell className="w-5 h-5" />
            </button>
            <AddTransactionModal />
          </div>
        </div>
      </header>

      {renderContent()}
      
      <footer className="mt-16 pt-8 border-t border-border text-center text-gray-500 text-sm">
        <p>© 2026 FinDash - Modern 3D Finance Management</p>
      </footer>
    </div>
  );
};

export default Dashboard;
