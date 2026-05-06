import { useState } from 'react'

function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState({ name: '', description: '', category: '', amount: '', date: '' })

  const submit = (e) => {
    e.preventDefault()
    onAdd(form)
    setForm({ name: '', description: '', category: '', amount: '', date: '' })
  }

  return (
    <form onSubmit={submit} className="mb-8 grid gap-2 w-64">
      <input border="1" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
      <input border="1" placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
      <input border="1" placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} required />
      <input border="1" type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} required />
      <input border="1" type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
      <button className="bg-black text-white p-2">Submit</button>
    </form>
  )
}
export default ExpenseForm