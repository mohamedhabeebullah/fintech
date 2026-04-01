import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Brush,
  ReferenceLine,
} from 'recharts';
import { useFinance } from '../context/FinanceContext';

const COLORS = ['#c29f70', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border p-4 rounded-xl shadow-2xl backdrop-blur-md bg-opacity-90">
        <p className="text-sm font-bold mb-2 text-primary">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center justify-between space-x-8 text-xs">
            <span style={{ color: entry.color }} className="font-medium">
              {entry.name}:
            </span>
            <span className="font-bold">
              ${entry.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const Charts: React.FC = () => {
  const { transactions, isDarkMode } = useFinance();

  // Prepare data for monthly trend
  const monthlyData = transactions.reduce((acc: any[], t) => {
    const date = new Date(t.date);
    const month = date.toLocaleString('default', { month: 'short' });
    const year = date.getFullYear();
    const name = `${month} ${year}`;
    
    const existing = acc.find(item => item.name === name);
    if (existing) {
      if (t.type === 'income') existing.income += t.amount;
      else existing.expense += t.amount;
    } else {
      acc.push({
        name,
        income: t.type === 'income' ? t.amount : 0,
        expense: t.type === 'expense' ? t.amount : 0,
        rawDate: date,
      });
    }
    return acc;
  }, []).sort((a, b) => a.rawDate.getTime() - b.rawDate.getTime());

  // Prepare data for category distribution
  const categoryData = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc: any[], t) => {
      const existing = acc.find(item => item.name === t.category);
      if (existing) existing.value += t.amount;
      else acc.push({ name: t.category, value: t.amount });
      return acc;
    }, []);

  const gridColor = isDarkMode ? '#333' : '#e6d5bc';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
      <div className="modern-3d-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold">Income vs Expenses Trend</h3>
          <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <span>Live Data</span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>
        </div>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c29f70" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#c29f70" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} opacity={0.2} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: isDarkMode ? '#888' : '#666', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: isDarkMode ? '#888' : '#666', fontSize: 12 }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend verticalAlign="top" height={36} iconType="circle" />
              <Area 
                type="monotone" 
                dataKey="income" 
                name="Total Income"
                stroke="#c29f70" 
                fillOpacity={1} 
                fill="url(#colorIncome)" 
                strokeWidth={3} 
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
              <Area 
                type="monotone" 
                dataKey="expense" 
                name="Total Expenses"
                stroke="#ef4444" 
                fillOpacity={1} 
                fill="url(#colorExpense)" 
                strokeWidth={3} 
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
              <Brush 
                dataKey="name" 
                height={30} 
                stroke="#c29f70" 
                fill={isDarkMode ? '#121212' : '#f9f3e9'}
                travellerWidth={10}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="modern-3d-card p-6">
        <h3 className="text-lg font-bold mb-6">Spending Distribution</h3>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                layout="vertical" 
                verticalAlign="middle" 
                align="right" 
                iconType="rect"
                formatter={(value, entry: any) => (
                  <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Charts;
