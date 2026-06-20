import type { TicketPriority } from '../types/ticket'

const SLA_HOURS: Record<TicketPriority, number> = {
  Baixa: 72,
  Media: 48,
  Alta: 24,
  critica: 4,
}

export function getSlaHours(priority: TicketPriority): number {
  return SLA_HOURS[priority]
}

export function calculateSlaDeadline(
  priority: TicketPriority,
  createdAt: Date = new Date(),
): Date {
  const deadline = new Date(createdAt)
  deadline.setHours(deadline.getHours() + getSlaHours(priority))
  return deadline
}

export function isSlaBreached(deadline: string | Date): boolean {
  const deadlineDate =
    typeof deadline === 'string' ? new Date(deadline) : deadline
  return deadlineDate.getTime() < Date.now()
}

export function getSlaRemainingMs(deadline: string | Date): number {
  const deadlineDate =
    typeof deadline === 'string' ? new Date(deadline) : deadline
  return deadlineDate.getTime() - Date.now()
}

export function formatSlaRemaining(deadline: string | Date): string {
  const remaining = getSlaRemainingMs(deadline)
  if (remaining <= 0) return 'SLA estourado'

  const hours = Math.floor(remaining / (1000 * 60 * 60))
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60))

  if (hours >= 24) {
    const days = Math.floor(hours / 24)
    return `${days}d ${hours % 24}h restantes`
  }

  return `${hours}h ${minutes}m restantes`
}
