import { writeFileSync } from 'fs';

writeFileSync('/Users/walex/norexglobal/src/app/admin/products/page.tsx', `import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Plus, Search, Edit, Trash2, Star } from 'lucide-react'

export const metadata: Metadata = { title: 'Products' }

const PRODUCTS = [
  { id: '1', name: 'Premium Basmati Rice 5kg', price: 4500, stock: 48, category: 'Supermarket', featured: true, active: true, img: 'https://images.unsplash.com/photo-1536304993881-ff86e0c9d44a?w=60&q=70' },
  { id: '2', name: 'Non-Stick Frying Pan Set', price: 12000, stock: 15, category: 'Kitchen', featured: false, active: true, img: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=60&q=70' },
  { id: '3', name: 'Wireless Earbuds Pro', price: 15000, stock: 32, category: 'Lifestyle', featured: true, active: true, img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=60&q=70' },
  { id: '4', name: 'Premium Shisha Set', price: 25000, stock: 8, category: 'Lifestyle', featured: false, active: true, img: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=60&q=70' },
  { id: '5', name: 'Ceramic Dinner Set', price: 8500, stock: 3, category: 'Kitchen', featured: false, active: true, img: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=60&q=70' },
]

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-neutral-900">Products</h1>
          <p className="text-neutral-500 text-sm mt-1">{PRODUCTS.length} total products</p>
        </div>
        <Link href="/admin/products/new" className="btn-primary"><Plus size={16} /> Add Product</Link>
      </div>
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-soft p-5 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
          <input type="search" placeholder="Search products..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 text-sm outline-none focus:border-brand-blue" />
        </div>
        <select className="px-4 py-2.5 rounded-xl border border-neutral-200 text-sm outline-none bg-white">
          <option>All Categories</option><option>Supermarket</option><option>Kitchen</option><option>Lifestyle</option>
        </select>
        <select className="px-4 py-2.5 rounded-xl border border-neutral-200 text-sm outline-none bg-white">
          <option>All Status</option><option>Active</option><option>Inactive</option><option>Low Stock</option>
        </select>
      </div>
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-soft overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-100">
              {['Product', 'Category', 'Price', 'Stock', 'Status', ''].map((h) => (
                <th key={h} className="text-left text-xs font-bold text-neutral-500 uppercase px-4 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-50">
            {PRODUCTS.map((p) => (
              <tr key={p.id} className="hover:bg-neutral-50/50 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-100">
                      <Image src={p.img} alt={p.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-neutral-900 line-clamp-1">{p.name}</p>
                      {p.featured && <span className="text-xs text-brand-orange flex items-center gap-1"><Star size={10} className="fill-brand-orange" />Featured</span>}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-neutral-600">{p.category}</td>
                <td className="px-4 py-4 text-sm font-semibold text-brand-blue">&#x20A6;{p.price.toLocaleString()}</td>
                <td className="px-4 py-4 text-sm font-medium">
                  <span className={p.stock < 5 ? 'text-red-600' : 'text-neutral-700'}>{p.stock}{p.stock < 5 && <span className="text-xs text-red-500 ml-1">Low!</span>}</span>
                </td>
                <td className="px-4 py-4">
                  <span className={\`px-2.5 py-1 rounded-full text-xs font-bold \${p.active ? 'bg-green-100 text-green-700' : 'bg-neutral-100 text-neutral-500'}\`}>{p.active ? 'Active' : 'Inactive'}</span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded-lg hover:bg-brand-blue/5 text-neutral-400 hover:text-brand-blue" aria-label="Edit"><Edit size={15} /></button>
                    <button className="p-1.5 rounded-lg hover:bg-red-50 text-neutral-400 hover:text-red-500" aria-label="Delete"><Trash2 size={15} /></button>
                  </div>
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
console.log('Admin products page done');
