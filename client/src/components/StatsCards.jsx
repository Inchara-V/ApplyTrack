import { ArrowUpRight, BriefcaseBusiness, CheckCircle2, MessageSquareText, Trophy } from 'lucide-react'

const cards = [
  {
    key: 'total',
    label: 'Total applications',
    icon: BriefcaseBusiness,
    tone: 'green',
    caption: 'opportunities tracked',
  },
  {
    key: 'inProgress',
    label: 'In progress',
    icon: MessageSquareText,
    tone: 'blue',
    caption: 'active applications',
  },
  {
    key: 'interviews',
    label: 'Interviews',
    icon: CheckCircle2,
    tone: 'purple',
    caption: 'conversations booked',
  },
  {
    key: 'offers',
    label: 'Offers',
    icon: Trophy,
    tone: 'amber',
    caption: 'offers received',
  },
]

export default function StatsCards({ stats }) {
  return (
    <section className="stats-grid" id="statistics" aria-label="Application statistics">
      {cards.map(({ key, label, icon: Icon, tone, caption }) => (
        <article className="stat-card" key={key}>
          <div className="stat-card-top">
            <span className={`stat-icon ${tone}`}>
              <Icon size={19} aria-hidden="true" />
            </span>
            <ArrowUpRight size={17} className="stat-arrow" aria-hidden="true" />
          </div>
          <p className="stat-label">{label}</p>
          <div className="stat-value">{stats[key]}</div>
          <p className="stat-caption">{caption}</p>
        </article>
      ))}
    </section>
  )
}
