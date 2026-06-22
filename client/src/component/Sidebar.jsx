import React from 'react'
import { NavLink } from 'react-router-dom'
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    BarChart2,
    Tag,
    Truck,
    Settings,
    Plus,
    Store,
    Smartphone
} from 'lucide-react'

const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Package, label: 'Inventory', path: '/inventory' },
    { icon: ShoppingCart, label: 'Orders', path: '/orders' },
    { icon: Users, label: 'Customers', path: '/customers' },
    { icon: Tag, label: 'Products', path: '/products' },
    { icon: Truck, label: 'Suppliers', path: '/suppliers' },
    { icon: BarChart2, label: 'Analytics', path: '/analytics' },
]

const Sidebar = () => {
    return (
        <aside className="w-60 bg-white border-r border-gray-100 flex flex-col h-full shrink-0 shadow-sm">
            {/* Logo */}
            <div className="h-16 flex items-center px-6 border-b border-gray-100">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
                        <Store size={16} className="text-white" />
                    </div>
                    <span className="text-xl font-bold text-gray-800">NAYAB</span>
                </div>
            </div>

            {/* Add Product Button */}
            <div className="px-4 pt-5 pb-2">
                <button className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold py-3 px-4 rounded-xl transition-colors shadow-md shadow-violet-200">
                    <Plus size={16} />
                    Add Product
                </button>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 px-3 pt-4 space-y-1 overflow-y-auto">
                {navItems.map(({ icon: Icon, label, path }) => (
                    <NavLink
                        key={path}
                        to={path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${isActive
                                ? 'bg-violet-50 text-violet-700'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <Icon size={18} className={isActive ? 'text-violet-600' : 'text-gray-400'} />
                                {label}
                                {isActive && (
                                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-600"></span>
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Settings */}
            <div className="px-3 pb-2 border-t border-gray-100 pt-3">
                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive
                            ? 'bg-violet-50 text-violet-700'
                            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                        }`
                    }
                >
                    <Settings size={18} className="text-gray-400" />
                    Settings
                </NavLink>
            </div>

            {/* Mobile App Card */}
            <div className="mx-3 mb-4 bg-violet-50 rounded-2xl p-4 text-center border border-violet-100">
                <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Smartphone size={18} className="text-violet-600" />
                </div>
                <p className="text-sm font-semibold text-gray-700 mb-3">Get mobile app</p>
                <div className="flex items-center justify-center gap-2">
                    <button className="flex items-center justify-center w-8 h-8 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                            <path d="M3 20.5v-17c0-.83 1-.83 1.5-.5l15 8.5-15 8.5c-.5.33-1.5.33-1.5-.5z" fill="#10B981" />
                        </svg>
                    </button>
                    <button className="flex items-center justify-center w-8 h-8 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#374151">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                        </svg>
                    </button>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar