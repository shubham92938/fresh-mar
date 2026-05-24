import { createContext, useContext, useState } from 'react'

const SearchContext = createContext()

export function SearchProvider({ children }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOption, setSortOption] =
  useState('default');

  return (
    <SearchContext.Provider
      value={{
        searchTerm,
        setSearchTerm,
        sortOption,
        setSortOption,
      }}
    >
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  return useContext(SearchContext)
   
}
