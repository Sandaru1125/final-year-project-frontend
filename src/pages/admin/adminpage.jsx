import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { FaUsers, FaCalendarAlt, FaStore, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import toast from 'react-hot-toast';

// Import components
import AdminUsers from './AdminUsers';
import AdminAppointments from './AdminAppointments';
import AdminShops from './AdminShops';
import AddShop from './addshop';
import EditShopPage from './editshop';

export default function AdminPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [userValidated, setUserValidated] = useState(false);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  // Development bypass: set localStorage key DEV_ADMIN = '1' to skip remote validation.
  // Enabled when running Vite in development OR when serving from localhost on the default dev port.
  const devBypassFlag = localStorage.getItem('DEV_ADMIN') === '1';
  const devBypass = (import.meta.env.DEV || window.location.hostname === 'localhost') && devBypassFlag;
  console.debug('[AdminPage] devBypassFlag=', devBypassFlag, 'import.meta.env.DEV=', import.meta.env.DEV, 'hostname=', window.location.hostname);
    if (devBypass) {
      setUserValidated(true);
      try {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        setUserData(storedUser || { name: 'Dev Admin', role: 'admin' });
      } catch {
        setUserData({ name: 'Dev Admin', role: 'admin' });
      }
      setLoading(false);
      return;
    }

    const token = localStorage.getItem('token');
    console.debug('[AdminPage] token=', token);
    if (!token) {
      console.debug('[AdminPage] no token, redirecting to /login');
      toast.error('Please login first');
      navigate('/login');
      return;
    }

    const validateUser = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/user/current', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.data.user.role === 'admin') {
          setUserValidated(true);
          setUserData(response.data.user);
        } else {
          toast.error('You are not authorized to access this page');
          navigate('/');
        }
      } catch (error) {
        console.error('Validation error:', error);
        toast.error(error.response?.data?.message || 'Something went wrong');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    validateUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const isActiveLink = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex">
      {userValidated ? (
        <>
          {/* Sidebar */}
          <div className="w-64 bg-white shadow-xl flex flex-col">
            <div className="p-6 border-b border-gray-200">
              <h1 className="text-xl font-bold text-gray-800">SolarRepair Admin</h1>
              {userData && (
                <p className="text-sm text-gray-600 mt-1">
                  Welcome, {userData.name}
                </p>
              )}
            </div>
            
            <nav className="flex-1 p-4 space-y-2">
              <Link 
                to="/admin" 
                className={`flex items-center p-3 rounded-lg transition-colors ${
                  isActiveLink("/admin") && !isActiveLink("/admin/users") && 
                  !isActiveLink("/admin/appointments") && !isActiveLink("/admin/shops") 
                    ? "bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md" 
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <FaTachometerAlt className="mr-3" />
                Dashboard
              </Link>
              
              <Link 
                to="/admin/users" 
                className={`flex items-center p-3 rounded-lg transition-colors ${
                  isActiveLink("/admin/users") 
                    ? "bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md" 
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <FaUsers className="mr-3" />
                Users
              </Link>
              
              <Link 
                to="/admin/appointments" 
                className={`flex items-center p-3 rounded-lg transition-colors ${
                  isActiveLink("/admin/appointments") 
                    ? "bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md" 
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <FaCalendarAlt className="mr-3" />
                Appointments
              </Link>
              
              <Link 
                to="/admin/shops" 
                className={`flex items-center p-3 rounded-lg transition-colors ${
                  isActiveLink("/admin/shops") 
                    ? "bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md" 
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <FaStore className="mr-3" />
                Shops
              </Link>
            </nav>
            
            <div className="p-4 border-t border-gray-200">
              <button
                onClick={handleLogout}
                className="flex items-center w-full p-3 text-gray-700 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                <FaSignOutAlt className="mr-3" />
                Logout
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6 overflow-auto">
            <div className="bg-white rounded-xl shadow-2xl p-6 min-h-full">
                {/* Render nested admin routes here */}
                <Outlet />
            </div>
          </div>
        </>
      ) : (
        <div className="w-full h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      )}
    </div>
  );
}

// Dashboard Component
export function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAppointments: 0,
    pendingAppointments: 0,
    totalShops: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const [usersRes, appointmentsRes, shopsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/admin/users', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5000/api/admin/appointments', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5000/api/admin/shops', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      const appointments = appointmentsRes.data;
      setStats({
        totalUsers: usersRes.data.length,
        totalAppointments: appointments.length,
        pendingAppointments: appointments.filter(apt => apt.status === 'pending').length,
        totalShops: shopsRes.data.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: FaUsers,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Total Appointments',
      value: stats.totalAppointments,
      icon: FaCalendarAlt,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Pending Appointments',
      value: stats.pendingAppointments,
      icon: FaCalendarAlt,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Total Shops',
      value: stats.totalShops,
      icon: FaStore,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to SolarRepair Admin Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`text-2xl bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link 
          to="/admin/users" 
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <FaUsers className="text-3xl mb-4" />
          <h3 className="text-xl font-semibold mb-2">Manage Users</h3>
          <p className="text-blue-100">View and manage all registered users</p>
        </Link>

        <Link 
          to="/admin/appointments" 
          className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <FaCalendarAlt className="text-3xl mb-4" />
          <h3 className="text-xl font-semibold mb-2">Appointments</h3>
          <p className="text-green-100">Manage customer appointments</p>
        </Link>

        <Link 
          to="/admin/shops" 
          className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <FaStore className="text-3xl mb-4" />
          <h3 className="text-xl font-semibold mb-2">Shops</h3>
          <p className="text-purple-100">Manage registered solar shops</p>
        </Link>
      </div>
    </div>
  );
}