import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaCalendarAlt, FaUser, FaPhone, FaMapMarkerAlt, FaEnvelope, FaCog, FaSearch, FaFilter } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function AdminAppointments() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [selectedShop, setSelectedShop] = useState(null);
    const [shopLoading, setShopLoading] = useState(false);

    // Helper to read common booking field names with simple dot-path support
    const getBookingField = (booking, candidates = []) => {
        if (!booking) return undefined;
        for (const key of candidates) {
            if (key.includes('.')) {
                const parts = key.split('.');
                let val = booking;
                for (const p of parts) {
                    if (val == null) break;
                    val = val[p];
                }
                if (val !== undefined && val !== null) return val;
            } else {
                if (booking[key] !== undefined && booking[key] !== null) return booking[key];
            }
        }
        return undefined;
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        // Dev bypass: if DEV_ADMIN flag is set locally and we're in development/localhost,
        // use demo bookings so the admin UI can be tested without a valid backend token.
        // Dev demo bookings removed — admin will fetch real bookings from the API only.
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:5000/api/bookings', {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Support multiple API response shapes:
            // 1) { success: true, bookings: [...] }
            // 2) [...] (array)
            // 3) { bookings: [...] }
            const data = response.data;
            if (data) {
                if (Array.isArray(data)) {
                    setBookings(data);
                } else if (data.success && Array.isArray(data.bookings)) {
                    setBookings(data.bookings);
                } else if (Array.isArray(data.bookings)) {
                    setBookings(data.bookings);
                } else {
                    // Unknown shape - try to find bookings property or treat as empty
                    console.warn('Unexpected bookings response shape:', data);
                    toast.error('Failed to fetch bookings (unexpected response)');
                }
            } else {
                toast.error('Failed to fetch bookings');
            }
        } catch (error) {
            console.error('Error fetching bookings:', error);
            toast.error('Failed to load bookings');
        } finally {
            setLoading(false);
        }
    };

    const updateBookingStatus = async (bookingId, status) => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.put(
                `http://localhost:5000/api/bookings/${bookingId}/status`,
                { status },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (response.data.success) {
                toast.success('Booking status updated successfully');
                fetchBookings(); // Refresh the list
            }
        } catch (error) {
            console.error('Error updating booking:', error);
            toast.error('Failed to update booking status');
        }
    };

    // Filter bookings based on search term and status
    const filteredBookings = bookings.filter(booking => {
        const matchesSearch = 
            booking.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.userEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.userPhone?.includes(searchTerm) ||
            booking.serviceType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.repairShop?.shopName?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-green-100 text-green-800 border-green-200';
            case 'completed': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
            default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'confirmed': return '✅';
            case 'completed': return '✅';
            case 'cancelled': return '❌';
            default: return '⏳';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Appointments Management</h1>
                <p className="text-gray-600 mt-2">Manage all customer repair bookings and appointments</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                            <p className="text-2xl font-bold text-gray-900">{bookings.length}</p>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg">
                            <FaCalendarAlt className="text-2xl text-blue-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Pending</p>
                            <p className="text-2xl font-bold text-yellow-600">
                                {bookings.filter(b => b.status === 'pending').length}
                            </p>
                        </div>
                        <div className="p-3 bg-yellow-50 rounded-lg">
                            <FaCalendarAlt className="text-2xl text-yellow-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Confirmed</p>
                            <p className="text-2xl font-bold text-green-600">
                                {bookings.filter(b => b.status === 'confirmed').length}
                            </p>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg">
                            <FaCalendarAlt className="text-2xl text-green-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Completed</p>
                            <p className="text-2xl font-bold text-blue-600">
                                {bookings.filter(b => b.status === 'completed').length}
                            </p>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg">
                            <FaCalendarAlt className="text-2xl text-blue-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex-1 w-full md:w-auto">
                        <div className="relative">
                            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search bookings by name, email, phone, or service..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <FaFilter className="text-gray-400" />
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="all">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bookings Table */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                {filteredBookings.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Customer & Contact
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Service Details
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Date & Time
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredBookings.map((booking) => (
                                    <tr key={booking._id} className="hover:bg-gray-50 transition-colors duration-150">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                                                    <FaUser className="h-5 w-5 text-blue-600" />
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {booking.userName}
                                                    </div>
                                                    <div className="text-sm text-gray-500 flex items-center mt-1">
                                                        <FaEnvelope className="h-3 w-3 mr-1" />
                                                        {booking.userEmail}
                                                    </div>
                                                    <div className="text-sm text-gray-500 flex items-center mt-1">
                                                        <FaPhone className="h-3 w-3 mr-1" />
                                                        {booking.userPhone}
                                                    </div>
                                                    <div className="text-sm text-gray-500 flex items-center mt-1">
                                                        <FaMapMarkerAlt className="h-3 w-3 mr-1" />
                                                        {booking.userLocation}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-medium text-gray-900">
                                                {booking.serviceType}
                                            </div>
                                            <div className="text-sm text-gray-500 mt-1">
                                                <strong>Shop:</strong> {booking.repairShop?.shopName || 'N/A'}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                <strong>Location:</strong> {booking.repairShop?.location || 'N/A'}
                                            </div>
                                            {booking.description && (
                                                <div className="text-sm text-gray-600 mt-2">
                                                    <strong>Issue:</strong> {booking.description}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900 flex items-center">
                                                <FaCalendarAlt className="h-4 w-4 mr-2 text-gray-400" />
                                                {new Date(booking.date).toLocaleDateString()}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {new Date(booking.date).toLocaleTimeString()}
                                            </div>
                                            <div className="text-xs text-gray-400 mt-1">
                                                Created: {new Date(booking.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(booking.status)}`}>
                                                <span className="mr-1">{getStatusIcon(booking.status)}</span>
                                                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex flex-col space-y-2">
                                                <select
                                                    value={booking.status}
                                                    onChange={(e) => updateBookingStatus(booking._id, e.target.value)}
                                                    className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                >
                                                    <option value="pending">Pending</option>
                                                    <option value="confirmed">Confirmed</option>
                                                    <option value="completed">Completed</option>
                                                    <option value="cancelled">Cancelled</option>
                                                </select>
                                                <button
                                                    onClick={async () => {
                                                        // Open modal and set selected booking
                                                        console.debug('Opening booking details for:', booking);
                                                        setSelectedBooking(booking);
                                                        setSelectedShop(null);
                                                        setShowModal(true);

                                                        // If repairShop is an ID or minimally populated, try fetching full shop data
                                                        const shopVal = booking.repairShop;
                                                        // simple check: string or object with no shopName
                                                        if (shopVal && (typeof shopVal === 'string' || (typeof shopVal === 'object' && !shopVal.shopName && (shopVal._id || shopVal.id)))) {
                                                            const shopId = typeof shopVal === 'string' ? shopVal : (shopVal._id || shopVal.id);
                                                            try {
                                                                setShopLoading(true);
                                                                const token = localStorage.getItem('token');
                                                                const shopRes = await axios.get(`http://localhost:5000/api/shops/${shopId}`, {
                                                                    headers: { Authorization: `Bearer ${token}` }
                                                                });
                                                                if (shopRes.data) {
                                                                    setSelectedShop(shopRes.data);
                                                                }
                                                            } catch (err) {
                                                                console.warn('Failed to fetch shop details for id', shopVal, err?.message || err);
                                                            } finally {
                                                                setShopLoading(false);
                                                            }
                                                        }
                                                    }}
                                                    className="text-blue-600 hover:text-blue-900 text-sm"
                                                >
                                                    View Details
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <FaCalendarAlt className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No bookings found</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            {searchTerm || statusFilter !== 'all' 
                                ? 'Try changing your search or filter criteria' 
                                : 'No bookings have been made yet.'}
                        </p>
                    </div>
                )}
            </div>

            {/* Summary */}
            {filteredBookings.length > 0 && (
                <div className="mt-6 bg-blue-50 rounded-lg p-4">
                    <div className="flex flex-wrap gap-6 text-sm text-blue-800">
                        <div>
                            <strong>Total Displayed:</strong> {filteredBookings.length} booking(s)
                        </div>
                        <div>
                            <strong>Pending:</strong> {filteredBookings.filter(b => b.status === 'pending').length}
                        </div>
                        <div>
                            <strong>Confirmed:</strong> {filteredBookings.filter(b => b.status === 'confirmed').length}
                        </div>
                        <div>
                            <strong>Completed:</strong> {filteredBookings.filter(b => b.status === 'completed').length}
                        </div>
                    </div>
                </div>
            )}

            {/* Details Modal */}
            {showModal && selectedBooking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4">
                        <div className="p-6 border-b flex justify-between items-center">
                            <h3 className="text-xl font-semibold">Booking Details</h3>
                            <button
                                onClick={() => { setShowModal(false); setSelectedBooking(null); }}
                                className="text-gray-500 hover:text-gray-800"
                            >
                                Close
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-500">Customer</p>
                                    <p className="font-medium text-gray-800">{getBookingField(selectedBooking, ['userName', 'user.name', 'name', 'customerName', 'userFullName']) || '—'}</p>
                                    <p className="text-sm text-gray-600">{getBookingField(selectedBooking, ['userEmail', 'email', 'user.email']) || '—'}</p>
                                    <p className="text-sm text-gray-600">{getBookingField(selectedBooking, ['userPhone', 'phone', 'user.phone', 'phoneNumber']) || '—'}</p>
                                    <p className="text-sm text-gray-600">{getBookingField(selectedBooking, ['userLocation', 'location', 'user.location', 'address']) || '—'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Service</p>
                                    <p className="font-medium text-gray-800">{getBookingField(selectedBooking, ['serviceType', 'service', 'service_type']) || '—'}</p>
                                    <p className="text-sm text-gray-600">Shop: {shopLoading ? 'Loading shop...' : (selectedShop?.shopName || selectedBooking.repairShop?.shopName || selectedBooking.repairShop || 'N/A')}</p>
                                    <p className="text-sm text-gray-600">Location: {shopLoading ? 'Loading...' : (selectedShop?.location || selectedBooking.repairShop?.location || 'N/A')}</p>
                                    <p className="text-sm text-gray-600">Date: {selectedBooking.date ? new Date(selectedBooking.date).toLocaleString() : '—'}</p>
                                </div>
                            </div>

                            {selectedBooking.description && (
                                <div className="mt-4">
                                    <p className="text-sm text-gray-500">Issue Description</p>
                                    <p className="text-sm text-gray-700">{selectedBooking.description}</p>
                                </div>
                            )}

                            {/* Raw JSON for debugging if fields are missing or shaped differently */}
                            <div className="mt-6 bg-gray-50 p-3 rounded">
                                <p className="text-xs text-gray-500">Raw booking object (debug)</p>
                                <pre className="text-xs text-gray-700 overflow-auto max-h-48 mt-2">{JSON.stringify(selectedBooking, null, 2)}</pre>
                            </div>

                            <div className="mt-6">
                                <p className="text-sm text-gray-500">Status</p>
                                <p className="font-medium text-gray-800">{selectedBooking.status}</p>
                            </div>
                        </div>
                        <div className="p-4 border-t flex justify-end">
                            <button
                                onClick={() => { setShowModal(false); setSelectedBooking(null); }}
                                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}