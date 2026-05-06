function ExpenseTable({ expenses, onDelete }) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-gray-200">
          <th>Name</th>
          <th>Description</th>
          <th>Category</th>
          <th>Amount</th>
          <th>Date</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map(ex => (
          <tr key={ex.id} className="border-b">
            <td>{ex.name}</td>
            <td>{ex.description}</td>
            <td>{ex.category}</td>
            <td>{ex.amount}</td>
            <td>{ex.date}</td>
            <td>
              <button onClick={() => onDelete(ex.id)} className="text-red-500">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
export default ExpenseTable