import { useState } from 'react'
import weekData from '../data/weekPlan.json'
import recipesData from '../data/recipes.json'
import { Plus, X } from 'lucide-react'

const MEALS = ['pequeno-almoço', 'almoço', 'lanche', 'jantar']
const MEAL_EMOJI = { 'pequeno-almoço': '🌅', 'almoço': '☀️', 'lanche': '🍎', 'jantar': '🌙' }

export default function WeekPlanner() {
  const [plan, setPlan] = useState(weekData.days)
  const [picking, setPicking] = useState(null) // { dayIdx, meal }

  const assign = (recipe) => {
    if (!picking) return
    const updated = plan.map((d, i) => {
      if (i !== picking.dayIdx) return d
      return { ...d, meals: { ...d.meals, [picking.meal]: recipe.name } }
    })
    setPlan(updated)
    setPicking(null)
  }

  const clear = (dayIdx, meal) => {
    const updated = plan.map((d, i) => {
      if (i !== dayIdx) return d
      return { ...d, meals: { ...d.meals, [meal]: null } }
    })
    setPlan(updated)
  }

  return (
    <div style={{ padding: '1rem', overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', minWidth: 600, width: '100%', fontSize: 13 }}>
        <thead>
          <tr>
            <th style={{ padding: '8px 12px', textAlign: 'left', background: '#f9f9f9', border: '1px solid #eee', width: 90 }}>Refeição</th>
            {plan.map(d => (
              <th key={d.day} style={{ padding: '8px 6px', textAlign: 'center', background: '#f9f9f9', border: '1px solid #eee', fontWeight: 600, fontSize: 12 }}>
                {d.day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MEALS.map(meal => (
            <tr key={meal}>
              <td style={{ padding: '8px 12px', border: '1px solid #eee', fontWeight: 500, whiteSpace: 'nowrap' }}>
                {MEAL_EMOJI[meal]} {meal}
              </td>
              {plan.map((d, dayIdx) => {
                const value = d.meals[meal]
                const isActive = picking?.dayIdx === dayIdx && picking?.meal === meal
                return (
                  <td key={d.day} style={{
                    padding: '6px',
                    border: '1px solid #eee',
                    textAlign: 'center',
                    background: isActive ? '#e8f5e9' : value ? '#f1f8e9' : '#fff',
                    minWidth: 80,
                  }}>
                    {value ? (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                        <span style={{ fontSize: 11 }}>{value}</span>
                        <button
                          onClick={() => clear(dayIdx, meal)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#999', padding: 0, lineHeight: 1 }}
                        ><X size={12} /></button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setPicking(isActive ? null : { dayIdx, meal })}
                        style={{
                          background: isActive ? '#4caf50' : 'none',
                          color: isActive ? '#fff' : '#bbb',
                          border: `1px dashed ${isActive ? '#4caf50' : '#ccc'}`,
                          borderRadius: 6,
                          cursor: 'pointer',
                          fontSize: 12,
                          padding: '3px 8px',
                          width: '100%',
                        }}
                      >
                        {isActive ? 'escolher ↓' : <Plus size={12} />}
                      </button>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Picker inline */}
      {picking && (
        <div style={{ marginTop: '1rem', background: '#f9f9f9', borderRadius: 10, padding: '0.75rem', border: '1px solid #e0e0e0' }}>
          <p style={{ fontSize: 13, fontWeight: 600, margin: '0 0 0.5rem' }}>
            Escolhe uma receita para <strong>{plan[picking.dayIdx].day}</strong> — {MEAL_EMOJI[picking.meal]} {picking.meal}:
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {recipesData
              .filter(r => r.meals.includes(picking.meal))
              .map(r => (
                <button
                  key={r.id}
                  onClick={() => assign(r)}
                  style={{ fontSize: 12, padding: '4px 12px', borderRadius: 6, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}
                >
                  {r.name}
                </button>
              ))}
            {recipesData.filter(r => r.meals.includes(picking.meal)).length === 0 && (
              <span style={{ fontSize: 12, color: '#999' }}>Sem receitas para esta refeição ainda.</span>
            )}
          </div>
        </div>
      )}

      <p style={{ fontSize: 11, color: '#aaa', marginTop: '0.75rem' }}>
        💡 Clica no + para atribuir uma receita. O plano é guardado nesta sessão.
      </p>
    </div>
  )
}
