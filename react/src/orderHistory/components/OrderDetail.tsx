import React from 'react'
import { Spinner, Button, Divider } from 'vtex.styleguide'
import { OrderDetail as OrderDetailType } from '../types'
import OrderStatusBadge from './OrderStatusBadge'
import OrderSourceBadge from './OrderSourceBadge'

interface Props {
  order: OrderDetailType | null
  loading: boolean
  error: string | null
  onBack: () => void
}

const fmt = (val: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', maximumFractionDigits: 0,
  }).format(val)

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="fw7 f5 c-on-base mt6 mb3 pb2 bb b--muted-4">{children}</p>
)

const InfoRow: React.FC<{ label: string; value?: string | null; children?: React.ReactNode }> = ({
  label, value, children
}) => (
  <div className="flex flex-column flex-row-ns mb3">
    <span className="w-100 w-30-ns c-muted-1 f6 fw5 mb1 mb0-ns">{label}</span>
    <span className="w-100 w-70-ns c-on-base f6 fw4">{children ?? value ?? '—'}</span>
  </div>
)

const DESPACHO_LABEL: Record<string, { label: string; color: string }> = {
  despachado: { label: '✅ Despachado',  color: 'c-success' },
  backorder:  { label: '⏳ Backorder',   color: 'c-warning' },
  pendiente:  { label: '🕐 Pendiente',   color: 'c-muted-1' },
}

