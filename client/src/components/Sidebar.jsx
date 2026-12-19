import {
  BarChart3,
  BriefcaseBusiness,
  ClipboardList,
  LayoutDashboard,
  Settings,
} from 'lucide-react'

const navigation = [
  { label: 'Overview', href: '#dashboard', icon: LayoutDashboard, active: true },
  { label: 'Applications', href: '#applications', icon: ClipboardList },
  { label: 'Insights', href: '#statistics', icon: BarChart3 },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <a className="brand" href="#dashboard" aria-label="ApplyTrack home">
        <span className="brand-mark">
          <BriefcaseBusiness size={20} aria-hidden="true" />
        </span>
        <span className="brand-name">
          Apply<span>Track</span>
        </span>
      </a>

      <div className="sidebar-workspace">
        <span className="workspace-avatar">A</span>
        <span className="workspace-copy">
          <strong>Personal space</strong>
          <small>Free plan</small>
        </span>
        <span className="workspace-chevron" aria-hidden="true">⌄</span>
      </div>

      <p className="sidebar-label">WORKSPACE</p>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigation.map(({ label, href, icon: Icon, active }) => (
          <a
            className={`sidebar-link${active ? ' active' : ''}`}
            href={href}
            key={label}
            aria-current={active ? 'page' : undefined}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
            {label === 'Applications' && (
              <span className="nav-count">List</span>
            )}
          </a>
        ))}
      </nav>

      <div className="sidebar-spacer" />
      <a className="sidebar-link settings-link" href="#settings">
        <Settings size={18} aria-hidden="true" />
        <span>Settings</span>
      </a>
      <div className="sidebar-tip">
        <div className="tip-icon">✦</div>
        <strong>Small steps add up</strong>
        <p>Keep your tracker up to date and make your next move with confidence.</p>
      </div>
      <div className="sidebar-user">
        <span className="user-avatar">A</span>
        <span className="user-details">
          <strong>Alex Morgan</strong>
          <small>Job seeker</small>
        </span>
        <span className="user-menu" aria-hidden="true">···</span>
      </div>
    </aside>
  )
}
