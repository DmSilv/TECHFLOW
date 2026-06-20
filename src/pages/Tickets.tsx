import { useEffect, useState } from 'react'
import { TicketCard } from '../components/TicketCard'
import { TicketForm } from '../components/TicketForm'
import { createTicket, getTickets } from '../services/ticketService'
import type { CreateTicketInput, Ticket } from '../types/ticket'

export function Tickets() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  async function loadTickets() {
    setLoading(true)
    setError(null)
    try {
      const data = await getTickets()
      setTickets(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar tickets')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTickets()
  }, [])

  async function handleCreate(input: CreateTicketInput) {
    await createTicket(input)
    setShowForm(false)
    await loadTickets()
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>Tickets</h1>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => setShowForm((prev) => !prev)}
        >
          {showForm ? 'Fechar formulário' : 'Novo ticket'}
        </button>
      </header>

      {showForm && (
        <TicketForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      {loading && <p className="page-message">Carregando tickets...</p>}
      {error && <p className="page-message page-message--error">{error}</p>}

      {!loading && !error && tickets.length === 0 && (
        <p className="page-message">Nenhum ticket encontrado.</p>
      )}

      <div className="ticket-list">
        {tickets.map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </div>
  )
}
