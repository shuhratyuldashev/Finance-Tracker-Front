import { Doughnut, Pie } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
import { TransactionType } from './transaction-form';

Chart.register(ArcElement, Tooltip, Legend);

function ExpenseChart({ transactions }: { transactions: TransactionType[] }) {
  const expenses = transactions.filter((tx) => tx.type === 'expense');
  const incomes = transactions.filter((tx) => tx.type === 'income');


  const dataExpense = {
    labels: expenses.map((tx) => tx.description),
    datasets: [
      {
        data: expenses.map((tx) => tx.amount),
        backgroundColor: [
          "#ef4444",
          "#f97316",
          "#f59e0b",
          "#eab308", 
          "#f43f5e",
          "#dc2626",
        ],
        borderColor: "#18181b",
        borderWidth: 5,
        borderRadius: 8,
      },
    ]
  };

  const dataIncome = {
    labels: incomes.map((tx) => tx.description),
    datasets: [
      {
        data: incomes.map((tx) => tx.amount),
        backgroundColor: [
          "#22c55e",
          "#84cc16",
          "#10b981",
          "#06b6d4",
          "#3b82f6",
          
          "#6366f1",    
        ],
        borderColor: "#18181b",
        borderWidth: 5,
        borderRadius: 8,
      },
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, 
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };
  
  

  return (
    <div className='w-full flex flex-col justify-between rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow p-4'>
      <div>
        <h2 className="text-center font-semibold mb-4">Диаграмма расходов</h2>
        <div className='w-[300px] h-[300px] mx-auto flex flex-nowrap'>
        {expenses.length > 0 ? (
          <Pie data={dataExpense} options={options} />
        ) : (
          <p className='text-center mx-auto text-gray-400'>Нет расходов для отображения</p>
        )}
        
        </div>
      </div>
     <div>
     <h2 className="text-center font-semibold mb-4">Диаграмма доходов</h2>
     <div className='w-[300px] h-[300px] mx-auto flex flex-nowrap'>
      {incomes.length > 0 ? (
        <Doughnut data={dataIncome} options={options} />
      ) : ( 
        <p className='text-center mx-auto text-gray-400'>Нет доходов для отображения</p>
      )}
      </div>
     </div>
    </div>
  );
}

export default ExpenseChart;
