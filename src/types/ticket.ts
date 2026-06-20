export type TicketStatus = 'Aberto' | 'Em andamento' | 'Resolvido' | 'Fechado'

export type TicketPriority = 'Baixa' | 'Media' | 'Alta' | 'critica'

export interface Ticket {
  id: string
  title: string
  description: string | null
  unit: string
  category: string
  priority: TicketPriority
  status: TicketStatus
  sla_due_at: string
  technical_note: string | null
  created_at: string | null
}

export interface CreateTicketInput {
  title: string
  description?: string | null
  unit: string
  category: string
  priority: TicketPriority
}

export interface UpdateTicketInput {
  title?: string
  description?: string | null
  unit?: string
  category?: string
  status?: TicketStatus
  priority?: TicketPriority
  technical_note?: string | null
}
