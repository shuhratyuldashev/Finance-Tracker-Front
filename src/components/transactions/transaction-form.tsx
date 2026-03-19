import React from 'react'

export type TransactionType = {
  _id?: number;
  id: number
  description: string
  amount: number
  type: string
} 
const TransactionForm = ({ onAdd, onClose }: { onAdd: (tr: any) => void; onClose: () => void }) => {
  const [description, setDescription] = React.useState('');
  const [amount, setAmount] = React.useState('');
  const [type, setType] = React.useState('income');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description && amount) {
      onAdd({ id: Date.now(), description, amount: Number(amount), type });
      setDescription(''); setAmount('');
    }
  };

  return (
    <div className='fixed flex items-center justify-center top-0 bottom-0 left-0 right-0 bg-black/50'>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl space-y-4">
      <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
        {['income', 'expense'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
              type === t ? "bg-white shadow-sm text-zinc-900" : "text-zinc-500"
            }`}
          >
            {t === 'income' ? 'Income' : 'Expense'}
          </button>
        ))}
      </div>
      <input 
        className="w-full bg-transparent border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input 
        type="number"
        className="w-full bg-transparent border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button className="w-full bg-zinc-800 dark:bg-white text-white dark:text-black font-medium py-2 rounded-lg text-sm cursor-pointer">
        Add Transaction
      </button>
      <button onClick={onClose} className="w-full bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 font-medium py-2 rounded-lg text-sm cursor-pointer">
        Close
      </button>
    </form>
    </div>
  );
};

export default TransactionForm;