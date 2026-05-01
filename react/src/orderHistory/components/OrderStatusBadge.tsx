import React from 'react'

interface Props {
  estado: string
  retenido?: boolean
}

const STATUS_STYLES: Record<string, { bg: string; text: string }> = {
  'Activo':      { bg: '#DBEAFE', text: '#1D4ED8' },
  'Facturado':   { bg: '#D1FAE5', text: '#065F46' },
  'Cancelado':   { bg: '#FEE2E2', text: '#991B1B' },
  'En proceso':  { bg: '#FEF3C7', text: '#92400E' },
  'Despachado':  { bg: '#EDE9FE', text: '#5B21B6' },
  'Retenido':    { bg: '#FEE2E2', text: '#991B1B' },
}

const OrderStatusBadge: React.FC<Props> = ({ estado, retenido }) => {
  const displayEstado = retenido ? 'Retenido' : estado
  const style = STATUS_STYLES[displayEstado] ?? { bg: '#F3F4F6', text: '#374151' }

  return (
    <span
      className="dib br-pill ph3 pv1 f7 fw7"
      style={{ backgroundColor: style.bg, color: style.text }}
    >
      {retenido && '🔒 '}{displayEstado}
    </span>
  )
}

export default OrderStatusBadge