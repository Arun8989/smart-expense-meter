import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { useExpenses } from '../context/ExpenseContext'
import { formatCurrency } from '../utils/expenseUtils'

function ExpenseChart() {
  const { insights } = useExpenses()

  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-white/8 p-5 shadow-glow backdrop-blur-xl">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">Category distribution</h2>
          <p className="text-sm text-slate-400">Dynamic chart of the currently filtered expenses.</p>
        </div>
        <p className="text-sm text-slate-300">
          Visible categories: <span className="font-semibold text-white">{insights.chartData.length}</span>
        </p>
      </div>

      {insights.chartData.length ? (
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="h-[320px] rounded-[1.5rem] bg-slate-950/30 p-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={insights.chartData}
                  innerRadius={72}
                  outerRadius={112}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {insights.chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{
                    backgroundColor: '#020617',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {insights.categoryTotals.map((category) => (
              <div
                key={category.name}
                className="rounded-[1.25rem] border border-white/8 bg-slate-950/35 p-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: category.total ? category.accentColor : '#334155' }}
                    />
                    <span className="text-sm font-medium text-slate-200">{category.name}</span>
                  </div>
                  <span className="font-display text-xl font-semibold text-white">
                    {formatCurrency(category.total)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex h-[320px] items-center justify-center rounded-[1.5rem] border border-dashed border-white/10 bg-slate-950/35 p-6 text-center text-sm leading-7 text-slate-400">
          Add an expense or widen the filters to render the chart.
        </div>
      )}
    </section>
  )
}

export default ExpenseChart
