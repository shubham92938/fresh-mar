import { useState, useEffect } from 'react'

function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    // Pehle localStorage check karo
    // Agar user ne pehle dark mode use kiya tha toh yaad rahega
    return localStorage.getItem('theme') === 'dark'
  })

  useEffect(() => {
    // html element pe data-theme attribute lagao
    document.documentElement.setAttribute(
      'data-theme',
      isDark ? 'dark' : 'light'
    )
    // User ka choice save karo
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const toggleDark = () => setIsDark(prev => !prev)

  return { isDark, toggleDark }
}

export default useDarkMode