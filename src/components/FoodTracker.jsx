import { useState } from 'react'
import introduced from '../data/introduced.json'
import { CheckCircle, PlusCircle } from 'lucide-react'

export default function FoodTracker() {
  const [foods, setFoods] = useState(introduced)
  const [newFood, setNewFood] = useState('')
  const [newReaction, setNewReaction] = useState('✅ bem tolerado')

  const add = () => {
    if (!newFood.trim()) return
    setFoods([...foods, {
      food: newFood.trim(),
      introducedAt: new Date().toISOString().slice(0, 7),
      reaction: newReaction,
    }])
    setNewFood('')
  }

  const REACTION_OPTIONS = ['✅ bem tolerado', '⚠️ tolerado com reservas', '❌ reação adversa', '🔄 a testar']

  return (
    <div style={{ padding: '1rem' }}>
      <h3 style={{ fontSize: 15, marginBottom: '0.75rem' }}>Alimentos introduzidos</h3>

      {/* Tabela */}
      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f9f9f9' }}>
              <th style={thStyle}>Alimento</th>
              <th style={thStyle}>Introduzido em</th>
              <th style={thStyle}>Reação</th>
            </tr>
          </thead>
          <tbody>
            {foods.map((f, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={tdStyle}>{f.food}</td>
                <td style={{ ...tdStyle, color: '#777' }}>{f.introducedAt}</td>
                <td style={tdStyle}>{f.reaction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Adicionar novo */}
      <div style={{ background: '#f5f5f5', borderRadius: 10, padding: '0.85rem' }}>
        <p style={{ fontSize: 13, fontWeight: 600, margin: '0 0 0.6rem' }}>
          <PlusCircle size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          Registar novo alimento
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <input
            value={newFood}
            onChange={e => setNewFood(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && add()}
            placeholder="Nome do alimento"
            style={{ flex: 1, minWidth: 140, padding: '0.45rem 0.6rem', border: '1px solid #ddd', borderRadius: 7, fontSize: 13 }}
          />
          <select
            value={newReaction}
            onChange={e => setNewReaction(e.target.value)}
            style={{ padding: '0.45rem 0.6rem', border: '1px solid #ddd', borderRadius: 7, fontSize: 13, background: '#fff' }}
          >
            {REACTION_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
          <button
            onClick={add}
            style={{ background: '#4caf50', color: '#fff', border: 'none', borderRadius: 7, padding: '0.45rem 1rem', fontSize: 13, cursor: 'pointer' }}
          >
            Adicionar
          </button>
        </div>
      </div>

      <p style={{ fontSize: 11, color: '#bbb', marginTop: '0.75rem' }}>
        {foods.length} alimentos registados · 12 meses
      </p>
    </div>
  )
}

const thStyle = { padding: '8px 12px', textAlign: 'left', fontWeight: 600, fontSize: 12, color: '#555', borderBottom: '1px solid #eee' }
const tdStyle = { padding: '7px 12px' }
