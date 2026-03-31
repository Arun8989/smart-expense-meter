import { Suspense, lazy } from 'react'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'
import FiltersBar from './FiltersBar'
import SummaryCards from './SummaryCards'

const ExpenseChart = lazy(() => import('./ExpenseChart'))

function LayoutShell() {
  return (
    <main className="min-h-screen overflow-hidden bg-brand-900 text-slate-50">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-8rem] top-[-6rem] h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute right-[-5rem] top-20 h-64 w-64 animate-float rounded-full bg-fuchsia-400/15 blur-3xl" />
        <div className="absolute bottom-[-7rem] left-1/3 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <header className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-glow backdrop-blur-xl lg:grid-cols-[1.5fr_1fr] lg:p-8">
          <div className="space-y-5">
            <span className="inline-flex w-fit rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-100">
              Smart Expense Tracker
            </span>
            <div className="space-y-3">
              <h1 className="max-w-2xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
                Track every rupee with a dashboard that feels sharp, fast, and actually helpful.
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Add daily expenses, filter by category or date, and see where your money moves through
                live category charts and spending summaries.
              </p>
            </div>
          </div>

          <ExpenseForm />
        </header>

        <SummaryCards />

        <section className="grid gap-6 xl:grid-cols-[1.1fr_1.4fr]">
          <Suspense
            fallback={
              <section className="flex min-h-[420px] items-center justify-center rounded-[1.75rem] border border-white/10 bg-white/8 p-5 shadow-glow backdrop-blur-xl">
                <p className="text-sm text-slate-400">Loading chart insights...</p>
              </section>
            }
          >
            <ExpenseChart />
          </Suspense>
          <div className="space-y-6">
            <FiltersBar />
            <ExpenseList />
          </div>
        </section>
      </div>
    </main>
  )
}

export default LayoutShell
