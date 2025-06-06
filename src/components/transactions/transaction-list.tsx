import React from 'react'
import { TransactionType } from './transaction-form'

type Props = {
  transactions: TransactionType[];
  deleteTx: (id: number) => void;
}

const TransactionList: React.FC<Props> = ({ transactions, deleteTx }) => {
  const [selectedTransaction, setSelectedTransaction] = React.useState<TransactionType | null>(null)

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-4">Список транзакций</h2>
      <ul className="space-y-2">
        <li className="w-full font-semibold flex items-center justify-between rounded text-gray-700 bg-gray-100 px-4 py-2">
          <span>Дата</span>
          <div className="flex items-center gap-10">
            <span className="py-2 px-2">Категория</span>
            <span className="py-2 px-2">Сумма</span>
          </div>
        </li>
        {transactions.map((tr) => (
          <li
            key={tr.id}
            onClick={() => setSelectedTransaction(tr)}
            className="cursor-pointer w-full flex items-center justify-between rounded text-gray-700 bg-gray-50 px-4 py-2 hover:bg-gray-200 hover:text-gray-900"
          >
            <span>{new Date(tr.id).toLocaleDateString()}</span>
            <div className="flex gap-10 items-center">
              {tr.description && (
                <span
                  className={`py-1 px-4 text-sm font-semibold rounded-full ${
                    tr.type === 'income'
                      ? 'text-green-600 bg-green-200'
                      : 'text-red-600 bg-red-200'
                  }`}
                >
                  {tr.description}
                </span>
              )}
              <span className="py-1 px-2 font-semibold rounded-full">
                {tr.type === 'income' ? '+' : '-'}
                {tr.amount}
              </span>
            </div>
          </li>
        ))}
      </ul>

      {selectedTransaction && (
        <div
          onClick={() => setSelectedTransaction(null)}
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white px-8 py-6 rounded shadow max-w-md w-full"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Детали транзакции</h2>
              <button
                onClick={() => setSelectedTransaction(null)}
                className="text-sm bg-gray-200 text-gray-700 p-2 rounded font-bold text-lg"
              >
                Close
              </button>
            </div>
            <p>
              <strong>Дата:</strong>{' '}
              {new Date(selectedTransaction.date).toLocaleDateString()}
            </p>
            <p>
              <strong>Описание:</strong> {selectedTransaction.description}
            </p>
            <p>
              <strong>Сумма:</strong> {selectedTransaction.amount}
            </p>
            <p>
              <strong>Тип:</strong> {selectedTransaction.type === 'income' ? 'Доход' : 'Расход'}
            </p>
            <button
              onClick={() => {
                deleteTx(selectedTransaction._id)
                setSelectedTransaction(null)
              }}
              className="mt-4 w-full cursor-pointer text-sm font-semibold hover:bg-gray-500 hover:text-white transition bg-gray-300 text-gray-700 px-4 py-2 rounded"
            >
              Удалить транзакцию 
              </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TransactionList
