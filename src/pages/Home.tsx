import React, { useEffect } from 'react'
import Summary from '../components/transactions/summary'
import TransactionForm, { TransactionType } from '../components/transactions/transaction-form'
import Transaction_list from '../components/transactions/transaction-list'
import ExpenseCharts from "../components/transactions/expenseve-charts"
import axios from 'axios'

const Home = () => {

    useEffect(() => {
        const handletTransactions = async () => {
            const token = localStorage.getItem("token");
        if (!token) {
          return window.location.href = "/auth";
        }
        await axios.get("http://localhost:3000/api/transactions", {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }).then((res) => setTransactions(res.data))
        }
        handletTransactions()
    }, [])

    const [transations, setTransactions] = React.useState<TransactionType[]>([])
    
      const addTransaction = async(tr: TransactionType) => {
        const token = localStorage.getItem("token");
        if (!token) {   
            return window.location.href = "/auth";
        }
        console.log(tr)
        await axios.post("http://localhost:3000/api/transactions/create", tr, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }).then((res) => {
            setTransactions([res.data, ...transations])
        }).catch((err) => {
            console.log(err)
        }
        )
      }

      const deleteTransaction = async (id: number) => {
        const token = localStorage.getItem("token");
        if (!token) {
          return window.location.href = "/auth";
        }
        await axios.delete(`http://localhost:3000/api/transactions/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }).then(() => { 
            setTransactions(transations.filter((tr) => tr._id !== id))
        })
    }

      const logOut = () => {
        localStorage.removeItem("token")
        window.location.href = "/auth"
      }
    
      return (
        <div className="min-h-screen bg-gray-100 p-6">
          <div className="max-w-3xl mx-auto space-y-6">
            <header className='flex justify-between items-center'>
                <h1 className="text-3xl font-bold text-center">Expense Tracker</h1>
                <button onClick={logOut} className='bg-white shadow px-2 py-1 rounded border-none text-gray-800 font-semibold text-sm'>Log out</button>
            </header>
            <Summary transactions={transations} />
            <TransactionForm onAdd={addTransaction} />
            <ExpenseCharts transactions={transations} />
            <Transaction_list deleteTx={deleteTransaction} transactions={transations} />
          </div>
        </div>
      )
}

export default Home