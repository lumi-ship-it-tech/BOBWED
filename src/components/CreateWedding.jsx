import { Save } from 'lucide-react'
import { useState } from 'react'
import './CreateWedding.css'

function CreateWedding({ wedding, onSubmit }) {
  const [form, setForm] = useState(wedding)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit(form)
  }

  return (
    <section className="create-wedding">
      <div>
        <p className="section-label">Setup</p>
        <h2>Create your wedding page</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <label>
          Couple name
          <input
            name="couple"
            type="text"
            value={form.couple}
            onChange={handleChange}
            placeholder="Aisha & Daniel"
            required
          />
        </label>

        <label>
          Wedding date
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Location
          <input
            name="location"
            type="text"
            value={form.location}
            onChange={handleChange}
            placeholder="City, Country"
            required
          />
        </label>

        <label className="full-span">
          Celebrant wallet address
          <input
            name="celebrantWallet"
            type="text"
            value={form.celebrantWallet}
            onChange={handleChange}
            placeholder="Solana devnet wallet that receives BOBOOCOIN"
            required
          />
        </label>

        <label className="full-span">
          Story
          <textarea
            name="story"
            value={form.story}
            onChange={handleChange}
            rows="4"
            placeholder="Tell guests what makes the day special."
          />
        </label>

        <button type="submit" className="primary-button">
          <Save size={18} aria-hidden="true" />
          Save wedding
        </button>
      </form>
    </section>
  )
}

export default CreateWedding
