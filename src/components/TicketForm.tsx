import { useState } from 'react'
import type { CreateTicketInput, TicketPriority } from '../types/ticket'

interface TicketFormProps {
  onSubmit: (input: CreateTicketInput) => Promise<void>
  onCancel?: () => void
}

const PRIORITY_OPTIONS: { value: TicketPriority; label: string }[] = [
  { value: 'Baixa', label: 'Baixa' },
  { value: 'Media', label: 'Média' },
  { value: 'Alta', label: 'Alta' },
  { value: 'critica', label: 'Crítica' },
]

export function TicketForm({ onSubmit, onCancel }: TicketFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [unit, setUnit] = useState('')
  const [category, setCategory] = useState('')
  const [priority, setPriority] = useState<TicketPriority>('Media')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await onSubmit({ title, description, unit, category, priority })
      setTitle('')
      setDescription('')
      setUnit('')
      setCategory('')
      setPriority('Media')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar ticket')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="ticket-form" onSubmit={handleSubmit}>
      <h2>Novo ticket</h2>

      {error && <p className="form-error">{error}</p>}

      <label>
        Título
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Descreva o problema brevemente"
        />
      </label>

      <label>
        Descrição
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          placeholder="Detalhes do problema"
        />
      </label>

      <label>
        Unidade
        <input
          type="text"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          required
          placeholder="Ex.: Matriz, Filial SP"
        />
      </label>

      <label>
        Categoria
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          placeholder="Ex.: Rede, Hardware, Software"
        />
      </label>

      <label>
        Prioridade
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as TicketPriority)}
        >
          {PRIORITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <div className="ticket-form__actions">
        {onCancel && (
          <button type="button" className="btn btn--secondary" onClick={onCancel}>
            Cancelar
          </button>
        )}
        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? 'Criando...' : 'Criar ticket'}
        </button>
      </div>
    </form>
  )
}
