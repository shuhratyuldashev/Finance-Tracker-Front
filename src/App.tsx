import React from "react"
import Summary from "./components/transactions/summary"
import TransactionForm, { TransactionType } from "./components/transactions/transaction-form"
import ExpenseCharts from "./components/transactions/expenseve-charts"
import TransactionList from "./components/transactions/transaction-list"
import Home from "./pages/Home"
import { Route, Routes } from "react-router-dom"
import Auth from "./pages/Auth"

const App = () => {
  const [transations, setTransactions] = React.useState<TransactionType[]>([
    {
      id: Date.now(),
      description: "Зарплата",
      amount: 25,
      type: "income",
    },
    {
      id: Date.now() + 1,
      description: "Кофе",
      amount: 5,
      type: "expense",
    },
    {
      id: Date.now() + 2,
      description: "Кино",
      amount: 10,
      type: "expense",
    },{
      id: Date.now(),
      description: "Зарплата",
      amount: 10,
      type: "income",
    },
  ])

  const addTransaction = (tr: TransactionType) => {
    setTransactions([tr, ...transations])
    console.log(tr)
  }


  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
    </Routes>
  )
}

export default App
