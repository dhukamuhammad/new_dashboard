import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from '../component/Layout'
import Dashboard from '../pages/dashboard/Dashboard'
import Inventory from '../pages/inventory/Inventory'

const AdminLayout = () => {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/inventory" element={<Inventory />} />
                {/* Add more routes here as pages are created */}
            </Route>
        </Routes>
    )
}

export default AdminLayout