import React from 'react'
import {
    ShoppingCart,
    Package,
    TrendingUp,
    IndianRupee,
    MoreHorizontal,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react'

// ── Stat Card ──────────────────────────────────────────────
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

// ── Revenue Bar Chart ───────────────────────────────────────
const RevenueChart = () => {
    const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']
    const online = [55, 70, 90, 75, 65, 85]
    const offline = [30, 40, 50, 35, 45, 38]
    const maxVal = 100

    return (
        <div className="flex items-end gap-4 h-40 pt-4">
            {months.map((month, i) => (
                <div key={i} className="flex flex-col items-center gap-1 flex-1">
                    <div className="flex items-end gap-1 w-full justify-center">
                        <div
                            className="w-4 rounded-t-md bg-violet-500 transition-all"
                            style={{ height: `${(online[i] / maxVal) * 130}px` }}
                        />
                        <div
                            className="w-4 rounded-t-md bg-emerald-400 transition-all"
                            style={{ height: `${(offline[i] / maxVal) * 130}px` }}
                        />
                    </div>
                    <p className="text-[10px] text-gray-400">{month}</p>
                </div>
            ))}
        </div>
    )
}

// ── Donut Chart ─────────────────────────────────────────────
const DonutChart = ({ percentage, color }) => {
    const r = 38
    const circ = 2 * Math.PI * r
    const dashOffset = circ - (percentage / 100) * circ
    return (
        <div className="relative w-24 h-24">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r={r} fill="none" stroke="#F3F4F6" strokeWidth="10" />
                <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10"
                    strokeDasharray={circ} strokeDashoffset={dashOffset} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-base font-bold text-gray-800">{percentage}%</span>
            </div>
        </div>
    )
}

// ── Sales Line Chart ────────────────────────────────────────
const SalesLineChart = () => {
    const points = [40, 65, 50, 90, 75, 110, 95, 130, 115, 148]
    const w = 400, h = 100
    const max = Math.max(...points), min = Math.min(...points)
    const x = (i) => (i / (points.length - 1)) * w
    const y = (v) => h - ((v - min) / (max - min)) * (h - 10)
    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(p)}`).join(' ')
    const areaD = `${pathD} L ${w} ${h} L 0 ${h} Z`

    return (
        <div className="w-full">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none" style={{ height: '100px' }}>
                <defs>
                    <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F97316" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d={areaD} fill="url(#salesGrad)" />
                <path d={pathD} fill="none" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={x(points.length - 1)} cy={y(points[points.length - 1])} r="5" fill="#F97316" />
                <rect x={x(points.length - 1) - 22} y={y(points[points.length - 1]) - 26} width="44" height="18" rx="5" fill="#1F2937" />
                <text x={x(points.length - 1)} y={y(points[points.length - 1]) - 13} textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">₹1,48,000</text>
            </svg>
            <div className="flex justify-between mt-2">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map(m => (
                    <span key={m} className="text-[10px] text-gray-400">{m}</span>
                ))}
            </div>
        </div>
    )
}

// ── Sparkline ───────────────────────────────────────────────
const Sparkline = () => {
    const pts = [60, 40, 70, 55, 80, 65, 90, 75, 85, 110]
    const w = 200, h = 60
    const max = Math.max(...pts), min = Math.min(...pts)
    const x = (i) => (i / (pts.length - 1)) * w
    const y = (v) => h - ((v - min) / (max - min)) * h
    const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(p)}`).join(' ')
    return (
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: '50px' }} preserveAspectRatio="none">
            <path d={d} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" />
            <circle cx={x(pts.length - 1)} cy={y(pts[pts.length - 1])} r="4" fill="white" />
        </svg>
    )
}

// ── Category Row ────────────────────────────────────────────
const CategoryRow = ({ icon, name, count, revenue }) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
        <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-violet-50 flex items-center justify-center text-sm">
                {icon}
            </div>
            <span className="text-sm text-gray-700 font-medium">{name}</span>
        </div>
        <div className="text-right">
            <p className="text-sm font-semibold text-gray-800">{count} items</p>
            <p className="text-xs text-gray-400">{revenue}</p>
        </div>
    </div>
)

// ── Recent Orders ───────────────────────────────────────────
const orderStatusConfig = {
    'Delivered': { bg: 'bg-emerald-50', text: 'text-emerald-600', dot: 'bg-emerald-500' },
    'Processing': { bg: 'bg-orange-50', text: 'text-orange-600', dot: 'bg-orange-400' },
    'Cancelled': { bg: 'bg-red-50', text: 'text-red-600', dot: 'bg-red-500' },
    'Shipped': { bg: 'bg-blue-50', text: 'text-blue-600', dot: 'bg-blue-500' },
}

const recentOrders = [
    { id: '#ORD-001', product: 'Nike Air Max 270', customer: 'Rahul Sharma', amount: '₹8,499', status: 'Delivered' },
    { id: '#ORD-002', product: 'Apple Watch SE', customer: 'Priya Patel', amount: '₹29,999', status: 'Processing' },
    { id: '#ORD-003', product: 'Sony WH-1000XM5', customer: 'Amit Singh', amount: '₹24,990', status: 'Shipped' },
    { id: '#ORD-004', product: 'Levi\'s 511 Jeans', customer: 'Neha Gupta', amount: '₹3,799', status: 'Cancelled' },
]

