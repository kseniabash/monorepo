import React, { useState } from 'react'
import LongItemsList from '../LongItemsList/LongItemsList'

export default function SearchInput() {
  const [query, setQuery] = useState('');

  return (
	<div>
      <input type='text' value={query} onChange={(e) => setQuery(e.target.value)} />
      <LongItemsList query={query} />
  </div>
  )
}
