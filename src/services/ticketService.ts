import type {
  CreateTicketInput,
  Ticket,
  UpdateTicketInput,
} from '../types/ticket'
import { calculateSlaDeadline } from '../utils/sla'
import { supabase } from './supabaseClient'

const TABLE = 'tickets'

export async function getTickets(): Promise<Ticket[]> {
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data ?? []
}

export async function getTicketById(id: string): Promise<Ticket | null> {
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw error
  }

  return data
}

export async function createTicket(input: CreateTicketInput): Promise<Ticket> {
  const slaDueAt = calculateSlaDeadline(input.priority)

  const { data, error } = await supabase
    .from(TABLE)
    .insert({
      title: input.title,
      description: input.description ?? null,
      unit: input.unit,
      category: input.category,
      priority: input.priority,
      sla_due_at: slaDueAt.toISOString(),
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateTicket(
  id: string,
  input: UpdateTicketInput,
): Promise<Ticket> {
  const { data, error } = await supabase
    .from(TABLE)
    .update(input)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteTicket(id: string): Promise<void> {
  const { error } = await supabase.from(TABLE).delete().eq('id', id)
  if (error) throw error
}
