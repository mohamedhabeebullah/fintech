import React from 'react';
import { LayoutDashboard, Wallet, PieChart, Settings, LogOut, Moon, Sun } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

interface SidebarProps {
  onNavClick?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onNavClick }) => {
  const { isDarkMode, toggleDarkMode, currentView, setCurrentView } = useFinance();

  const handleNavClick = (view: any) => {
    setCurrentView(view);
    if (onNavClick) onNavClick();
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'Dashboard' as const },
    { icon: Wallet, label: 'Transactions', id: 'Transactions' as const },
    { icon: PieChart, label: 'Reports', id: 'Reports' as const },
    { icon: Settings, label: 'Settings', id: 'Settings' as const },
  ];

  return (
    <aside className="flex flex-col w-full lg:w-64 bg-card border-r border-border h-screen sticky top-0">
      <div className="p-8">
        <div 
          className="flex items-center space-x-3 cursor-pointer" 
          onClick={() => handleNavClick('Dashboard')}
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg transform rotate-12">
            <Wallet className="text-primary-foreground w-6 h-6" />
          </div>
          <h1 className="text-xl font-black tracking-tighter uppercase italic">FinDash</h1>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={() => handleNavClick(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              currentView === item.id
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-black-800'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 space-y-4">
        <button
          onClick={toggleDarkMode}
          className="w-full flex items-center justify-between px-4 py-3 bg-gray-100 dark:bg-black-800 rounded-xl hover:opacity-80 transition-all"
        >
          <span className="text-sm font-semibold">Theme</span>
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        
        <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20">
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-3">Unlock advanced insights and exports.</p>
          <button className="w-full py-2 bg-primary text-primary-foreground text-xs font-bold rounded-lg shadow-sm">
            Upgrade
          </button>
        </div>

        <button className="w-full flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all">
          <LogOut className="w-5 h-5" />
          <span className="font-semibold">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
