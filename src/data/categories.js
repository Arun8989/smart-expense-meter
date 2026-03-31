export const categories = [
  {
    name: 'Food',
    accent: 'from-amber-300 via-orange-300 to-rose-300',
    soft: 'bg-amber-100/80 text-amber-900',
  },
  {
    name: 'Travel',
    accent: 'from-sky-300 via-cyan-300 to-teal-300',
    soft: 'bg-sky-100/80 text-sky-900',
  },
  {
    name: 'Bills',
    accent: 'from-violet-300 via-fuchsia-300 to-pink-300',
    soft: 'bg-violet-100/80 text-violet-900',
  },
  {
    name: 'Others',
    accent: 'from-emerald-300 via-lime-300 to-yellow-200',
    soft: 'bg-emerald-100/80 text-emerald-900',
  },
]

export const categoryMap = Object.fromEntries(categories.map((category) => [category.name, category]))