// ── Dashboard ───────────────────────────────────────────────
const Dashboard = () => {
    return (
        <div className="space-y-5">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={IndianRupee} iconBg="bg-violet-50" iconColor="text-violet-500" value="₹4,28,560" label="Total Revenue" change="12.5%" up={true} />
                <StatCard icon={ShoppingCart} iconBg="bg-orange-50" iconColor="text-orange-500" value="1,284" label="Total Orders" change="8.2%" up={true} />
                <StatCard icon={Package} iconBg="bg-emerald-50" iconColor="text-emerald-500" value="3,940" label="Total Products" change="3.1%" up={true} />
                <StatCard icon={TrendingUp} iconBg="bg-red-50" iconColor="text-red-400" value="86" label="Low Stock Items" change="4.6%" up={false} />
            </div>

            {/* Middle Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-bold text-gray-800">Online vs Offline Revenue</h3>
                        <div className="flex items-center gap-1 text-xs text-gray-400 cursor-pointer">
                            <span>Last 6 months</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <div className="flex flex-col justify-between text-[9px] text-gray-300 pr-1 h-40">
                            {['90K', '60K', '30K', '0'].map(v => <span key={v}>{v}</span>)}
                        </div>
                        <div className="flex-1">
                            <RevenueChart />
                        </div>
                        <div className="flex items-center justify-center pl-4 border-l border-gray-50">
                            <div className="flex flex-col items-center gap-1">
                                <DonutChart percentage={62} color="#7C3AED" />
                                <p className="text-xs text-gray-400">Online</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50">
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-violet-500 inline-block"></span>
                            <span className="text-xs text-gray-500">Online</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
                            <span className="text-xs text-gray-500">Offline / Store</span>
                        </div>
                    </div>
                </div>

                {/* Sales by Category */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
                    <h3 className="text-sm font-bold text-gray-800 mb-4">Sales by Category</h3>
                    <div className="flex justify-center mb-4">
                        <div className="relative w-28 h-28">
                            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                <circle cx="50" cy="50" r="38" fill="none" stroke="#F97316" strokeWidth="10" />
                                <circle cx="50" cy="50" r="38" fill="none" stroke="#7C3AED" strokeWidth="10"
                                    strokeDasharray={`${2 * Math.PI * 38 * 0.45} ${2 * Math.PI * 38}`} strokeLinecap="round" />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Package size={20} className="text-gray-300" />
                            </div>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {[
                            { label: 'Electronics', pct: 45, color: 'bg-violet-500' },
                            { label: 'Fashion', pct: 30, color: 'bg-orange-400' },
                            { label: 'Home & Kitchen', pct: 25, color: 'bg-emerald-400' },
                        ].map(c => (
                            <div key={c.label}>
                                <div className="flex justify-between text-xs text-gray-500 mb-1">
                                    <span>{c.label}</span><span>{c.pct}%</span>
                                </div>
                                <div className="h-1.5 bg-gray-100 rounded-full">
                                    <div className={`h-full ${c.color} rounded-full`} style={{ width: `${c.pct}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Sales Trend */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-gray-800">Sales Trend</h3>
                        <div className="flex items-center gap-1 text-xs text-gray-400 cursor-pointer">
                            <span>This Year</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <div className="flex flex-col justify-between text-[9px] text-gray-300 pr-1" style={{ height: '100px' }}>
                            {['150K', '100K', '50K', '0'].map(v => <span key={v}>{v}</span>)}
                        </div>
                        <div className="flex-1"><SalesLineChart /></div>
                    </div>
                </div>

                {/* Top Categories */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-bold text-gray-800">Top Categories</h3>
                        <MoreHorizontal size={16} className="text-gray-300 cursor-pointer" />
                    </div>
                    <CategoryRow icon="📱" name="Electronics" count={840} revenue="₹1,82,400" />
                    <CategoryRow icon="👗" name="Fashion" count={620} revenue="₹94,300" />
                    <CategoryRow icon="🏠" name="Home & Kitchen" count={390} revenue="₹67,800" />
                    <CategoryRow icon="💄" name="Beauty" count={280} revenue="₹41,200" />
                    <CategoryRow icon="📚" name="Books" count={190} revenue="₹18,500" />
                </div>

                {/* Monthly Revenue Card */}
                <div className="bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl p-5 text-white shadow-lg shadow-violet-200 flex flex-col justify-between">
                    <div>
                        <p className="text-4xl font-extrabold">₹4.28L</p>
                        <p className="text-sm text-violet-200 mt-1">Revenue this month</p>
                    </div>
                    <div className="my-2">
                        <Sparkline />
                    </div>
                    <div className="flex justify-between text-[10px] text-violet-300">
                        {[14, 15, 16, 17, 18, 19].map(d => (
                            <span key={d} className={d === 18 ? 'text-white font-semibold' : ''}>{d}</span>
                        ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-violet-500 flex items-center justify-between">
                        <span className="text-xs text-violet-200">Today's Orders</span>
                        <span className="text-lg font-bold">148</span>
                    </div>
                </div>
            </div>

            {/* Recent Orders Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                    <h3 className="text-sm font-bold text-gray-800">Recent Orders</h3>
                    <button className="text-xs text-violet-600 font-semibold hover:text-violet-800 transition-colors">View All</button>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-50">
                            {['Order ID', 'Product', 'Customer', 'Amount', 'Status'].map(h => (
                                <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-5 py-3">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {recentOrders.map(order => {
                            const s = orderStatusConfig[order.status]
                            return (
                                <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                    <td className="px-5 py-3.5 text-sm font-medium text-violet-600">{order.id}</td>
                                    <td className="px-5 py-3.5 text-sm text-gray-700">{order.product}</td>
                                    <td className="px-5 py-3.5 text-sm text-gray-500">{order.customer}</td>
                                    <td className="px-5 py-3.5 text-sm font-semibold text-gray-800">{order.amount}</td>
                                    <td className="px-5 py-3.5">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`}></span>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Dashboard