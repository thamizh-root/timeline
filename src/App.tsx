import { BrowserRouter as Router, Routes, Route, useParams, Link } from 'react-router-dom'
import Timeline from './components/Timeline'
import { timelineData as constitutionData } from './data/polity/constitution'
import { timelineData as rebellionsData } from './data/history/rebellions'

// Registry to map path to data
const timelineRegistry: Record<string, Record<string, any>> = {
  polity: {
    constitution: constitutionData,
  },
  history: {
    rebellions: rebellionsData,
  }
}

function Dashboard() {
  const units = [
    {
      id: 'polity',
      title: 'Indian Polity',
      icon: '⚖️',
      color: 'from-blue-600 to-indigo-700',
      topics: [
        { id: 'constitution', name: 'Constitution & Amendments' }
      ]
    },
    {
      id: 'history',
      title: 'History & Culture',
      icon: '📜',
      color: 'from-amber-600 to-orange-700',
      topics: [
        { id: 'rebellions', name: 'South Indian Rebellions' }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
      <header className="mb-12 text-center">
        <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 mb-6 tracking-tighter">
          Master the Timeline
        </h1>
        <div className="flex flex-col items-center gap-2">
          <p className="text-xl text-gray-300 font-medium tracking-wide uppercase"> Revision Dashboard</p>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"></div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        {units.map((unit) => (
          <div key={unit.id} className="bg-gray-800 rounded-3xl p-8 border border-gray-700 shadow-2xl transition-all hover:scale-[1.02] hover:border-gray-500">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${unit.color} flex items-center justify-center text-3xl mb-6 shadow-lg`}>
              {unit.icon}
            </div>
            <h2 className="text-2xl font-bold mb-4">{unit.title}</h2>
            <div className="space-y-3">
              {unit.topics.map((topic) => (
                <Link
                  key={topic.id}
                  to={`/${unit.id}/${topic.id}`}
                  className="flex items-center justify-between p-4 bg-gray-700/50 rounded-xl hover:bg-gray-700 transition-colors group"
                >
                  <span className="text-gray-200 group-hover:text-white font-medium">{topic.name}</span>
                  <span className="text-gray-500 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <footer className="mt-20 text-gray-500 text-sm italic">
        "Victory belongs to the most persevering."
      </footer>
    </div>
  )
}

function TimelinePage() {
  const { category, topic } = useParams<{ category: string; topic: string }>()
  const data = (category && topic) ? timelineRegistry[category]?.[topic] : null

  if (!data) {
    return <Dashboard />
  }

  return (
    <div className="h-screen bg-gray-900 overflow-hidden relative group">
      <Timeline data={data} />
      
      {/* Tiny Floating Home Button - almost invisible until hover */}
      <div className="absolute top-4 left-4 z-50 opacity-10 group-hover:opacity-100 transition-opacity">
        <Link 
          to="/" 
          className="bg-gray-800/80 backdrop-blur-sm p-3 rounded-xl shadow-xl border border-gray-700 flex items-center gap-2 text-xs font-bold hover:bg-gray-700 transition-colors"
        >
          <span>🏠</span> DASHBOARD
        </Link>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/:category/:topic" element={<TimelinePage />} />
        {/* Wildcard redirect to Dashboard */}
        <Route path="*" element={<Dashboard />} />
      </Routes>
    </Router>
  )
}

export default App
