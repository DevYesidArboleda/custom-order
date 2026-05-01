import { Order, OrderFilters } from '../types'

export function applyFilters(orders: Order[], filters: OrderFilters): Order[] {
  return orders.filter(order => {
    // Fecha desde
    if (filters.fechaDesde && order.fechaPedido < filters.fechaDesde) return false
    // Fecha hasta
    if (filters.fechaHasta && order.fechaPedido > filters.fechaHasta) return false
    // Orden de compra (contiene)
    if (filters.ordenCompra &&
      !order.ordenCompra.toLowerCase().includes(filters.ordenCompra.toLowerCase())) return false
    // Número de pedido ERP (contiene)
    if (filters.numeroPedido &&
      !order.numeroPedido.toLowerCase().includes(filters.numeroPedido.toLowerCase())) return false
    // Organización
    if (filters.organizacion &&
      order.organizacion?.toLowerCase() !== filters.organizacion.toLowerCase()) return false
    // Centro de costo
    if (filters.centroCosto &&
      order.centroCosto?.toLowerCase() !== filters.centroCosto.toLowerCase()) return false
    // Estado
    if (filters.estado && filters.estado !== 'todos' &&
      order.estadoPedido.toLowerCase() !== filters.estado.toLowerCase()) return false
    // ID Negocio
    if (filters.idNegocio &&
      !order.idNegocio.toLowerCase().includes(filters.idNegocio.toLowerCase())) return false
    // Retenido
    if (filters.retenido !== undefined && filters.retenido !== null) {
      if (filters.retenido && !order.retenido) return false
      if (!filters.retenido && order.retenido) return false
    }

    return true
  })
}

export const ESTADOS_PEDIDO = [
  { value: 'todos', label: 'Todos los estados' },
  { value: 'Activo', label: 'Activo' },
  { value: 'Facturado', label: 'Facturado' },
  { value: 'Cancelado', label: 'Cancelado' },
  { value: 'En proceso', label: 'En proceso' },
  { value: 'Despachado', label: 'Despachado' },
  { value: 'Retenido', label: 'Retenido' },
]