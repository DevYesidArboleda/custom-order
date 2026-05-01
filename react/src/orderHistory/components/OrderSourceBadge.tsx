import React from 'react'
import { Tag } from 'vtex.styleguide'

interface Props {
  fuente: string
  showWarning?: boolean
}

const SOURCE_CONFIG: Record<string, { label: string; color: string }> = {
  Vtex:    { label: 'eCommerce',  color: '#0C6ED4' },
  EDI:     { label: 'EDI',        color: '#7B2FBE' },
  Manual:  { label: 'Manual',     color: '#F59E0B' },
  CRM:     { label: 'CRM',        color: '#059669' },
  ERP:     { label: 'ERP',        color: '#64748B' },
}

const OrderSourceBadge: React.FC<Props> = ({ fuente, showWarning = false }) => {
  const config = SOURCE_CONFIG[fuente] ?? { label: fuente, color: '#64748B' }
  const isExternal = fuente !== 'Vtex'

  return (
    <div className="flex flex-column">
      <span
        className="dib br-pill ph3 pv1 f7 fw7 white tc"
        style={{ backgroundColor: config.color, letterSpacing: '0.04em' }}
      >
        {config.label}
      </span>

      {isExternal && showWarning && (
        <div className="mt3 pa3 br3 ba b--warning" style={{ backgroundColor: '#FFFBEB' }}>
          <div className="flex items-start">
            <span className="mr2 f4">⚠️</span>
            <p className="ma0 f6 c-warning fw6">
              Este pedido es de consulta y tiene funcionalidades limitadas.
              No permite modificaciones desde el portal.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default OrderSourceBadge