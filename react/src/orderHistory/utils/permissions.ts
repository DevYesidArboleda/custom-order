import { Order, UserContext, UserRole } from '../types'

// Filtra órdenes según el rol del usuario
export function filterOrdersByRole(orders: Order[], user: UserContext): Order[] {
  switch (user.role) {
    case 'buyer':
      // Ve solo sus propios pedidos
      return orders.filter(o => o.creadoPor === user.email)

    case 'cost-center-manager':
      // Ve los pedidos de sus centros de costo asignados
      return orders.filter(o =>
        user.costCenterIds?.includes(o.centroCosto ?? '')
      )

    case 'sales-manager':
      // Ve pedidos de los centros de costo asignados a su área
      return orders.filter(o =>
        user.costCenterIds?.includes(o.centroCosto ?? '')
      )

    case 'admin':
    default:
      // Ve todos
      return orders
  }
}

// Determina si el usuario puede exportar
export function canExport(role: UserRole): boolean {
  return role !== 'buyer'
}

// Determina si el usuario puede ver todos los estados incluyendo "Retenido"
export function canSeeRetained(role: UserRole): boolean {
  return role === 'admin' || role === 'sales-manager'
}

// Label amigable del rol
export const ROLE_LABELS: Record<UserRole, string> = {
  'buyer': 'Comprador',
  'cost-center-manager': 'Gestor de Centro de Costo',
  'sales-manager': 'Sales Manager',
  'admin': 'Administrador',
}