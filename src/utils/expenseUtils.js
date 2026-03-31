import { categoryMap, categories } from '../data/categories'

export const DEFAULT_FILTERS = {
  category: 'All',
  startDate: '',
  endDate: '',
  minAmount: '',
  maxAmount: '',
  search: '',
  sortBy: 'recent',
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value || 0)
}

export function applyExpenseFilters(expenses, filters) {
  const searchTerm = filters.search.trim().toLowerCase()

  return [...expenses]
    .filter((expense) => {
      if (filters.category !== 'All' && expense.category !== filters.category) return false
      if (filters.startDate && expense.date < filters.startDate) return false
      if (filters.endDate && expense.date > filters.endDate) return false
      if (filters.minAmount && expense.amount < Number(filters.minAmount)) return false
      if (filters.maxAmount && expense.amount > Number(filters.maxAmount)) return false

      if (searchTerm) {
        const haystack = `${expense.note} ${expense.category} ${expense.date}`.toLowerCase()
        if (!haystack.includes(searchTerm)) return false
      }

      return true
    })
    .sort((first, second) => {
      if (filters.sortBy === 'highest') return second.amount - first.amount
      if (filters.sortBy === 'lowest') return first.amount - second.amount
      return new Date(second.date) - new Date(first.date)
    })
}

export function buildInsights(allExpenses, filteredExpenses) {
  const totalSpent = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const monthlySpent = allExpenses
    .filter((expense) => expense.date.slice(0, 7) === new Date().toISOString().slice(0, 7))
    .reduce((sum, expense) => sum + expense.amount, 0)

  const categoryTotals = categories.map((category) => {
    const total = filteredExpenses
      .filter((expense) => expense.category === category.name)
      .reduce((sum, expense) => sum + expense.amount, 0)

    return {
      ...category,
      total,
      accentColor: resolveCategoryColor(category.name),
    }
  })

  const chartData = categoryTotals
    .filter((item) => item.total > 0)
    .map((item) => ({
      name: item.name,
      value: item.total,
      fill: resolveCategoryColor(item.name),
    }))

  const topCategory =
    [...categoryTotals].sort((first, second) => second.total - first.total)[0]?.name || 'No spend yet'

  return {
    totalSpent,
    monthlySpent,
    transactionCount: filteredExpenses.length,
    topCategory,
    categoryTotals,
    chartData,
  }
}

export function groupExpensesByMonth(expenses) {
  return expenses.reduce((groups, expense) => {
    const key = new Intl.DateTimeFormat('en-IN', {
      month: 'long',
      year: 'numeric',
    }).format(new Date(expense.date))

    if (!groups[key]) {
      groups[key] = []
    }

    groups[key].push(expense)
    return groups
  }, {})
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export function resolveCategoryColor(category) {
  const palette = {
    Food: '#fb923c',
    Travel: '#38bdf8',
    Bills: '#c084fc',
    Others: '#34d399',
  }

  return palette[category] || '#94a3b8'
}

export function getCategoryTheme(name) {
  return categoryMap[name] || categoryMap.Others
}
