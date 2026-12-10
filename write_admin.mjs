import { writeFileSync, mkdirSync } from 'fs';

mkdirSync('/Users/walex/norexglobal/src/app/admin/products', { recursive: true });
mkdirSync('/Users/walex/norexglobal/src/app/admin/orders', { recursive: true });
mkdirSync('/Users/walex/norexglobal/src/app/admin/customers', { recursive: true });
mkdirSync('/Users/walex/norexglobal/src/app/admin/settings', { recursive: true });
mkdirSync('/Users/walex/norexglobal/src/components/admin', { recursive: true });

// Admin layout
writeFileSync('/Users/walex/norexglobal/src/app/admin/layout.tsx', `import type { Metadata } from 'next'
import Link from 'next/link'
import { LayoutDashboard, Package, ShoppingBag, Users, Settings, LogOut, TrendingUp } from 'lucide-react'

export const metadata: Metadata = { title: { template: '%s | Admin — Norex Global', default: 'Dashboard | Admin' } }

const NAV = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingBag },
  { label: 'Customers', href: '/admin/customers', icon: Users },
  { label: 'Analytics', href: '/admin/analytics', icon: TrendingUp },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-neutral-100 flex flex-col fixed top-0 bottom-0 left-0 z-30">
        <div className="p-6 border-b border-neutral-100">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-blue flex items-center justify-center">
              <span className="text-white font-black text-base">N</span>
            </div>
            <div>
              <p className="font-black text-xs text-neutral-900">NOREX ADMIN</p>
              <p className="text-xs text-neutral-400">Management Portal</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider px-3 mb-3">Main Menu</p>
          {NAV.map((item) => (
            <Link key={item.label} href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-neutral-600 hover:text-brand-blue hover:bg-brand-blue/5 transition-all mb-1 group">
              <item.icon size={17} className="group-hover:scale-110 transition-transform" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-neutral-100">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-all w-full">
            <LogOut size={17} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 ml-64">
        <main className="p-8">{children}</main>
      </div>
    </div>
  )
}
`);

console.log('Admin layout done');
