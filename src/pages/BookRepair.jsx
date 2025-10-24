import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import toast from 'react-hot-toast';

export default function BookingRepair() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        repairShop: '',
        date: '',
        userName: '',
        userEmail: '',
        userPhone: '',
        userLocation: '',
        serviceType: '',
        description: ''
    });
    const [shops, setShops] = useState([]);
    const [loading, setLoading] = useState(false);
    const [shopsLoading, setShopsLoading] = useState(true);


    useEffect(() => {
        // Demo fallback shops - used when API is unavailable or returns no shops
        const demoShops = [
            { _id: '64f1c1f4a3b2c3d4e5f67890', shopName: 'Green Solar Repair Co.', location: 'Downtown' },
            { _id: '64f1c1f4a3b2c3d4e5f67891', shopName: 'SunFix Solutions', location: 'Uptown' },
            { _id: '64f1c1f4a3b2c3d4e5f67892', shopName: 'PanelCare Services', location: 'Suburb' },
        ];

        const fetchRepairShops = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/api/shops', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                // If API returns an array with items use it, otherwise fall back to demo data
                if (Array.isArray(response.data) && response.data.length > 0) {
                    setShops(response.data);
                } else {
                    setShops(demoShops);
                }
            } catch (error) {
                console.error('Error fetching shops:', error);
                toast.error('Failed to load repair shops — using demo data');
                setShops(demoShops);
            } finally {
                setShopsLoading(false);
            }
        };

        fetchRepairShops();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            console.debug('[Booking] submitting payload:', formData);
            const token = localStorage.getItem('token');
            const response = await axios.post('http://localhost:5000/api/bookings', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });

            console.debug('[Booking] response:', response);
            // Consider the booking successful if HTTP status is 2xx and the server
            // either returns { success: true } or returns the created booking object.
            const httpOk = response.status >= 200 && response.status < 300;
            const serverOk = response.data && (response.data.success === true || response.data.booking || response.data._id);

            if (httpOk && serverOk) {
                toast.success('Booking created successfully!');
                navigate('/my-bookings');
            } else {
                const msg = response.data?.message || response.data?.error || 'Failed to create booking';
                console.warn('[Booking] unexpected server response:', response.data);
                toast.error(msg);
            }
        } catch (error) {
            // Log detailed error info to help debug backend/Mongoose issues
            console.error('[Booking] error:', error);
            if (error.response) {
                console.error('[Booking] response data:', error.response.data);
                console.error('[Booking] status:', error.response.status);
                if (error.response.status === 401) {
                    toast.error('Unauthorized. Please login.');
                    // Redirect to login after a short delay so user sees the toast
                    setTimeout(() => {
                        navigate('/login');
                    }, 900);
                    return;
                }
            }
            toast.error(error.response?.data?.error || error.message || 'Failed to create booking');
        } finally {
            setLoading(false);
        }
    };

    const serviceTypes = [
        "Solar Panel Installation",
        "Fault Detection",
        "Panel Cleaning",
        "Repair & Maintenance",
        "System Upgrade",
        "Emergency Repair"
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />
            
            <main className="flex-grow py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-xl shadow-2xl p-8">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-gray-800">Book Repair Service</h1>
                            <p className="text-gray-600 mt-2">Schedule your solar panel repair service with our trusted partners</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Personal Information */}
                            <div className="bg-gray-50 rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Information</h3>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="userName"
                                            value={formData.userName}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                                            placeholder="Enter your full name"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            name="userEmail"
                                            value={formData.userEmail}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                                            placeholder="Enter your email"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            name="userPhone"
                                            value={formData.userPhone}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                                            placeholder="Enter your phone number"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Location *
                                        </label>
                                        <input
                                            type="text"
                                            name="userLocation"
                                            value={formData.userLocation}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                                            placeholder="Enter your location"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Service Details */}
                            <div className="bg-gray-50 rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-800 mb-4">Service Details</h3>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Repair Shop *
                                        </label>
                                        <select
                                            name="repairShop"
                                            value={formData.repairShop}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                                            disabled={shopsLoading}
                                        >
                                            <option value="">Select a repair shop</option>
                                            {shops.map(shop => (
                                                <option key={shop._id} value={shop._id}>
                                                    {shop.shopName} - {shop.location}
                                                </option>
                                            ))}
                                        </select>
                                        {shopsLoading && (
                                            <p className="text-sm text-gray-500 mt-1">Loading shops...</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Service Type *
                                        </label>
                                        <select
                                            name="serviceType"
                                            value={formData.serviceType}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                                        >
                                            <option value="">Select service type</option>
                                            {serviceTypes.map(service => (
                                                <option key={service} value={service}>
                                                    {service}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Preferred Date & Time *
                                        </label>
                                        <input
                                            type="datetime-local"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            required
                                            min={new Date().toISOString().slice(0, 16)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Problem Description
                                        </label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleChange}
                                            rows="4"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                                            placeholder="Describe the issue with your solar panels..."
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                                <button
                                    type="button"
                                    onClick={() => navigate(-1)}
                                    className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center"
                                >
                                    {loading ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                                            Booking...
                                        </>
                                    ) : (
                                        'Book Service'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
            
            <Footer />
        </div>
    );
}