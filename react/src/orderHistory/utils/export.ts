import { Order } from '../types'

// ─── Helpers ──────────────────────────────────────────────────────────────────
const escapeCSV = (value: any): string => {
  const str = value == null ? '' : String(value)
  return str.includes(',') || str.includes('"') || str.includes('\n')
    ? `"${str.replace(/"/g, '""')}"`
    : str
}

const HEADERS = [
  'Nro. Pedido ERP',
  'Orden de Compra',
  'Fecha',
  'Estado',
  'Sucursal',
  'Tercero',
  'Fuente',
  'ID Negocio',
  'Estado Pago',
  'Organización',
  'Centro de Costo',
  'Creado Por',
]

const orderToRow = (o: Order): string[] => [
  o.numeroPedido,
  o.ordenCompra,
  o.fechaPedido,
  o.estadoPedido + (o.retenido ? ' (Retenido)' : ''),
  o.sucursal,
  o.tercero,
  o.fuentePedido,
  o.idNegocio,
  o.estadoPago,
  o.organizacion ?? '',
  o.centroCosto ?? '',
  o.creadoPor ?? '',
]

// ─── Exportar CSV ─────────────────────────────────────────────────────────────
export function exportToCSV(orders: Order[], filename = 'pedidos') {
  const rows = [
    HEADERS.join(','),
    ...orders.map(o => orderToRow(o).map(escapeCSV).join(',')),
  ]
  const blob = new Blob(['\uFEFF' + rows.join('\n')], {
    type: 'text/csv;charset=utf-8;',
  })
  downloadBlob(blob, `${filename}_${today()}.csv`)
}

// ─── Exportar Excel (XLSX simple via HTML table trick) ────────────────────────
// Para un xlsx real se necesitaría SheetJS — aquí usamos el truco de HTML
// que Excel abre directamente sin dependencias externas
export function exportToExcel(orders: Order[], filename = 'pedidos') {
  const headerRow = HEADERS.map(h => `<th>${h}</th>`).join('')
  const bodyRows = orders
    .map(o => `<tr>${orderToRow(o).map(c => `<td>${c}</td>`).join('')}</tr>`)
    .join('')

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:x="urn:schemas-microsoft-com:office:excel"
          xmlns="http://www.w3.org/TR/REC-html40">
    <head><meta charset="UTF-8"></head>
    <body>
      <table border="1">
        <thead><tr>${headerRow}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
    </body></html>`

  const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' })
  downloadBlob(blob, `${filename}_${today()}.xls`)
}

// ─── Helpers internos ─────────────────────────────────────────────────────────
function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function today(): string {
  return new Date().toISOString().split('T')[0]
}