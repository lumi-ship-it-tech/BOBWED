import { useMemo, useState } from 'react'
import Landing from './components/Landing.jsx'
import CreateWedding from './components/CreateWedding.jsx'
import Dashboard from './components/Dashboard.jsx'
import GiftPanel from './components/GiftPanel.jsx'
import './App.css'

const initialWedding = {
  couple: '',
  date: '',
  location: '',
  celebrantWallet: '',
  story:
    'Plan the wedding, share the celebration page, and let guests gift BOBOOCOIN on Solana devnet.',
}

const boboocoinMint = 'GK4P6ij4JUkCjkTP1Bn8xQg22pwupsAgMs2SdMsv2Pvx'

function App() {
  const [wedding, setWedding] = useState(initialWedding)
  const [view, setView] = useState('home')

  const formattedDate = useMemo(() => {
    if (!wedding.date) return 'Choose a date'

    return new Intl.DateTimeFormat('en', {
      dateStyle: 'long',
    }).format(new Date(`${wedding.date}T12:00:00`))
  }, [wedding.date])

  function handleCreateWedding(nextWedding) {
    setWedding(nextWedding)
    setView('dashboard')
  }

  return (
    <main className="app-shell">
      <Landing
        couple={wedding.couple}
        date={formattedDate}
        location={wedding.location}
        mintAddress={boboocoinMint}
        onCreate={() => setView('create')}
        onDashboard={() => setView('dashboard')}
      />

      {view === 'create' && (
        <CreateWedding wedding={wedding} onSubmit={handleCreateWedding} />
      )}

      {view === 'dashboard' && (
        <section className="workspace">
          <Dashboard wedding={wedding} formattedDate={formattedDate} />
          <GiftPanel wedding={wedding} mintAddress={boboocoinMint} />
        </section>
      )}
    </main>
  )
}

export default App
