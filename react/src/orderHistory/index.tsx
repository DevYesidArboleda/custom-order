import React, { useState, useMemo, useCallback } from 'react'
import { useOrders, useOrderDetail } from './hooks/useOrders'
import { applyFilters } from './utils/filters'
import { filterOrdersByRole } from './utils/permissions'
import { Order, OrderFilters, UserContext } from './types'
import OrdersFilter from './components/OrdersFilter'
import OrdersTable from './components/OrdersTable'
import OrderDetailView from './components/OrderDetail'

// ─── Props del componente (configurables desde el Site Editor) ─────────────────
interface Props {
  nit: string
  // Contexto de usuario — en producción vendría de vtex.store-user o B2B suite
  userRole?: 'buyer' | 'cost-center-manager' | 'sales-manager' | 'admin'
  userEmail?: string
  userId?: string
  organizationId?: string
  costCenterIds?: string
  pageTitle?: string
  defaultLimit?: number
  getSchema?: any
}

const EMPTY_FILTERS: OrderFilters = {}

const OrdersHistory = ({
  nit,
  userRole = 'admin',
  userEmail = '',
  userId = '',
  organizationId = '',
  costCenterIds = '',
  pageTitle = 'Mis Pedidos',
  defaultLimit = 20,
  getSchema
}:any) => {
  // ─── Estado de navegación ──────────────────────────────────────────────────
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)
  const [filters, setFilters] = useState<OrderFilters>(EMPTY_FILTERS)
  const [page, setPage] = useState(1)

  // ─── Contexto de usuario ───────────────────────────────────────────────────
  const user: UserContext = useMemo(() => ({
    id: userId,
    email: userEmail,
    role: userRole,
    organizationId,
    costCenterIds: costCenterIds ? costCenterIds.split(',').map((s:any)=> s.trim()) : [],
  }), [userId, userEmail, userRole, organizationId, costCenterIds])

  // ─── Datos ─────────────────────────────────────────────────────────────────
  const { orders: rawOrders, meta, loading, error } = useOrders(nit, filters, page, defaultLimit)

  const { order: selectedOrder, loading: detailLoading, error: detailError } =
    useOrderDetail(nit, selectedOrderId)

  // ─── Filtrado client-side + permisos ──────────────────────────────────────
  const filteredOrders = useMemo(() => {
    const byRole = filterOrdersByRole(rawOrders, user)
    return applyFilters(byRole, filters)
  }, [rawOrders, filters, user])

  // ─── Handlers ──────────────────────────────────────────────────────────────
  const handleFilterChange = useCallback((newFilters: OrderFilters) => {
    setFilters(newFilters)
    setPage(1)
  }, [])

  const handleClearFilters = useCallback(() => {
    setFilters(EMPTY_FILTERS)
    setPage(1)
  }, [])

  const handleRowClick = useCallback((order: Order) => {
    setSelectedOrderId(order.numeroPedido)
  }, [])

  const handleBack = useCallback(() => {
    setSelectedOrderId(null)
  }, [])

  // ─── Render ────────────────────────────────────────────────────────────────

  // Si hay error en la carga de la lista
  if (error && !selectedOrderId) {
    return (
      <div className="pa5 ma5 br3 ba b--danger" style={{ backgroundColor: '#FEF2F2' }}>
        <p className="ma0 fw7 c-danger f5">Error cargando pedidos</p>
        <p className="ma0 mt2 c-danger f6">{error}</p>
      </div>
    )
  }

  return (
    <div className="orders-history ph5 pv5 mw9 center">
      {/* Encabezado */}
      <div className="flex items-center justify-between mb5">
        <div>
          <h1 className="f3 fw7 ma0 c-on-base">{pageTitle}</h1>
          {!selectedOrderId && (
            <p className="ma0 mt1 f6 c-muted-2">
              NIT: <strong>{nit}</strong>
              {meta.total > 0 && ` · ${meta.total} pedidos encontrados`}
            </p>
          )}
        </div>
      </div>

      {/* Vista de detalle */}
      {selectedOrderId ? (
        <OrderDetailView
          order={selectedOrder}
          loading={detailLoading}
          error={detailError}
          onBack={handleBack}
        />
      ) : (
        <>
          {/* Filtros */}
          <OrdersFilter
            filters={filters}
            onChange={handleFilterChange}
            onClear={handleClearFilters}
          />

          {/* Tabla de pedidos */}
          <OrdersTable
            orders={filteredOrders}
            meta={meta}
            loading={loading}
            user={user}
            onRowClick={handleRowClick}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  )
}

// ─── Schema para Site Editor ───────────────────────────────────────────────────
OrdersHistory.getSchema  = () => ({
  title: 'Orders History',
  description: 'Componente de historial de pedidos B2B',
  type: 'object',
  properties: {
    nit: {
      title: 'NIT del cliente',
      description: 'NIT para consultar las órdenes en la Railway API',
      type: 'string',
    },
    pageTitle: {
      title: 'Título de la página',
      type: 'string',
      default: 'Mis Pedidos',
    },
    userRole: {
      title: 'Rol del usuario',
      type: 'string',
      enum: ['buyer', 'cost-center-manager', 'sales-manager', 'admin'],
      enumNames: ['Comprador', 'Gestor Centro de Costo', 'Sales Manager', 'Administrador'],
      default: 'admin',
    },
    defaultLimit: {
      title: 'Pedidos por página',
      type: 'number',
      default: 20,
      enum: [10, 20, 50, 100],
    },
    userEmail: {
      title: 'Email del usuario (para filtro por comprador)',
      type: 'string',
    },
    organizationId: {
      title: 'ID de organización',
      type: 'string',
    },
    costCenterIds: {
      title: 'IDs de centros de costo (separados por coma)',
      type: 'string',
    },
  },
})

export default OrdersHistory