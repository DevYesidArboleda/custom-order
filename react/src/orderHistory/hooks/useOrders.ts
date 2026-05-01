import { useState, useEffect, useCallback } from 'react'
import { Order, OrderDetail, OrderFilters, PaginationMeta } from '../types'

const SERVICE_BASE = '/_v/orders'

// ─── Hook: lista de órdenes ────────────────────────────────────────────────────
export function useOrders(nit: string, filters: OrderFilters, page: number, limit = 20) {
  const [orders, setOrders] = useState<Order[]>([])
  const [meta, setMeta] = useState<PaginationMeta>({ total: 0, page: 1, limit, totalPages: 0 })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchOrders = useCallback(async () => {
    if (!nit) return
    setLoading(true)
    setError(null)

    const qs = new URLSearchParams({ page: String(page), limit: String(limit) })
    if (filters.estado) qs.set('estado', filters.estado)

    try {
      const res = await fetch(`${SERVICE_BASE}/${encodeURIComponent(nit)}?${qs.toString()}`)
      if (!res.ok) throw new Error(`Error ${res.status}`)
      const json = await res.json()
      setOrders(json.data ?? [])
      setMeta(json.meta ?? { total: 0, page, limit, totalPages: 0 })
    } catch (err: any) {
      setError(err.message ?? 'Error cargando órdenes')
    } finally {
      setLoading(false)
    }
  }, [nit, page, limit, filters.estado])

  useEffect(() => { fetchOrders() }, [fetchOrders])

  return { orders, meta, loading, error, refetch: fetchOrders }
}

// ─── Hook: detalle de una orden ───────────────────────────────────────────────
export function useOrderDetail(nit: string, numeroPedido: string | null) {
  const [order, setOrder] = useState<OrderDetail | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!nit || !numeroPedido) { setOrder(null); return }

    setLoading(true)
    setError(null)

    fetch(`${SERVICE_BASE}/${encodeURIComponent(nit)}/${encodeURIComponent(numeroPedido)}`)
      .then(res => {
        if (!res.ok) throw new Error(`Error ${res.status}`)
        return res.json()
      })
      .then(json => setOrder(json.data ?? null))
      .catch(err => setError(err.message ?? 'Error cargando detalle'))
      .finally(() => setLoading(false))
  }, [nit, numeroPedido])

  return { order, loading, error }
}