import { useExpenses } from '../context/ExpenseContext'
import { formatCurrency } from '../utils/expenseUtils'

function SummaryCards() {
  const { insights } = useExpenses()

  const cards = [
    {
      label: 'Filtered Spend',
      value: formatCurrency(insights.totalSpent),
      note: 'Total of currently visible expenses',
    },
    {
      label: 'This Month',
      value: formatCurrency(insights.monthlySpent),
      note: 'Sum of all entries in the current month',
    },
    {
      label: 'Transactions',
      value: insights.transactionCount,
      note: 'Matching records after filters',
    },
    {
      label: 'Top Category',
      value: insights.topCategory,
      note: 'Highest spending category in the filtered view',
    },
  ]

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => (
        <article
          key={card.label}
          className="rounded-[1.5rem] border border-white/10 bg-white/8 p-5 opacity-0 shadow-glow backdrop-blur-xl animate-fadeUp"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{card.label}</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white">{card.value}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">{card.note}</p>
        </article>
      ))}
    </section>
  )
}

export default SummaryCards
