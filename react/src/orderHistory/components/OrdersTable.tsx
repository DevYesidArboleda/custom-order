import React from 'react'
import { Table, Pagination, ButtonWithIcon, Spinner } from 'vtex.styleguide'
import { Order, PaginationMeta, UserContext } from '../types'
import { canExport } from '../utils/permissions'
import { exportToCSV, exportToExcel } from '../utils/export'
import OrderStatusBadge from './OrderStatusBadge'
import OrderSourceBadge from './OrderSourceBadge'

interface Props {
  orders: Order[]
  meta: PaginationMeta
  loading: boolean
  user: UserContext
  onRowClick: (order: Order) => void
  onPageChange: (page: number) => void
}

const fmt = (val: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val)

const OrdersTable: React.FC<Props> = ({
  orders, meta, loading, user, onRowClick, onPageChange
}) => {
  const allowExport = canExport(user.role)

  const schema = {
    properties: {
      numeroPedido: {
        title: 'Nro. Pedido ERP',
        width: 150,
        cellRenderer: ({ cellData }: any) => (
          <span className="fw6 c-action-primary">{cellData}</span>
        ),
      },
      ordenCompra: {
        title: 'Orden de Compra',
        width: 160,
      },
      fechaPedido: {
        title: 'Fecha',
        width: 110,
      },
      estadoPedido: {
        title: 'Estado',
        width: 130,
        cellRenderer: ({ rowData }: any) => (
          <OrderStatusBadge estado={rowData.estadoPedido} retenido={rowData.retenido} />
        ),
      },
      fuentePedido: {
        title: 'Origen',
        width: 110,
        cellRenderer: ({ cellData }: any) => (
          <OrderSourceBadge fuente={cellData} />
        ),
      },
      sucursal: {
        title: 'Sucursal',
        width: 120,
      },
      tercero: {
        title: 'Tercero',
        width: 220,
      },
      idNegocio: {
        title: 'ID Negocio',
        width: 110,
      },
      estadoPago: {
        title: 'Estado Pago',
        width: 120,
        cellRenderer: ({ cellData }: any) => {
          const colors: Record<string, string> = {
            Aprobado: 'c-success',
            Pendiente: 'c-warning',
            Rechazado: 'c-danger',
          }
          return (
            <span className={`fw6 ${colors[cellData] ?? 'c-muted-1'}`}>{cellData}</span>
          )
        },
      },
    },
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center pv9">
        <Spinner />
      </div>
    )
  }

  return (
    <div className="orders-table">
      {/* Barra de acciones: exportar */}
      {allowExport && orders.length > 0 && (
        <div className="flex justify-end mb4 g3">
          <div className="mr3">
            <ButtonWithIcon
              variation="secondary"
              size="small"
              onClick={() => exportToCSV(orders)}
              icon={<span>📄</span>}
            >
              Exportar CSV
            </ButtonWithIcon>
          </div>
          <ButtonWithIcon
            variation="secondary"
            size="small"
            onClick={() => exportToExcel(orders)}
            icon={<span>📊</span>}
          >
            Exportar Excel
          </ButtonWithIcon>
        </div>
      )}

      {/* Tabla */}
      <Table
        fullWidth
        schema={schema}
        items={orders}
        onRowClick={({ rowData }: any) => onRowClick(rowData)}
        emptyStateLabel="No se encontraron pedidos con los filtros seleccionados"
        emptyStateChildren={
          <p className="c-muted-1 f6">Intente ajustar los filtros de búsqueda</p>
        }
      />

      {/* Paginación */}
      {meta.totalPages > 1 && (
        <div className="mt4">
          <Pagination
            currentItemFrom={(meta.page - 1) * meta.limit + 1}
            currentItemTo={Math.min(meta.page * meta.limit, meta.total)}
            textOf="de"
            totalItems={meta.total}
            onNextClick={() => onPageChange(meta.page + 1)}
            onPrevClick={() => onPageChange(meta.page - 1)}
          />
        </div>
      )}

      {/* Resumen */}
      <p className="c-muted-2 f7 mt3 tr">
        Mostrando {orders.length} de {meta.total} pedidos
      </p>
    </div>
  )
}

export default OrdersTable