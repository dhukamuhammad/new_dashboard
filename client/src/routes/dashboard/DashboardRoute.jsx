import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from '../../pages/dashboard/Dashboard'
import Layout from '../../component/Layout'

const DashboardRoute = () => {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
            </Route>
        </Routes>
    )
}

export default DashboardRoute