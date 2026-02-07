import { useState } from 'react'
import './App.css'
import Hero from './components/Hero'
import Reasons from './components/Reasons'
import Forgiveness from './components/Forgiveness'
import Success from './components/Success'

function App() {
  const [forgiven, setForgiven] = useState(false)

  if (forgiven) {
    return <Success />
  }

  return (
    <div className="app-container">
      <Hero />
      <Reasons />
      <Forgiveness onForgive={() => setForgiven(true)} />

      <footer style={{ marginTop: '4rem', padding: '2rem', opacity: 0.6, fontSize: '0.9rem' }}>
        Made with ❤️ for Manasa
      </footer>
    </div>
  )
}

export default App
