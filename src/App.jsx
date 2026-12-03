
import { useEffect, useMemo, useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import SummaryCard from './components/SummaryCard'
import ExpenseChart from './components/ExpenseChart'
import ExpenseList from './components/ExpenseList'

const API_URL = 'http://localhost:5000/api/expenses'

export default function App() {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadExpenses() {
    try {
      setError('')
      const response = await fetch(API_URL)

      if (!response.ok) throw new Error('Unable to load expenses')

      const data = await response.json()

      setExpenses(data.map(item => ({
        ...item,
        id: String(item.id),
        price: Number(item.price),
        date: String(item.date).slice(0, 10)
      })))
    } catch (err) {
      setError(err.message || 'Backend connection failed')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadExpenses()
  }, [])

  async function addExpense(expense) {
    try {
      setError('')

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(expense)
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Failed to add expense')
      }

      await loadExpenses()
    } catch (err) {
      setError(err.message || 'Failed to add expense')
    }
  }

  async function deleteExpense(id) {
    try {
      setError('')

      const response = await fetch(
        `${API_URL}/${encodeURIComponent(id)}`,
        { method: 'DELETE' }
      )

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Failed to delete expense')
      }

      await loadExpenses()
    } catch (err) {
      setError(err.message || 'Failed to delete expense')
    }
  }

  const now = new Date()

  const total = useMemo(
    () => expenses.reduce((sum, item) => sum + Number(item.price || 0), 0),
    [expenses]
  )

  const monthTotal = useMemo(
    () => expenses.filter(item => {
      const d = new Date(`${item.date}T00:00:00`)
      return d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear()
    }).reduce((sum, item) => sum + Number(item.price || 0), 0),
    [expenses]
  )

  const yearTotal = useMemo(
    () => expenses.filter(item =>
      new Date(`${item.date}T00:00:00`).getFullYear() === now.getFullYear()
    ).reduce((sum, item) => sum + Number(item.price || 0), 0),
    [expenses]
  )

  return (
    <main className="app-shell">
      <header className="app-header">
        <a className="brand" href="#">
          <span className="brand-mark">₹</span>
          <span>
            Expense<span className="brand-light">Flow</span>
            <small>PERSONAL FINANCE TRACKER</small>
          </span>
        </a>

        <div className="header-right">
          <span className="live-dot"></span>
          <span>Expense dashboard</span>
          <div className="avatar">EF</div>
        </div>
      </header>

      <section className="welcome">
        <div>
          <span className="eyebrow">YOUR MONEY, IN CONTROL</span>
          <h1>Good to see you<span>.</span></h1>
          <p>Track your spending. Build better habits. Stay in control.</p>
        </div>

        <div className="date-chip">
          ◷ &nbsp;
          {now.toLocaleDateString('en-IN', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}
        </div>
      </section>

      {error && <div className="notice">{error}</div>}

      <section className="summary-grid">
        <SummaryCard label="Total expenses" amount={total} icon="↗" />
        <SummaryCard label="This month" amount={monthTotal} icon="▦" accent />
        <SummaryCard label="This year" amount={yearTotal} icon="◷" />
      </section>

      <section className="main-grid">
        <ExpenseForm onAdd={addExpense} />
        <ExpenseChart expenses={expenses} />
      </section>

      {loading ? (
        <div className="loading">Loading your expenses...</div>
      ) : (
        <ExpenseList expenses={expenses} onDelete={deleteExpense} />
      )}

      <footer>
        ExpenseFlow <span>•</span> Built to make every rupee count.
      </footer>
    </main>
  )
}
