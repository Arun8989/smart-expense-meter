import { useState } from 'react'
import { categories } from '../data/categories'
import { useExpenses } from '../context/ExpenseContext'

const initialForm = {
  amount: '',
  category: categories[0].name,
  date: new Date().toISOString().slice(0, 10),
  note: '',
}

function ExpenseForm() {
  const { addExpense } = useExpenses()
  const [form, setForm] = useState(initialForm)

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.amount || !form.note.trim() || Number(form.amount) <= 0) return

    addExpense({
      ...form,
      note: form.note.trim(),
    })

    setForm({
      ...initialForm,
      date: new Date().toISOString().slice(0, 10),
    })
  }

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] border border-white/10 bg-slate-950/45 p-5 backdrop-blur-xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">Add expense</h2>
          <p className="text-sm text-slate-400">Store entries instantly with local persistence.</p>
        </div>
      </div>

      <div className="grid gap-3">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Amount</span>
          <input
            required
            min="1"
            step="1"
            type="number"
            name="amount"
            value={form.amount}
            onChange={updateField}
            placeholder="850"
            className="field"
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Category</span>
            <select name="category" value={form.category} onChange={updateField} className="field">
              {categories.map((category) => (
                <option key={category.name} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            <span>Date</span>
            <input type="date" name="date" value={form.date} onChange={updateField} className="field" />
          </label>
        </div>

        <label className="space-y-2 text-sm text-slate-300">
          <span>Note</span>
          <textarea
            required
            rows="3"
            name="note"
            value={form.note}
            onChange={updateField}
            placeholder="Lunch meeting, rent, bus pass..."
            className="field resize-none"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]"
      >
        Save expense
      </button>
    </form>
  )
}

export default ExpenseForm
