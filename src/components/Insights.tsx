import React from 'react';
import { TrendingUp, TrendingDown, PieChart, Clock } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const Insights: React.FC = () => {
  const { transactions } = useFinance();

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const categorySpending = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc: Record<string, number>, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  const highestCategory = (Object.entries(categorySpending) as [string, number][]).sort((a, b) => b[1] - a[1])[0];
  const latestTransaction = transactions[0];

  const insights = [
    {
      title: 'Highest Spending',
      value: highestCategory ? highestCategory[0] : 'N/A',
      detail: highestCategory ? `$${highestCategory[1].toLocaleString()}` : '-',
      icon: PieChart,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
    },
    {
      title: 'Income vs Expense',
      value: totalIncome > totalExpense ? 'Surplus' : 'Deficit',
      detail: `${Math.round((totalIncome / (totalExpense || 1)) * 100)}% ratio`,
      icon: totalIncome > totalExpense ? TrendingUp : TrendingDown,
      color: totalIncome > totalExpense ? 'text-green-500' : 'text-red-500',
      bg: totalIncome > totalExpense ? 'bg-green-500/10' : 'bg-red-500/10',
    },
    {
      title: 'Latest Activity',
      value: latestTransaction ? latestTransaction.description : 'No activity',
      detail: latestTransaction ? new Date(latestTransaction.date).toLocaleDateString() : '-',
      icon: Clock,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    {
      title: 'Total Transactions',
      value: transactions.length,
      detail: 'This month',
      icon: TrendingUp,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
      {insights.map((insight, index) => (
        <div key={index} className="modern-3d-card p-4 flex items-start space-x-4">
          <div className={`p-2 rounded-lg ${insight.bg}`}>
            <insight.icon className={`w-5 h-5 ${insight.color}`} />
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase">{insight.title}</p>
            <h4 className="text-sm font-bold mt-0.5 truncate max-w-[120px]">{insight.value}</h4>
            <p className="text-[10px] text-gray-400 mt-0.5">{insight.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Insights;
