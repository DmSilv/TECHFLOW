import type { TicketStatus } from '../types/ticket'

interface StatusBadgeProps {
  status: TicketStatus
}

const STATUS_CLASSES: Record<TicketStatus, string> = {
  Aberto: 'status-badge--open',
  'Em andamento': 'status-badge--in-progress',
  Resolvido: 'status-badge--resolved',
  Fechado: 'status-badge--closed',
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`status-badge ${STATUS_CLASSES[status]}`}>
      {status}
    </span>
  )
}
