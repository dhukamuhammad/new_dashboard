import React from 'react'
import { Package, Plus, Search, Filter, MoreHorizontal, TrendingDown, TrendingUp, AlertTriangle, ArrowUpRight, ArrowDownRight } from 'lucide-react'

const inventoryData = [
    { id: 1, name: 'Nike Air Max 270', category: 'Footwear', sku: 'NK-AM-270', stock: 240, price: '₹8,499', status: 'In Stock', lastUpdated: 'Jun 18, 2026' },
    { id: 2, name: 'Apple Watch SE (2nd Gen)', category: 'Electronics', sku: 'APL-WS-SE2', stock: 18, price: '₹29,999', status: 'Low Stock', lastUpdated: 'Jun 19, 2026' },
    { id: 3, name: 'Sony WH-1000XM5', category: 'Electronics', sku: 'SNY-WH-XM5', stock: 95, price: '₹24,990', status: 'In Stock', lastUpdated: 'Jun 17, 2026' },
    { id: 4, name: 'Levi\'s 511 Slim Jeans', category: 'Fashion', sku: 'LV-511-BL', stock: 5, price: '₹3,799', status: 'Critical', lastUpdated: 'Jun 20, 2026' },
    { id: 5, name: 'Instant Pot Duo 7-in-1', category: 'Home & Kitchen', sku: 'IP-DUO-7', stock: 62, price: '₹7,499', status: 'In Stock', lastUpdated: 'Jun 15, 2026' },
    { id: 6, name: 'Boat Rockerz 450', category: 'Electronics', sku: 'BT-RK-450', stock: 320, price: '₹1,299', status: 'In Stock', lastUpdated: 'Jun 18, 2026' },
    { id: 7, name: 'Lakme 9to5 Foundation', category: 'Beauty', sku: 'LK-9T5-FD', stock: 44, price: '₹649', status: 'Low Stock', lastUpdated: 'Jun 21, 2026' },
    { id: 8, name: 'Prestige Iron 1400W', category: 'Home & Kitchen', sku: 'PR-IR-1400', stock: 3, price: '₹1,899', status: 'Critical', lastUpdated: 'Jun 20, 2026' },
]

const statusConfig = {
    'In Stock': { bg: 'bg-emerald-50', text: 'text-emerald-600', dot: 'bg-emerald-500' },
    'Low Stock': { bg: 'bg-orange-50', text: 'text-orange-600', dot: 'bg-orange-400' },
    'Critical': { bg: 'bg-red-50', text: 'text-red-600', dot: 'bg-red-500' },
}

const StatCard = ({ icon: Icon, iconBg, iconColor, value, label, change, up }) => (
    <div className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg} shrink-0`}>
            <Icon size={22} className={iconColor} />
        </div>
        <div className="flex-1">
            <p className="text-2xl font-bold text-gray-800">{value}</p>
            <p className="text-sm text-gray-400">{label}</p>
        </div>
        <div className={`flex items-center gap-1 text-xs font-semibold ${up ? 'text-emerald-600' : 'text-red-500'}`}>
            {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {change}
        </div>
    </div>
)

const Inventory = () => {
    return (
        <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Inventory</h1>
                    <p className="text-sm text-gray-400 mt-0.5">Track and manage your product stock</p>
                </div>
                <button className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors shadow-md shadow-violet-200">
                    <Plus size={16} />
                    Add Product
                </button>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={Package} iconBg="bg-violet-50" iconColor="text-violet-500" value="3,940" label="Total Products" change="+3.1%" up={true} />
                <StatCard icon={Package} iconBg="bg-emerald-50" iconColor="text-emerald-500" value="3,782" label="In Stock" change="+1.8%" up={true} />
                <StatCard icon={AlertTriangle} iconBg="bg-orange-50" iconColor="text-orange-500" value="86" label="Low Stock" change="-2.1%" up={false} />
                <StatCard icon={AlertTriangle} iconBg="bg-red-50" iconColor="text-red-400" value="14" label="Out of Stock" change="-5%" up={false} />
            </div>

            {/* Table Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
                {/* Table Top Bar */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                    <h3 className="text-sm font-bold text-gray-800">All Products</h3>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-100">
                            <Search size={14} className="text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="bg-transparent text-sm text-gray-600 placeholder-gray-400 outline-none w-40"
                            />
                        </div>
                        <button className="flex items-center gap-1.5 text-sm text-gray-500 bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-xl border border-gray-100 transition-colors">
                            <Filter size={14} />
                            Filter
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-50">
                                {['#', 'Product', 'SKU', 'Category', 'Stock', 'Price', 'Status', 'Last Updated', ''].map(h => (
                                    <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-5 py-3">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {inventoryData.map((item, idx) => {
                                const s = statusConfig[item.status]
                                return (
                                    <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                        <td className="px-5 py-3.5 text-sm text-gray-400">{String(idx + 1).padStart(2, '0')}</td>
                                        <td className="px-5 py-3.5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
                                                    <Package size={14} className="text-violet-500" />
                                                </div>
                                                <span className="text-sm font-medium text-gray-800 whitespace-nowrap">{item.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-3.5 text-xs text-gray-400 font-mono">{item.sku}</td>
                                        <td className="px-5 py-3.5 text-sm text-gray-500">{item.category}</td>
                                        <td className="px-5 py-3.5">
                                            <span className={`text-sm font-semibold ${item.stock < 10 ? 'text-red-500' : item.stock < 50 ? 'text-orange-500' : 'text-gray-800'}`}>
                                                {item.stock}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-sm font-semibold text-gray-700">{item.price}</td>
                                        <td className="px-5 py-3.5">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`}></span>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-xs text-gray-400">{item.lastUpdated}</td>
                                        <td className="px-5 py-3.5">
                                            <button className="text-gray-300 hover:text-gray-500 transition-colors">
                                                <MoreHorizontal size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-5 py-4 border-t border-gray-50">
                    <p className="text-xs text-gray-400">Showing 1–8 of 3,940 products</p>
                    <div className="flex items-center gap-1">
                        {['←', '1', '2', '3', '...', '493', '→'].map((p, i) => (
                            <button key={i} className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${p === '1' ? 'bg-violet-600 text-white' : 'text-gray-400 hover:bg-gray-50'}`}>
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Inventory