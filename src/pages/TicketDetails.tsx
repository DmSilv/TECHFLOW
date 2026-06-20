import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { StatusBadge } from '../components/StatusBadge'
import toast from 'react-hot-toast'
import { deleteTicket, getTicketById, updateTicket } from '../services/ticketService'
import type { Ticket, TicketStatus } from '../types/ticket'
import { formatSlaRemaining, isSlaBreached } from '../utils/sla'

const STATUS_OPTIONS: TicketStatus[] = [
  'Aberto',
  'Em andamento',
  'Resolvido',
  'Fechado',
]

export function TicketDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [ticket, setTicket] = useState<Ticket | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [updating, setUpdating] = useState(false)

  async function handleDeleteTicket() {
    if (!ticket) return
    try{
      await deleteTicket(ticket.id)
      toast.success('Ticket excluído com sucesso')
      navigate('/tickets')
    } catch {
      toast.error('Erro ao excluir ticket')
    }
  }

  useEffect(() => {
    if (!id) return

    getTicketById(id)
      .then((data) => {
        if (!data) {
          setError('Ticket não encontrado')
          return
        }
        setTicket(data)
      })
      .catch((err) =>
        setError(err instanceof Error ? err.message : 'Erro ao carregar ticket'),
      )
      .finally(() => setLoading(false))
  }, [id])

  async function handleStatusChange(status: TicketStatus) {
    if (!ticket) return

    setUpdating(true)
    try {
      const updated = await updateTicket(ticket.id, { status })
      setTicket(updated)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao atualizar ticket')
    } finally {
      setUpdating(false)
    }
  }

  if (loading) return <p className="page-message">Carregando ticket...</p>
  if (error) return <p className="page-message page-message--error">{error}</p>
  if (!ticket) return null

  const slaBreached = isSlaBreached(ticket.sla_due_at)

  return (
    <div className="page">
      <Link to="/tickets" className="back-link">
        ← Voltar para tickets
      </Link>

      <header className="page-header">
        <h1>{ticket.title}</h1>
        <StatusBadge status={ticket.status} />
      </header>

      <section className="ticket-details">
        <p>{ticket.description}</p>

        <dl className="ticket-details__meta">
          <div>
            <dt>Prioridade</dt>
            <dd className={`priority priority--${ticket.priority}`}>
              {ticket.priority}
            </dd>
          </div>
          <div>
            <dt>Criado em</dt>
            <dd>
              {ticket.created_at
                ? new Date(ticket.created_at).toLocaleString('pt-BR')
                : '—'}
            </dd>
          </div>
          <div>
            <dt>Unidade</dt>
            <dd>{ticket.unit}</dd>
          </div>
          <div>
            <dt>Categoria</dt>
            <dd>{ticket.category}</dd>
          </div>
          <div>
            <dt>SLA</dt>
            <dd className={slaBreached ? 'sla sla--breached' : 'sla'}>
              {formatSlaRemaining(ticket.sla_due_at)}
            </dd>
          </div>
        </dl>

        <label>
          Atualizar status
          <select
            value={ticket.status}
            onChange={(e) => handleStatusChange(e.target.value as TicketStatus)}
            disabled={updating}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      
        <label>
          <button type="button" className="btn btn--danger" style={{ marginTop: '20px' }} onClick={handleDeleteTicket}>
            Excluir ticket
          </button>
        </label>
      </section>
    </div>
  )
}
