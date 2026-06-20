interface DashboardCardProps {
  title: string
  value: number | string
  subtitle?: string
  variant?: 'default' | 'warning' | 'success' | 'danger'
}

export function DashboardCard({
  title,
  value,
  subtitle,
  variant = 'default',
}: DashboardCardProps) {
  return (
    <article className={`dashboard-card dashboard-card--${variant}`}>
      <p className="dashboard-card__title">{title}</p>
      <p className="dashboard-card__value">{value}</p>
      {subtitle && <p className="dashboard-card__subtitle">{subtitle}</p>}
    </article>
  )
}
