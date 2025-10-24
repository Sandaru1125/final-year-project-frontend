import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import DetectFault from './pages/DetectFault'
import RepairList from './pages/RepairList'
import BookRepair from './pages/BookRepair'
import Login from './pages/Login'
import Register from './pages/Register'
import './index.css'
import AdminPage from './pages/admin/adminpage'
import AdminUsers from './pages/admin/AdminUsers'
import AdminAppointments from './pages/admin/AdminAppointments'
import AdminShops from './pages/admin/AdminShops'
import AddShop from './pages/admin/addshop'
import EditShopPage from './pages/admin/editshop'
import { AdminDashboard } from './pages/admin/adminpage'
import ProtectedRoute from './components/ProtectedRoute'
import { Toaster } from 'react-hot-toast'

export default function App() {
	return (
		<Router>
			<div>
				<Toaster position="top-right" />
				

				<main>
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/detect" element={<DetectFault />} />
						<Route path="/repairs" element={<RepairList />} />
						<Route path="/book" element={
							<ProtectedRoute>
								<BookRepair />
							</ProtectedRoute>
						} />
						<Route path="/login" element={<Login />} />
						<Route path="/register" element={<Register />} />
						<Route path="/admin" element={<AdminPage />}>
							<Route index element={<AdminDashboard />} />
							<Route path="users" element={<AdminUsers />} />
							<Route path="appointments" element={<AdminAppointments />} />
							<Route path="shops" element={<AdminShops />} />
							<Route path="add-shop" element={<AddShop />} />
							<Route path="edit-shop/:id" element={<EditShopPage />} />
						</Route>
					</Routes>
				</main>
			</div>
		</Router>
	)
}

