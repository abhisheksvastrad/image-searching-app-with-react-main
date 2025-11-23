import { useState } from 'react'
import './SearchBar.css'

function SearchBar({ onSubmit }) {
  const [term, setTerm] = useState('')
  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(term)
  }
  return (
    <div className='search-bar'>
      <form onSubmit={handleSubmit}>
        <label>Explore a world of images...</label>
        <input
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Type your keywords here..."
        />
        <button onClick={handleSubmit}>search</button>
      </form>
    </div>
  )
}

export default SearchBar