const OrderDetailView: React.FC<Props> = ({ order, loading, error, onBack }) => {
  if (loading) {
    return (
      <div className="flex justify-center pv9">
        <Spinner />
      </div>
    )
  }

  if (error) {
    return (
      <div className="pa5 bg-washed-red br3 c-danger">
        <p className="ma0 fw6">Error cargando el detalle: {error}</p>
        <Button variation="tertiary" size="small" onClick={onBack} className="mt3">
          ← Volver
        </Button>
      </div>
    )
  }

  if (!order) return null

  const isVtex = order.fuentePedido === 'Vtex'
  const isExternal = !isVtex
  const totalValor = order.lineas?.reduce((acc, l) => acc + l.valor - l.descuento, 0) ?? 0

  return (
    <div className="order-detail bg-white ba b--muted-4 br3 pa6">
      {/* Header */}
      <div className="flex items-center justify-between mb5">
        <Button variation="tertiary" size="small" onClick={onBack}>
          ← Volver a pedidos
        </Button>
        <OrderSourceBadge fuente={order.fuentePedido} showWarning={false} />
      </div>

      {/* Aviso pedido externo */}
      {isExternal && (
        <div className="mb5 pa4 br3 ba b--warning" style={{ backgroundColor: '#FFFBEB' }}>
          <div className="flex items-center">
            <span className="f3 mr3">⚠️</span>
            <div>
              <p className="ma0 fw7 f5" style={{ color: '#92400E' }}>
                Este pedido es de consulta y tiene funcionalidades limitadas
              </p>
              <p className="ma0 f6 mt1" style={{ color: '#92400E' }}>
                No permite modificaciones desde el portal. Fuente: {order.fuentePedido}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Título */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="f3 fw7 ma0 c-on-base">{order.numeroPedido}</h2>
          <p className="ma0 mt1 f6 c-muted-2">{order.tercero}</p>
        </div>
        <div className="flex flex-column items-end">
          <OrderStatusBadge estado={order.estadoPedido} retenido={order.retenido} />
          <span className="f4 fw7 c-on-base mt3">{fmt(totalValor)}</span>
          <span className="f7 c-muted-2">Valor total</span>
        </div>
      </div>

      {/* ── Información común ── */}
      <SectionTitle>Información del Pedido</SectionTitle>
      <div className="nl3 nr3 flex flex-wrap">
        <div className="w-100 w-50-l ph3">
          <InfoRow label="Nro. Pedido ERP"    value={order.numeroPedido} />
          <InfoRow label="Orden de Compra"    value={order.ordenCompra} />
          <InfoRow label="Fecha"              value={order.fechaPedido} />
          <InfoRow label="Sucursal"           value={order.sucursal} />
        </div>
        <div className="w-100 w-50-l ph3">
          <InfoRow label="Estado Pedido">
            <OrderStatusBadge estado={order.estadoPedido} retenido={order.retenido} />
          </InfoRow>
          <InfoRow label="Estado Pago"        value={order.estadoPago} />
          <InfoRow label="ID Negocio"         value={order.idNegocio} />
          <InfoRow label="Organización"       value={order.organizacion} />
          <InfoRow label="Centro de Costo"    value={order.centroCosto} />
        </div>
      </div>

      {/* Tracking */}
      {(order.nroTracking || order.transportadora) && (
        <>
          <SectionTitle>Tracking y Transporte</SectionTitle>
          <InfoRow label="Transportadora" value={order.transportadora} />
          <InfoRow label="Nro. Tracking"  value={order.nroTracking} />
          {order.urlTransportadora && (
            <InfoRow label="Seguimiento">
              <a
                href={order.urlTransportadora}
                target="_blank"
                rel="noreferrer"
                className="c-action-primary link underline-hover"
              >
                Ver seguimiento →
              </a>
            </InfoRow>
          )}
        </>
      )}

      {/* ── Ecommerce ── */}
      {isVtex && (
        <>
          <SectionTitle>Información eCommerce</SectionTitle>
          <div className="flex flex-wrap nl3 nr3">
            <div className="w-100 w-50-l ph3">
              <InfoRow label="Nro. Pedido VTEX"  value={order.nroDocumentoVtex ?? '—'} />
              <InfoRow label="Creador del pedido" value={order.creadoPor} />
              <InfoRow label="Estado de Despacho" value={order.estadoDespacho} />
            </div>
            {order.personaRecoge && (
              <div className="w-100 w-50-l ph3">
                <p className="fw6 f6 mb2 c-muted-1">Persona que recoge</p>
                <InfoRow label="Nombre"     value={order.personaRecoge.nombre} />
                <InfoRow label="Documento"  value={order.personaRecoge.documento} />
                <InfoRow label="Teléfono"   value={order.personaRecoge.telefono} />
              </div>
            )}
          </div>
        </>
      )}

      {/* ── Externo ── */}
      {isExternal && (
        <>
          <SectionTitle>Información del Pedido Externo</SectionTitle>
          <InfoRow label="Fuente"        value={order.fuentePedido} />
          <InfoRow label="Comentarios"   value={order.comentarios} />
          <InfoRow label="Descripción"   value={order.descripcion} />
        </>
      )}

      {/* ── Notas ── */}
      {order.notas && (
        <div className="mt4 pa4 br3" style={{ backgroundColor: '#F8FAFC' }}>
          <p className="ma0 f7 fw6 c-muted-1 mb2">NOTAS</p>
          <p className="ma0 f6 c-on-base">{order.notas}</p>
        </div>
      )}

      {/* ── Ítems del pedido ── */}
      <SectionTitle>Ítems del Pedido</SectionTitle>
      <div className="overflow-x-auto">
        <table className="w-100 collapse f6" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr className="bb b--muted-4" style={{ backgroundColor: '#F8FAFC' }}>
              {['Código', 'Producto', 'Cant.', 'Vlr. Unitario', 'Descuento', 'Total',
                isVtex ? 'Despacho' : '', 'Sep.']
                .filter(Boolean)
                .map(h => (
                  <th key={h} className="tl pv3 ph3 fw6 c-muted-1 f7">{h}</th>
                ))
              }
            </tr>
          </thead>
          <tbody>
            {order.lineas?.map((linea, i) => {
              const despachoInfo = linea.estadoDespacho
                ? DESPACHO_LABEL[linea.estadoDespacho]
                : null

              return (
                <tr
                  key={i}
                  className="bb b--muted-5 hover-bg-muted-5"
                  style={{
                    backgroundColor: linea.separador === 'Si' ? '#F0FDF4' : undefined,
                  }}
                >
                  <td className="pv3 ph3 c-muted-2 f7 code">
                    {linea.codigoSku ?? `SKU-${i + 1}`}
                  </td>
                  <td className="pv3 ph3 c-on-base fw4">{linea.nombre}</td>
                  <td className="pv3 ph3 c-on-base tc">{linea.cantidad}</td>
                  <td className="pv3 ph3 c-on-base tr">{fmt(linea.valor_unitario)}</td>
                  <td className="pv3 ph3 c-danger tr">
                    {linea.descuento > 0 ? `-${fmt(linea.descuento)}` : '—'}
                  </td>
                  <td className="pv3 ph3 c-on-base fw6 tr">
                    {fmt(linea.valor - linea.descuento)}
                  </td>
                  {isVtex && (
                    <td className="pv3 ph3">
                      {despachoInfo ? (
                        <div>
                          <span className={`f7 fw6 ${despachoInfo.color}`}>
                            {despachoInfo.label}
                          </span>
                          {linea.fechaEstimadaDespacho && (
                            <p className="ma0 f7 c-muted-2">{linea.fechaEstimadaDespacho}</p>
                          )}
                        </div>
                      ) : (
                        <span className="c-muted-3 f7">—</span>
                      )}
                    </td>
                  )}
                  <td className="pv3 ph3 tc">
                    {linea.separador === 'Si' && (
                      <span className="f7 c-success fw6">✓</span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr className="bt b--muted-3">
              <td colSpan={isVtex ? 5 : 4} className="pv3 ph3 fw7 tr c-on-base">
                Total
              </td>
              <td className="pv3 ph3 fw7 tr f5 c-on-base">{fmt(totalValor)}</td>
              <td colSpan={isVtex ? 2 : 1} />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}

export default OrderDetailView