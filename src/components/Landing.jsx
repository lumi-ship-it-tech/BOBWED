import { CalendarHeart, Coins, LayoutDashboard, Sparkles } from 'lucide-react'
import './Landing.css'

function Landing({ couple, date, location, mintAddress, onCreate, onDashboard }) {
  const weddingTitle = couple || 'BoboWed'
  const eventDate = date === 'Choose a date' ? 'Create a wedding to begin' : date
  const eventLocation = location || 'Wedding planner + BOBOOCOIN gifting'

  return (
    <section className="landing">
      <div className="landing-copy">
        <p className="eyebrow">
          <Sparkles size={16} aria-hidden="true" />
          Bobooverse hackathon on X
        </p>
        <h1>{weddingTitle}</h1>
        <p className="lead">
          Plan weddings, manage the celebration, and let guests gift BOBOOCOIN
          to the celebrant on Solana devnet.
        </p>
        <div className="landing-actions">
          <button type="button" className="primary-button" onClick={onCreate}>
            <CalendarHeart size={18} aria-hidden="true" />
            Create wedding
          </button>
          <button type="button" className="ghost-button" onClick={onDashboard}>
            <LayoutDashboard size={18} aria-hidden="true" />
            View dashboard
          </button>
        </div>
      </div>

      <aside className="event-card" aria-label="Wedding preview">
        <span>Devnet token gift</span>
        <strong>BOBOOCOIN</strong>
        <p>{eventDate}</p>
        <p>{eventLocation}</p>
        <div className="mint-chip">
          <Coins size={16} aria-hidden="true" />
          <code>{mintAddress}</code>
        </div>
      </aside>
    </section>
  )
}

export default Landing
