import { CalendarDays, Coins, MapPin, Users } from 'lucide-react'
import './Dashboard.css'

const stats = [
  { label: 'Guest list', value: 'Plan', icon: Users },
  { label: 'BOBOOCOIN gifts', value: 'Devnet', icon: Coins },
  { label: 'Timeline', value: 'Live', icon: CalendarDays },
]

function Dashboard({ wedding, formattedDate }) {
  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <div>
          <p className="section-label">Dashboard</p>
          <h2>{wedding.couple || 'Create your wedding'}</h2>
        </div>
        {wedding.location && (
          <span className="location-pill">
            <MapPin size={16} aria-hidden="true" />
            {wedding.location}
          </span>
        )}
      </div>

      <p className="dashboard-date">{formattedDate}</p>
      <p className="dashboard-story">{wedding.story}</p>
      {wedding.celebrantWallet && (
        <p className="wallet-preview">
          Celebrant wallet: <code>{wedding.celebrantWallet}</code>
        </p>
      )}

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <article className="stat-card" key={stat.label}>
              <Icon size={20} aria-hidden="true" />
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Dashboard
