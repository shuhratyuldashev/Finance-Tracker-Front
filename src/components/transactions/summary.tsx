import React from 'react'
import { TransactionType } from '../transaction-form';

const Summary = ({ transactions }: TransactionType[]) => {
  const income = transactions
    .filter((tr: TransactionType) => tr.type === 'income')
    .reduce((acc: number, tr: TransactionType) => acc + tr.amount, 0);

  const expense = transactions
    .filter((tr: TransactionType) => tr.type === 'expense')
    .reduce((acc: number, tr: TransactionType) => acc + tr.amount, 0);

  const balance = income - expense;


  return (
    <div className='bg-white p-4 rounded shadow flex flex-col gap-2'>
      <p className='flex justify-between rounded cursor-pointer text-gray-700 bg-gray-50 px-4 py-2 hover:bg-gray-200 hover:text-gray-900'><span className='font-semibold'>Баланс:</span> {balance}</p>
      <p className='flex justify-between rounded cursor-pointer text-gray-700 bg-gray-50 px-4 py-2 hover:bg-gray-200 hover:text-gray-900'><span className='font-semibold'>Доход: </span>{income}</p>
      <p className='flex justify-between rounded cursor-pointer text-gray-700 bg-gray-50 px-4 py-2 hover:bg-gray-200 hover:text-gray-900'><span className='font-semibold'>Расход:</span> {expense}</p>
    </div>
  )
}

export default Summary