import { useEffect, useMemo, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import UserDashboard from './pages/UserDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import {
  defaultRecommendationRules,
  defaultTargets,
  foodNutrientData,
} from './data/nutrientData'
import { calculateNutrients, getDeficiencies } from './utils/calculateNutrients'

const USERS_STORAGE_KEY = 'nutrition_diet_app_users'
const FEEDBACK_STORAGE_KEY = 'nutrition_diet_app_feedback'
function App() {
  const [activePage, setActivePage] = useState('home')
  const [authPage, setAuthPage] = useState('login')
  const [users, setUsers] = useState(() => {
    const value = localStorage.getItem(USERS_STORAGE_KEY)
    return value ? JSON.parse(value) : []
  })
  const [currentUser, setCurrentUser] = useState(null)
  const [feedbackItems, setFeedbackItems] = useState(() => {
    const value = localStorage.getItem(FEEDBACK_STORAGE_KEY)
    return value ? JSON.parse(value) : []
  })
  const [targets, setTargets] = useState(defaultTargets)
  const [recommendationRules, setRecommendationRules] = useState(defaultRecommendationRules)
  const [totals, setTotals] = useState({
    calories: 0,
    protein: 0,
    iron: 0,
    calcium: 0,
    vitaminA: 0,
  })

  const deficiencies = useMemo(() => getDeficiencies(totals, targets), [totals, targets])

  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(feedbackItems))
  }, [feedbackItems])

  const handleAnalyze = (entries) => {
    const result = calculateNutrients(entries, foodNutrientData)
    setTotals(result)
  }

  const handleUpdateTarget = (key, value) => {
    setTargets((prev) => ({ ...prev, [key]: Number(value) || 0 }))
  }

  const handleUpdateRecommendation = (key, value) => {
    setRecommendationRules((prev) => ({ ...prev, [key]: value }))
  }

  const handleSignup = ({ name, email, password, role }) => {
    const normalizedEmail = email.trim().toLowerCase()
    if (users.some((user) => user.email === normalizedEmail)) {
      return { ok: false, message: 'An account with this email already exists.' }
    }

    const newUser = { id: Date.now(), name: name.trim(), email: normalizedEmail, password, role }
    setUsers((prev) => [...prev, newUser])
    setCurrentUser(newUser)
    setActivePage(role === 'admin' ? 'admin' : 'user')
    return { ok: true }
  }

  const handleLogin = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const found = users.find((user) => user.email === normalizedEmail && user.password === password)
    if (!found) {
      return { ok: false, message: 'Invalid email or password.' }
    }

    setCurrentUser(found)
    setActivePage(found.role === 'admin' ? 'admin' : 'user')
    return { ok: true }
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setAuthPage('login')
  }

  const handleUpdateUserRole = (userId, nextRole) => {
    setUsers((prev) => prev.map((user) => (user.id === userId ? { ...user, role: nextRole } : user)))
    setCurrentUser((prev) => (prev && prev.id === userId ? { ...prev, role: nextRole } : prev))
  }

  const handleDeleteUser = (userId) => {
    setUsers((prev) => prev.filter((user) => user.id !== userId))
    setFeedbackItems((prev) => prev.filter((item) => item.userId !== userId))
    setCurrentUser((prev) => (prev && prev.id === userId ? null : prev))
  }

  const handleSubmitFeedback = (text) => {
    if (!currentUser) return
    const item = {
      id: Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      text,
      date: new Date().toLocaleString(),
    }
    setFeedbackItems((prev) => [item, ...prev].slice(0, 40))
  }

  const handleDeleteFeedback = (feedbackId) => {
    setFeedbackItems((prev) => prev.filter((item) => item.id !== feedbackId))
  }

  const foods = Object.keys(foodNutrientData)
  const canAccessAdmin = currentUser?.role === 'admin'

  if (!currentUser) {
    if (authPage === 'signup') {
      return <Signup onSignup={handleSignup} onSwitchToLogin={() => setAuthPage('login')} />
    }
    return <Login onLogin={handleLogin} onSwitchToSignup={() => setAuthPage('signup')} />
  }

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      {activePage === 'home' && <Home onNavigate={setActivePage} />}
      {activePage === 'user' && (
        <UserDashboard
          foods={foods}
          onAnalyze={handleAnalyze}
          totals={totals}
          targets={targets}
          deficiencies={deficiencies}
          recommendationRules={recommendationRules}
          onSubmitFeedback={handleSubmitFeedback}
        />
      )}
      {activePage === 'admin' && canAccessAdmin && (
        <AdminDashboard
          targets={targets}
          recommendationRules={recommendationRules}
          onUpdateTarget={handleUpdateTarget}
          onUpdateRecommendation={handleUpdateRecommendation}
          users={users}
          currentUserId={currentUser?.id}
          onUpdateUserRole={handleUpdateUserRole}
          onDeleteUser={handleDeleteUser}
          feedbackItems={feedbackItems}
          onDeleteFeedback={handleDeleteFeedback}
        />
      )}
      {activePage === 'admin' && !canAccessAdmin && (
        <main className="page-wrap">
          <section className="card">
            <h3>Access Restricted</h3>
            <p>Only admin users can open the Admin Dashboard.</p>
          </section>
        </main>
      )}
    </div>
  )
}

export default App
