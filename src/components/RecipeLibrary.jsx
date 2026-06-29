import { useState } from 'react'
import recipesData from '../data/recipes.json'
import { Search, Clock, Tag } from 'lucide-react'

const CATEGORY_COLORS = {
  proteína: '#e8f5e9',
  vegetal:  '#e3f2fd',
  fruta:    '#fff8e1',
  cereal:   '#fce4ec',
  outro:    '#f3e5f5',
}

const CATEGORY_EMOJI = {
  proteína: '🥩',
  vegetal:  '🥦',
  fruta:    '🍓',
  cereal:   '🌾',
  outro:    '🍽️',
}

export default function RecipeLibrary({ onAddToWeek }) {
  const [recipes] = useState(recipesData)
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState('todas')
  const [selected, setSelected] = useState(null)

  const categories = ['todas', ...new Set(recipes.map(r => r.category))]

  const filtered = recipes.filter(r => {
    const matchSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    const matchCat = filterCat === 'todas' || r.category === filterCat
    return matchSearch && matchCat
  })

  return (
    <div style={{ padding: '1rem' }}>
      {/* Barra de pesquisa */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '180px' }}>
          <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Pesquisar receitas..."
            style={{ width: '100%', paddingLeft: '2rem', padding: '0.5rem 0.5rem 0.5rem 2rem', border: '1px solid #e0e0e0', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }}
          />
        </div>
        <select
          value={filterCat}
          onChange={e => setFilterCat(e.target.value)}
          style={{ padding: '0.5rem', border: '1px solid #e0e0e0', borderRadius: 8, fontSize: 14, background: '#fff' }}
        >
          {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
        </select>
      </div>

      {/* Grid de receitas */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.75rem' }}>
        {filtered.map(recipe => (
          <div
            key={recipe.id}
            onClick={() => setSelected(selected?.id === recipe.id ? null : recipe)}
            style={{
              background: CATEGORY_COLORS[recipe.category] || '#fafafa',
              border: selected?.id === recipe.id ? '2px solid #4caf50' : '1px solid #e8e8e8',
              borderRadius: 10,
              padding: '0.85rem',
              cursor: 'pointer',
              transition: 'box-shadow 0.15s',
              boxShadow: selected?.id === recipe.id ? '0 2px 8px rgba(76,175,80,0.2)' : '0 1px 3px rgba(0,0,0,0.06)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
              <span style={{ fontSize: 20 }}>{CATEGORY_EMOJI[recipe.category] || '🍽️'}</span>
              <strong style={{ fontSize: 14, lineHeight: 1.3 }}>{recipe.name}</strong>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
              {recipe.tags.slice(0, 3).map(t => (
                <span key={t} style={{ fontSize: 11, background: 'rgba(0,0,0,0.07)', borderRadius: 4, padding: '1px 6px' }}>
                  {t}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: 12, color: '#666' }}>
              <Clock size={12} /> {recipe.time} min &nbsp;·&nbsp; {recipe.texture}
            </div>

            {selected?.id === recipe.id && (
              <div style={{ marginTop: '0.75rem', borderTop: '1px solid rgba(0,0,0,0.08)', paddingTop: '0.75rem' }}>
                <p style={{ fontSize: 12, color: '#444', margin: '0 0 0.5rem' }}><strong>Ingredientes:</strong> {recipe.ingredients.join(', ')}</p>
                <p style={{ fontSize: 12, color: '#555', margin: '0 0 0.5rem' }}>💬 {recipe.notes}</p>
                <p style={{ fontSize: 12, color: '#666', margin: '0 0 0.6rem' }}>🍽️ Refeições: {recipe.meals.join(', ')}</p>
                {onAddToWeek && (
                  <button
                    onClick={e => { e.stopPropagation(); onAddToWeek(recipe) }}
                    style={{ fontSize: 12, background: '#4caf50', color: '#fff', border: 'none', borderRadius: 6, padding: '4px 12px', cursor: 'pointer' }}
                  >
                    + Adicionar ao plano
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <p style={{ color: '#999', fontSize: 14 }}>Nenhuma receita encontrada.</p>
        )}
      </div>
    </div>
  )
}
