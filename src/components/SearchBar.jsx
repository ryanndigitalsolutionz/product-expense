function SearchBar({ onSearch }) {
  return (
    <input 
      className="border p-2 mb-4 w-full"
      placeholder="Search by description..." 
      onChange={(e) => onSearch(e.target.value)} 
    />
  )
}
export default SearchBar