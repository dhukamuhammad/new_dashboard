import React from 'react'
import { Search, Bell } from 'lucide-react'

const Navbar = () => {
    return (
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 shrink-0 shadow-sm">
            <div className="flex items-center gap-3 bg-[#F8F9FC] rounded-xl px-4 py-2.5 w-72 border border-gray-100">
                <Search size={16} className="text-gray-400" />
                <input
                    type="text"
                    placeholder="Search products, orders..."
                    className="bg-transparent text-sm text-gray-600 placeholder-gray-400 outline-none w-full"
                />
            </div>
            <div className="flex items-center gap-4">
                <button className="relative p-2 rounded-xl hover:bg-gray-50 transition-colors">
                    <Bell size={20} className="text-gray-500" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-violet-600 rounded-full"></span>
                </button>
                <div className="flex items-center gap-3 cursor-pointer">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold shadow">
                        AD
                    </div>
                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-gray-800">Admin</p>
                        <p className="text-xs text-gray-400">Store Manager</p>
                    </div>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>
        </header>
    )
}

export default Navbar