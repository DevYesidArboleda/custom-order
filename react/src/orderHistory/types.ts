// ─── Roles de usuario ─────────────────────────────────────────────────────────
export type UserRole = 'buyer' | 'cost-center-manager' | 'sales-manager' | 'admin'

export interface UserContext {
  id: string
  email: string
  role: UserRole
  organizationId?: string
  costCenterIds?: string[]
}

// ─── Orden (lista) ─────────────────────────────────────────────────────────────
export interface Order {
  id: number
  nit: string
  numeroPedido: string
  ordenCompra: string
  idNegocio: string
  fechaPedido: string
  estadoPedido: string
  sucursal: string
  tercero: string
  fuentePedido: string
  nroDocumentoVtex: string | null
  notas: string | null
  estadoPago: string
  // Campos extendidos B2B
  organizacion?: string
  centroCosto?: string
  creadoPor?: string
  retenido?: boolean
}

// ─── Línea de pedido ───────────────────────────────────────────────────────────
export interface OrderLine {
  numero_pedido_ref: string
  nombre: string
  cantidad: number
  valor_unitario: number
  valor: number
  descuento: number
  estado_sku: string
  id_negocio: string
  notas: string
  fuente_pedido: string
  separador: string
  // Campos ecommerce
  estadoDespacho?: 'despachado' | 'backorder' | 'pendiente'
  fechaEstimadaDespacho?: string
  codigoSku?: string
}

// ─── Detalle de pedido ─────────────────────────────────────────────────────────
export interface OrderDetail extends Order {
  lineas: OrderLine[]
  // Tracking
  transportadora?: string
  urlTransportadora?: string
  nroTracking?: string
  // Ecommerce específico
  estadoDespacho?: string
  personaRecoge?: {
    nombre: string
    documento: string
    telefono: string
  }
  // Externo específico
  comentarios?: string
  descripcion?: string
}

// ─── Paginación ────────────────────────────────────────────────────────────────
export interface PaginationMeta {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface OrdersListResponse {
  data: Order[]
  meta: PaginationMeta
}

export interface OrderDetailResponse {
  data: OrderDetail
  meta: Record<string, unknown>
}

// ─── Filtros ───────────────────────────────────────────────────────────────────
export interface OrderFilters {
  fechaDesde?: string
  fechaHasta?: string
  ordenCompra?: string
  numeroPedido?: string
  organizacion?: string
  centroCosto?: string
  estado?: string
  idNegocio?: string
  retenido?: boolean
}