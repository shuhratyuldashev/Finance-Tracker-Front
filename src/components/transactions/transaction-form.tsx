import React from 'react'

export type TransactionType = {
  _id?: number;
  id: number
  description: string
  amount: number
  type: string
} 

const TransactionForm = ({ onAdd }: { onAdd: (tr: TransactionType) => void }) => {
  const [description, setDescription] = React.useState('')
  const [amount, setAmount] = React.useState(0)
  const [type, setType] = React.useState('income')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (description && amount) {

      const tr: TransactionType = {
        id: Date.now(),
        description,
        amount: Number(amount),
        type,
      }

      onAdd(tr)

      setDescription('')
      setAmount(0)
    }
  }

  return (
    <form onSubmit={handleSubmit} className='bg-white p-4 flex flex-col gap-4 rounded shadow spacy-y-4'>
      <div>
        <input type="text" 
          placeholder='Описание транзакции'
          className='w-full p-2 shadow rounded focus:outline-none focus:ring-2 focus:ring-gray-500'
          value={description}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDescription(e?.target?.value)}
        />
      </div>
      <div>
        <input type="number" 
          placeholder='Сумма'
          className='w-full p-2 shadow rounded focus:outline-none focus:ring-2 focus:ring-gray-500'
          value={amount}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmount(e?.target?.value)}
        />
      </div>
      <div className='flex gap-4'>
        <button 
          type='button'
          onClick={() => setType("expense")} 
          className={`text-start w-1/2 shadow px-4 py-2 rounded ${type === "expense" ? "opacity-100 ring-2 ring-gray-500" : "opacity-65"}`}>
          Расход
        </button>
        <button 
          type='button'
          onClick={() => setType("income")} 
          className={`text-start w-1/2 shadow px-4 py-2 rounded ${type === "income" ? "opacity-100 ring-2 ring-gray-500" : "opacity-65"}`}>
          Доход
        </button>
      </div>
      <button onClick={handleSubmit} className='text-gray-700 font-semibold bg-gray-200 px-4 py-2 hover:bg-gray-300 hover:text-gray-900 rounded'>Добавить</button>
    </form>
  )
}

export default TransactionForm