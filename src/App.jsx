import { useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseTable from './components/ExpenseTable'
import SearchBar from './components/SearchBar'
import './App.css'

function App() {
  const [expenses, setExpenses] = useState([])
  const [query, setQuery] = useState("")

  const addExpense = (data) => {
    setExpenses([...expenses, { ...data, id: Date.now() }])
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(ex => ex.id !== id))
  }

  const filtered = expenses.filter(ex => 
    ex.description.toLowerCase().includes(query.toLowerCase())
  )


  return (
  <div className="layout">

    <div className="left-panel">
      <h1 className="text-xl font-bold mb-4">Xpense Tracker Pro</h1>
      <ExpenseForm onAdd={addExpense} />
    </div>

    <div className="right-panel">
      <SearchBar onSearch={setQuery} />
      <ExpenseTable expenses={filtered} onDelete={deleteExpense} />
    </div>

  </div>
)


}
export default App
