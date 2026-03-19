const Summary = ({ transactions }: { transactions: any[] }) => {
  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expense;

  const stats = [
    { label: 'Total Balance', value: balance, color: 'text-zinc-900 dark:text-white' },
    { label: 'Total Income', value: income, color: 'text-lime-600 dark:text-lime-400' },
    { label: 'Total Expense', value: expense, color: 'text-red-600 dark:text-red-500' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 mb-1">{stat.label}</p>
          <p className={`text-2xl font-bold ${stat.color}`}>${stat.value.toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default Summary;