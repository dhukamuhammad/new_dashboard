import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Inventory from '../../pages/inventory/Inventory'
import Layout from '../../component/Layout'

const InventoryRoute = () => {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/inventory" element={<Inventory />} />
            </Route>
        </Routes>
    )
}

export default InventoryRoute