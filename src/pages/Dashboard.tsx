import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { DashboardCard } from '../components/DashboardCard'
import { getTickets } from '../services/ticketService'
import type { Ticket } from '../types/ticket'
import { isSlaBreached } from '../utils/sla'

export function Dashboard() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getTickets()
      .then(setTickets)
      .catch((err) =>
        setError(err instanceof Error ? err.message : 'Erro ao carregar dados'),
      )
      .finally(() => setLoading(false))
  }, [])

  const openCount = tickets.filter((t) => t.status === 'Aberto').length
  const inProgressCount = tickets.filter((t) => t.status === 'Em andamento').length
  const slaBreachedCount = tickets.filter(
    (t) => isSlaBreached(t.sla_due_at) && t.status !== 'Fechado',
  ).length

  if (loading) return <p className="page-message">Carregando dashboard...</p>
  if (error) return <p className="page-message page-message--error">{error}</p>

  return (
    <div className="page">
      <header className="page-header">
        <h1>Dashboard</h1>
        <Link to="/tickets" className="btn btn--primary">
          Ver tickets
        </Link>
      </header>

      <div className="dashboard-grid">
        <DashboardCard title="Total de tickets" value={tickets.length} />
        <DashboardCard title="Abertos" value={openCount} variant="warning" />
        <DashboardCard
          title="Em andamento"
          value={inProgressCount}
          variant="default"
        />
        <DashboardCard
          title="SLA estourado"
          value={slaBreachedCount}
          variant="danger"
          subtitle="Tickets ativos fora do prazo"
        />
      </div>
    </div>
  )
}
