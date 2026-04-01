export interface Transaction {
  id: number;
  date: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  description: string;
}

export const mockTransactions: Transaction[] = [
  { id: 1, date: '2026-03-01', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 2, date: '2026-03-02', amount: 120, category: 'Food', type: 'expense', description: 'Grocery Shopping' },
  { id: 3, date: '2026-03-05', amount: 45, category: 'Travel', type: 'expense', description: 'Uber Ride' },
  { id: 4, date: '2026-03-10', amount: 200, category: 'Shopping', type: 'expense', description: 'New Shoes' },
  { id: 5, date: '2026-03-12', amount: 1500, category: 'Freelance', type: 'income', description: 'Web Project' },
  { id: 6, date: '2026-03-15', amount: 80, category: 'Bills', type: 'expense', description: 'Electricity Bill' },
  { id: 7, date: '2026-03-18', amount: 60, category: 'Food', type: 'expense', description: 'Dinner Out' },
  { id: 8, date: '2026-03-20', amount: 300, category: 'Travel', type: 'expense', description: 'Flight Booking' },
  { id: 9, date: '2026-03-22', amount: 50, category: 'Shopping', type: 'expense', description: 'Books' },
  { id: 10, date: '2026-03-25', amount: 1200, category: 'Salary', type: 'income', description: 'Bonus' },
  { id: 11, date: '2026-03-28', amount: 100, category: 'Bills', type: 'expense', description: 'Internet' },
  { id: 12, date: '2026-03-30', amount: 25, category: 'Food', type: 'expense', description: 'Coffee' },
];
