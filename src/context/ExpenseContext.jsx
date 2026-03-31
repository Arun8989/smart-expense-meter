import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_FILTERS, applyExpenseFilters, buildInsights } from '../utils/expenseUtils'

const ExpenseContext = createContext(null)
const STORAGE_KEY = 'smart-expense-tracker'

const seedExpenses = [
  {
    id: 'seed-1',
    amount: 420,
    category: 'Food',
    date: '2026-03-31',
    note: 'Team lunch and coffee',
    createdAt: '2026-03-31T12:00:00.000Z',
  },
  {
    id: 'seed-2',
    amount: 1800,
    category: 'Bills',
    date: '2026-03-29',
    note: 'Internet + mobile recharge',
    createdAt: '2026-03-29T08:30:00.000Z',
  },
  {
    id: 'seed-3',
    amount: 650,
    category: 'Travel',
    date: '2026-03-27',
    note: 'Cab rides across the city',
    createdAt: '2026-03-27T06:20:00.000Z',
  },
]

function readStorage() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (Array.isArray(parsed?.expenses)) {
      return parsed.expenses
    }
  } catch (error) {
    console.warn('Unable to parse stored expenses.', error)
  }

  return seedExpenses
}

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState(readStorage)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ expenses }))
  }, [expenses])

  const filteredExpenses = useMemo(
    () => applyExpenseFilters(expenses, filters),
    [expenses, filters],
  )

  const insights = useMemo(
    () => buildInsights(expenses, filteredExpenses),
    [expenses, filteredExpenses],
  )

  function addExpense(expense) {
    setExpenses((current) => [
      {
        ...expense,
        id: crypto.randomUUID(),
        amount: Number(expense.amount),
        createdAt: new Date().toISOString(),
      },
      ...current,
    ])
  }

  function deleteExpense(id) {
    setExpenses((current) => current.filter((expense) => expense.id !== id))
  }

  function clearFilters() {
    setFilters({ ...DEFAULT_FILTERS })
  }

  const value = {
    expenses,
    filteredExpenses,
    filters,
    setFilters,
    addExpense,
    deleteExpense,
    clearFilters,
    insights,
  }

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
}

export function useExpenses() {
  const context = useContext(ExpenseContext)

  if (!context) {
    throw new Error('useExpenses must be used inside ExpenseProvider')
  }

  return context
}
