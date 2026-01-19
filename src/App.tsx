import { useState } from 'react'
import './App.css'
import { AppRoutes } from '@/routes'
import { Header } from './components/layout/Header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <AppRoutes />
      </main>
    </div>
  )
}

export default App