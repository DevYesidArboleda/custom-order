import React from 'react'
import { Input, Button, Dropdown, Toggle } from 'vtex.styleguide'
import { OrderFilters } from '../types'
import { ESTADOS_PEDIDO } from '../utils/filters'

interface Props {
  filters: OrderFilters
  onChange: (filters: OrderFilters) => void
  onClear: () => void
}

const OrdersFilter: React.FC<Props> = ({ filters, onChange, onClear }) => {
  const set = (key: keyof OrderFilters, value: any) =>
    onChange({ ...filters, [key]: value })

  return (
    <div className="orders-filter bg-white ba b--muted-4 br3 pa5 mb5">
      <p className="fw6 f5 ma0 mb4 c-on-base">Filtros</p>

      <div className="flex flex-wrap nl3 nr3">
        {/* Fecha desde */}
        <div className="w-100 w-25-l ph3 mb4">
          <Input
            label="Fecha desde"
            type="date"
            value={filters.fechaDesde ?? ''}
            onChange={(e: any) => set('fechaDesde', e.target.value)}
          />
        </div>

        {/* Fecha hasta */}
        <div className="w-100 w-25-l ph3 mb4">
          <Input
            label="Fecha hasta"
            type="date"
            value={filters.fechaHasta ?? ''}
            onChange={(e: any) => set('fechaHasta', e.target.value)}
          />
        </div>

        {/* Estado */}
        <div className="w-100 w-25-l ph3 mb4">
          <Dropdown
            label="Estado"
            options={ESTADOS_PEDIDO}
            value={filters.estado ?? 'todos'}
            onChange={(_: any, v: string) => set('estado', v)}
          />
        </div>

        {/* Orden de compra */}
        <div className="w-100 w-25-l ph3 mb4">
          <Input
            label="Nro. Orden de Compra"
            placeholder="OC-2026-..."
            value={filters.ordenCompra ?? ''}
            onChange={(e: any) => set('ordenCompra', e.target.value)}
          />
        </div>

        {/* Número pedido ERP */}
        <div className="w-100 w-25-l ph3 mb4">
          <Input
            label="Nro. Pedido ERP"
            placeholder="CPM-..."
            value={filters.numeroPedido ?? ''}
            onChange={(e: any) => set('numeroPedido', e.target.value)}
          />
        </div>

        {/* ID Negocio */}
        <div className="w-100 w-25-l ph3 mb4">
          <Input
            label="ID de Negocio"
            placeholder="NEG-..."
            value={filters.idNegocio ?? ''}
            onChange={(e: any) => set('idNegocio', e.target.value)}
          />
        </div>

        {/* Organización */}
        <div className="w-100 w-25-l ph3 mb4">
          <Input
            label="Organización"
            placeholder="Nombre organización"
            value={filters.organizacion ?? ''}
            onChange={(e: any) => set('organizacion', e.target.value)}
          />
        </div>

        {/* Centro de costo */}
        <div className="w-100 w-25-l ph3 mb4">
          <Input
            label="Centro de Costo"
            placeholder="Centro de costo"
            value={filters.centroCosto ?? ''}
            onChange={(e: any) => set('centroCosto', e.target.value)}
          />
        </div>
      </div>

      {/* Toggle retenido */}
      <div className="flex items-center mb4">
        <Toggle
          label="Solo pedidos retenidos"
          checked={!!filters.retenido}
          onChange={() => set('retenido', !filters.retenido)}
        />
      </div>

      <div className="flex justify-end">
        <Button variation="tertiary" size="small" onClick={onClear}>
          Limpiar filtros
        </Button>
      </div>
    </div>
  )
}

export default OrdersFilter