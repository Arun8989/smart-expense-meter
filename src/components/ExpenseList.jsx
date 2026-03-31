import { useExpenses } from '../context/ExpenseContext'
import { formatCurrency, formatDate, getCategoryTheme, groupExpensesByMonth } from '../utils/expenseUtils'

function ExpenseList() {
  const { filteredExpenses, deleteExpense } = useExpenses()
  const groupedExpenses = groupExpensesByMonth(filteredExpenses)

  if (!filteredExpenses.length) {
    return (
      <section className="rounded-[1.75rem] border border-white/10 bg-white/8 p-8 text-center shadow-glow backdrop-blur-xl">
        <h2 className="font-display text-2xl font-semibold text-white">No matching expenses</h2>
        <p className="mt-3 text-sm leading-7 text-slate-400">
          Try clearing a filter or add a new entry to see your activity timeline here.
        </p>
      </section>
    )
  }

  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-white/8 p-5 shadow-glow backdrop-blur-xl">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">Recent expenses</h2>
          <p className="text-sm text-slate-400">Grouped by month for a clean running history.</p>
        </div>
        <div className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">
          {filteredExpenses.length} entries
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedExpenses).map(([group, entries]) => (
          <div key={group}>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px flex-1 bg-white/10" />
              <span className="text-xs uppercase tracking-[0.28em] text-slate-400">{group}</span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <div className="space-y-3">
              {entries.map((expense) => {
                const theme = getCategoryTheme(expense.category)

                return (
                  <article
                    key={expense.id}
                    className="grid gap-4 rounded-[1.5rem] border border-white/8 bg-slate-950/35 p-4 md:grid-cols-[auto_1fr_auto]"
                  >
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.accent} text-lg font-bold text-slate-950`}
                    >
                      {expense.category.slice(0, 1)}
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.soft}`}>
                          {expense.category}
                        </span>
                        <span className="text-sm text-slate-400">{formatDate(expense.date)}</span>
                      </div>
                      <p className="text-base font-medium text-white">{expense.note}</p>
                    </div>

                    <div className="flex flex-col items-start gap-3 md:items-end">
                      <strong className="font-display text-2xl font-semibold text-white">
                        {formatCurrency(expense.amount)}
                      </strong>
                      <button
                        type="button"
                        onClick={() => deleteExpense(expense.id)}
                        className="rounded-full border border-rose-300/25 px-4 py-2 text-sm font-medium text-rose-200 transition hover:border-rose-300/50 hover:bg-rose-300/10"
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ExpenseList
