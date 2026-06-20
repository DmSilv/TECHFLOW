import { Link } from 'react-router-dom'
import type { Ticket } from '../types/ticket'
import { formatSlaRemaining, isSlaBreached } from '../utils/sla'
import { StatusBadge } from './StatusBadge'

interface TicketCardProps {
  ticket: Ticket
}

const PRIORITY_LABELS: Record<Ticket['priority'], string> = {
  Baixa: 'Baixa',
  Media: 'Média',
  Alta: 'Alta',
  critica: 'Crítica',
}

export function TicketCard({ ticket }: TicketCardProps) {
  const slaBreached = isSlaBreached(ticket.sla_due_at)

  return (
    <Link to={`/tickets/${ticket.id}`} className="ticket-card">
      <div className="ticket-card__header">
        <h3>{ticket.title}</h3>
        <StatusBadge status={ticket.status} />
      </div>
      <p className="ticket-card__description">{ticket.description}</p>
      <div className="ticket-card__footer">
        <span className={`priority priority--${ticket.priority}`}>
          {PRIORITY_LABELS[ticket.priority]}
        </span>
        <span className={slaBreached ? 'sla sla--breached' : 'sla'}>
          {formatSlaRemaining(ticket.sla_due_at)}
        </span>
        
      </div>
    </Link>
  )
}
