import recipesData from '../data/recipes.json'
import introducedData from '../data/introduced.json'
import { Lightbulb, AlertCircle } from 'lucide-react'

const NUTRIENT_GROUPS = {
  'ferro': ['vaca', 'fígado', 'cordeiro', 'porco', 'lentilhas', 'espinafres'],
  'ómega-3': ['salmão', 'sardinha', 'atum', 'cavala'],
  'vitamina D': ['salmão', 'ovo', 'sardinha'],
  'zinco': ['vaca', 'fígado', 'frango', 'porco'],
  'cálcio': ['iogurte', 'queijo', 'leite', 'grelos', 'brócolos'],
  'vitamina A': ['fígado', 'cenoura', 'batata-doce', 'abóbora'],
}

export default function SmartSuggestions() {
  const introducedFoods = introducedData.map(f => f.food.toLowerCase())
  const recipeNames = recipesData.map(r => r.name.toLowerCase())

  // Verificar gaps nutricionais
  const gaps = []
  for (const [nutrient, sources] of Object.entries(NUTRIENT_GROUPS)) {
    const covered = sources.some(s => introducedFoods.some(f => f.includes(s)))
    if (!covered) {
      gaps.push({ nutrient, sources })
    }
  }

  // Sugestões de rotação
  const suggestions = [
    {
      type: 'tip',
      icon: '🫀',
      title: 'Fígado esta semana?',
      text: 'Não esquecer os cubos de fígado congelados (~5g) — adicionar à sopa ou puré, 1x/semana.',
    },
    {
      type: 'tip',
      icon: '🦴',
      title: 'Tutano',
      text: 'Derreter um cubo de tutano congelado sobre puré ou sopa para enriquecer em gorduras e micronutrientes.',
    },
    {
      type: 'tip',
      icon: '🐟',
      title: 'Peixe gordo 2x/semana',
      text: 'Salmão, sardinha ou cavala — idealmente 2 vezes por semana para ómega-3 e vitamina D.',
    },
    {
      type: 'diversity',
      icon: '🌈',
      title: 'Variedade de vegetais',
      text: 'Rodar entre brócolos, agrião, abóbora, courgette, cenoura e espinafres para diversidade de fitonutrientes.',
    },
  ]

  return (
    <div style={{ padding: '1rem' }}>
      {/* Gaps nutricionais */}
      {gaps.length > 0 && (
        <div style={{ marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: 14, display: 'flex', alignItems: 'center', gap: 6, marginBottom: '0.6rem' }}>
            <AlertCircle size={16} color="#ff9800" /> Grupos ainda não cobertos
          </h3>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {gaps.map(g => (
              <div key={g.nutrient} style={{ background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 8, padding: '6px 12px', fontSize: 12 }}>
                <strong>{g.nutrient}</strong>
                <span style={{ color: '#888', marginLeft: 6 }}>ex: {g.sources.slice(0, 3).join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sugestões */}
      <h3 style={{ fontSize: 14, display: 'flex', alignItems: 'center', gap: 6, marginBottom: '0.75rem' }}>
        <Lightbulb size={16} color="#4caf50" /> Sugestões para esta semana
      </h3>
      <div style={{ display: 'grid', gap: '0.65rem' }}>
        {suggestions.map((s, i) => (
          <div key={i} style={{
            background: '#f9fbe7',
            border: '1px solid #e8f5e9',
            borderRadius: 10,
            padding: '0.75rem 1rem',
            fontSize: 13,
          }}>
            <p style={{ margin: 0, fontWeight: 600 }}>{s.icon} {s.title}</p>
            <p style={{ margin: '4px 0 0', color: '#555', lineHeight: 1.5 }}>{s.text}</p>
          </div>
        ))}
      </div>

      {/* Nota de protocolo */}
      <div style={{ marginTop: '1.25rem', background: '#e8f5e9', borderRadius: 8, padding: '0.75rem', fontSize: 12, color: '#388e3c' }}>
        🍼 <strong>12 meses:</strong> Transição gradual para mesa familiar. Priorizar proteína animal em pelo menos 2 refeições/dia. Azeite e manteiga em todas as refeições. Evitar açúcar, sal e mel.
      </div>
    </div>
  )
}
