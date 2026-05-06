import { useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseTable from './components/ExpenseTable'
import SearchBar from './components/SearchBar'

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
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">Xpense Tracker Pro</h1>
      <ExpenseForm onAdd={addExpense} />
      <SearchBar onSearch={setQuery} />
      <ExpenseTable expenses={filtered} onDelete={deleteExpense} />
    </div>
  )
}
export default App