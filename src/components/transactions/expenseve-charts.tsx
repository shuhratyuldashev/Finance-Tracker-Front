import { Doughnut, Pie } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
import { TransactionType } from '../transaction-form';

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
          "#f87171", "#fb923c", "#facc15", "#4ade80", "#60a5fa", "#a78bfa",
        ],
      },
    ],
  };

  const dataIncome = {
    labels: incomes.map((tx) => tx.description),
    datasets: [
      {
        data: incomes.map((tx) => tx.amount),
        backgroundColor: [
          "#34d399", "#3b82f6", "#9333ea", "#fbbf24", "#f472b6", "#a78bfa",
        ],
      },
      ]
    }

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
    <div className='w-full flex justify-between rounded bg-white shadow p-4'>
      <div>
        <h2 className="text-center font-semibold mb-4">Диаграмма расходов</h2>
        <div className='w-[300px] h-[300px] mx-auto flex flex-nowrap'>
        {expenses.length > 0 ? (
          <Pie data={dataExpense} options={options} />
        ) : (
          <p>Нет расходов для отображения</p>
        )}
        
        </div>
      </div>
     <div>
     <h2 className="text-center font-semibold mb-4">Диаграмма доходов</h2>
     <div className='w-[300px] h-[300px] mx-auto flex flex-nowrap'>
      {incomes.length > 0 ? (
        <Doughnut data={dataIncome} options={options} />
      ) : ( 
        <p>Нет доходов для отображения</p>
      )}
      </div>
     </div>
    </div>
  );
}

export default ExpenseChart;
