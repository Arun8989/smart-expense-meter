import { categories } from '../data/categories'
import { useExpenses } from '../context/ExpenseContext'

function FiltersBar() {
  const { filters, setFilters, clearFilters } = useExpenses()

  function updateFilter(event) {
    const { name, value } = event.target
    setFilters((current) => ({ ...current, [name]: value }))
  }

  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-white/8 p-5 backdrop-blur-xl">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">Filters and sorting</h2>
          <p className="text-sm text-slate-400">Slice your expenses by date, amount, category, or note.</p>
        </div>
        <button
          type="button"
          onClick={clearFilters}
          className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-300/50 hover:text-cyan-100"
        >
          Reset filters
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Search</span>
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={updateFilter}
            placeholder="Search notes or date"
            className="field"
          />
        </label>

        <label className="space-y-2 text-sm text-slate-300">
          <span>Category</span>
          <select name="category" value={filters.category} onChange={updateFilter} className="field">
            <option value="All">All</option>
            {categories.map((category) => (
              <option key={category.name} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm text-slate-300">
          <span>Sort by</span>
          <select name="sortBy" value={filters.sortBy} onChange={updateFilter} className="field">
            <option value="recent">Most recent</option>
            <option value="highest">Highest amount</option>
            <option value="lowest">Lowest amount</option>
          </select>
        </label>

        <label className="space-y-2 text-sm text-slate-300">
          <span>From date</span>
          <input type="date" name="startDate" value={filters.startDate} onChange={updateFilter} className="field" />
        </label>

        <label className="space-y-2 text-sm text-slate-300">
          <span>To date</span>
          <input type="date" name="endDate" value={filters.endDate} onChange={updateFilter} className="field" />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Min amount</span>
            <input
              type="number"
              min="0"
              name="minAmount"
              value={filters.minAmount}
              onChange={updateFilter}
              className="field"
              placeholder="0"
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            <span>Max amount</span>
            <input
              type="number"
              min="0"
              name="maxAmount"
              value={filters.maxAmount}
              onChange={updateFilter}
              className="field"
              placeholder="5000"
            />
          </label>
        </div>
      </div>
    </section>
  )
}

export default FiltersBar
