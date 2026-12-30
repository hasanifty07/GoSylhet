const C = { pending: 'bg-amber-100 text-amber-800', confirmed: 'bg-green-100 text-green-800', rejected: 'bg-red-100 text-red-800', cancelled: 'bg-gray-200 text-gray-700', completed: 'bg-sky-100 text-sky-800' }
export default function StatusBadge({ s }) {
  return <span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${C[s]}`}>{s}</span>
}
