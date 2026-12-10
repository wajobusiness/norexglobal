import { writeFileSync } from 'fs';

writeFileSync('/Users/walex/norexglobal/src/app/admin/page.tsx', `import type { Metadata } from 'next'
import { TrendingUp, ShoppingBag, Users, Package, ArrowUp, AlertTriangle, Eye } from 'lucide-react'

export const metadata: Metadata = { title: 'Dashboard' }

const STATS = [
  { label: 'Total Revenue', value: '\\u20a6 2,840,000', change: '+18%', icon: TrendingUp },
  { label: 'Total Orders', value: '342', change: '+12%', icon: ShoppingBag },
  { label: 'Customers', value: '1,284', change: '+8%', icon: Users },
  { label: 'Products', value: '186', change: '+4', icon: Package },
]

const ORDERS = [
  { id: 'NRX-001', customer: 'Adaeze Okonkwo', amount: '\\u20a6 15,500', status: 'DELIVERED', date: 'Today, 9:41 AM' },
  { id: 'NRX-002', customer: 'Chukwuemeka N.', amount: '\\u20a6 8,200', status: 'PROCESSING', date: 'Today' },
  { id: 'NRX-003', customer: 'Fatima Aliyu', amount: '\\u20a6 32,000', status: 'PENDING', date: 'Yesterday' },
  { id: 'NRX-004', customer: 'Olumide Adeyemi', amount: '\\u20a6 5,800', status: 'CONFIRMED', date: 'Yesterday' },
]

const SC: Record<string, string> = {
  DELIVERED: 'bg-green-100 text-green-700', PROCESSING: 'bg-blue-100 text-blue-700',
  PENDING: 'bg-yellow-100 text-yellow-700', CONFIRMED: 'bg-sky-100 text-sky-700',
  SHIPPED: 'bg-purple-100 text-purple-700', CANCELLED: 'bg-red-100 text-red-700',
}

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-neutral-900">Dashboard Overview</h1>
        <p className="text-neutral-500 text-sm mt-1">Welcome back. Here&apos;s what&apos;s happening at Norex Global today.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand-blue/8 flex items-center justify-center">
                <s.icon size={18} className="text-brand-blue" />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                <ArrowUp size={10} />{s.change}
              </span>
            </div>
            <p className="text-2xl font-black text-neutral-900 mb-1">{s.value}</p>
            <p className="text-xs text-neutral-500">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-soft overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100">
          <h2 className="font-bold text-neutral-900">Recent Orders</h2>
          <a href="/admin/orders" className="text-xs text-brand-blue hover:underline">View all</a>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-neutral-50">
              {['Order ID', 'Customer', 'Amount', 'Status', 'Date', ''].map((h) => (
                <th key={h} className="text-left text-xs font-bold text-neutral-500 uppercase px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-50">
            {ORDERS.map((o) => (
              <tr key={o.id} className="hover:bg-neutral-50/50">
                <td className="px-4 py-3.5 text-sm font-bold text-brand-blue">{o.id}</td>
                <td className="px-4 py-3.5 text-sm text-neutral-800">{o.customer}</td>
                <td className="px-4 py-3.5 text-sm font-semibold">{o.amount}</td>
                <td className="px-4 py-3.5">
                  <span className={\`px-2.5 py-1 rounded-full text-xs font-bold \${SC[o.status] ?? 'bg-neutral-100 text-neutral-600'}\`}>{o.status}</span>
                </td>
                <td className="px-4 py-3.5 text-xs text-neutral-500">{o.date}</td>
                <td className="px-4 py-3.5">
                  <button className="p-1.5 rounded-lg hover:bg-brand-blue/5 text-neutral-400 hover:text-brand-blue" aria-label="View order"><Eye size={15} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
`);
console.log('Admin dashboard done');
