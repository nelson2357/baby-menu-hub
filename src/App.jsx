import { useState } from 'react'
import RecipeLibrary from './components/RecipeLibrary'
import WeekPlanner from './components/WeekPlanner'
import FoodTracker from './components/FoodTracker'
import SmartSuggestions from './components/SmartSuggestions'
import { BookOpen, Calendar, CheckSquare, Lightbulb } from 'lucide-react'
import './App.css'

const TABS = [
  { id: 'planner',     label: 'Plano Semanal',  icon: Calendar,     component: WeekPlanner },
  { id: 'recipes',     label: 'Receitas',        icon: BookOpen,     component: RecipeLibrary },
  { id: 'tracker',     label: 'Alimentos',       icon: CheckSquare,  component: FoodTracker },
  { id: 'suggestions', label: 'Sugestões',       icon: Lightbulb,    component: SmartSuggestions },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('planner')
  const ActiveComponent = TABS.find(t => t.id === activeTab)?.component

  return (
    <div style={{
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      maxWidth: 860,
      margin: '0 auto',
      minHeight: '100vh',
      background: '#fafafa',
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
        padding: '1.25rem 1.5rem',
        color: '#fff',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: 28 }}>🍼</span>
          <div>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: '-0.3px' }}>Baby Menu Hub</h1>
            <p style={{ margin: '2px 0 0', fontSize: 12, opacity: 0.85 }}>12 meses · BLW + assistida · alta densidade nutricional</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        background: '#fff',
        borderBottom: '1px solid #eee',
        overflowX: 'auto',
      }}>
        {TABS.map(tab => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.85rem 1.1rem',
                border: 'none',
                borderBottom: isActive ? '2px solid #4caf50' : '2px solid transparent',
                background: 'none',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? '#2e7d32' : '#666',
                whiteSpace: 'nowrap',
                transition: 'color 0.15s',
              }}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Conteúdo */}
      <div style={{ background: '#fff', minHeight: 500, borderBottom: '1px solid #eee' }}>
        {ActiveComponent && <ActiveComponent />}
      </div>

      {/* Footer */}
      <div style={{ padding: '0.75rem 1.5rem', fontSize: 11, color: '#bbb', textAlign: 'center' }}>
        Baby Menu Hub · alimentado via Telegram 💬
      </div>
    </div>
  )
}
