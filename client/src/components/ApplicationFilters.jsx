import { Search, SlidersHorizontal } from 'lucide-react'

const statuses = ['All statuses', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected']

export default function ApplicationFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}) {
  return (
    <div className="filters-bar">
      <label className="search-field">
        <Search size={18} aria-hidden="true" />
        <span className="visually-hidden">Search by company or role</span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search company or role..."
        />
        <kbd>⌘ K</kbd>
      </label>
      <label className="status-filter">
        <SlidersHorizontal size={17} aria-hidden="true" />
        <span className="visually-hidden">Filter by application status</span>
        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          {statuses.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
