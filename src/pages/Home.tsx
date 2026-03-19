import { useEffect, useState } from 'react';
import Summary from '../components/transactions/summary';
import TransactionForm, { TransactionType } from '../components/transactions/transaction-form';
import TransactionList from '../components/transactions/transaction-list';
import ExpenseCharts from "../components/transactions/expenseve-charts";
import { Landmark, LogOut, Plus } from 'lucide-react';
import { addTransaction, deleteTransaction, fetchTransactions } from '../api/transactions';

const Home = () => {
  const [transactions, setTransactions] = useState<TransactionType[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  useEffect(() => {
    fetchTransactions({ setTransactions });
  }, []);


  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 antialiased transition-colors duration-300">
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        
        <header className="flex justify-between items-end pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Landmark />
              <h1 className="text-xl hidden lg:block font-bold tracking-tight"> Finance Tracker</h1>
            </div>
            <p className="hidden lg:block text-sm text-zinc-500">Welcome back, here is your overview.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsFormOpen(!isFormOpen)}
              className="flex items-center gap-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-all"
            >
              <Plus className="w-4 h-4" /> New Transaction
            </button>
            <button onClick={() => { localStorage.removeItem("token"); window.location.href = "/auth"; }} 
                    className="p-2 text-red-500 bg-red-950 rounded-lg transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        <Summary transactions={transactions} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            {isFormOpen && (
              <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                <TransactionForm onClose={() => setIsFormOpen(false)} onAdd={(tr) => addTransaction(tr, { setTransactions, setIsFormOpen })} />
              </div>
            )}
            <ExpenseCharts transactions={transactions} />
          </div>

          <div className="lg:col-span-2">
            <TransactionList deleteTx={deleteTransaction} transactions={transactions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;