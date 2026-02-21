import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [fact, setFact] = useState('')
  const [loading, setLoading] = useState(false)
  const API_URL = 'https://uselessfacts.jsph.pl/api/v2/facts/random'

  useEffect(() => {
    fetchFact()
  }, [])

  const fetchFact = async () => {
    setLoading(true)
    try {
      const response = await fetch(API_URL)
      const data = await response.json()
      setFact(data.text)
    } catch (error) {
      console.error('Error fetching fact:', error)
      setFact('Failed to load fact')
    } finally {
      setLoading(false)
    }
  }

  return (
      <>
        <header className="header">
          <h1>🎉 Fun Facts Generator 🎉</h1>
          <p className="subtitle">Discover something new every click!</p>
        </header>
        <main className="container">
          <section className="counter-section">
            <button onClick={() => setCount((count) => count + 1)} className="count-btn">
              <span role="img" aria-label="counter">🔢</span> Count: {count}
            </button>
          </section>
          <section className="fact-card">
            <h2>Random Fact</h2>
            <div className="fact-content">
              {loading ? (
                <p className="loading">Loading fact...</p>
              ) : (
                <p className="fact-text">{fact}</p>
              )}
            </div>
            <button onClick={fetchFact} className="fetch-btn">
              <span role="img" aria-label="refresh">🔄</span> Get Another Fact
            </button>
          </section>
        </main>
        <footer className="footer">
          <p>Made with <span role="img" aria-label="love">❤️</span> using React & Vite</p>
        </footer>
      </>
  )
}

export default App