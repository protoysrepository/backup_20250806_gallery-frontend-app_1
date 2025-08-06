// src/components/navbar/Navbar.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SweetAlert from '../alert/SweetAlert2';

const URL_BACKEND = import.meta.env.VITE_BACKEND_URL;

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  const handleLogout = async () => {
    const token = localStorage.getItem('access_token');
    
    if (!token) {
      SweetAlert.show("Logout Failed", "No access token found.", "error");
      return;
    }

    try {
      const response = await axios.post(
        `${URL_BACKEND}/api/role/admin/logout`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.status === 'success') {
        localStorage.clear();
        SweetAlert.show("Logged Out", "You have been logged out successfully.", "success");
        navigate('/role/admin/Login');
      } else {
        SweetAlert.show("Logout Failed", response.data.message || "Unknown error occurred.", "error");
      }
    } catch (error) {
      console.error('Logout error:', error);
      SweetAlert.show("Logout Failed", "An error occurred during logout. Please try again.", "error");
    }
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-500">Admin Panel</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-4">
          <button onClick={() => handleNavigation('/role/admin/Dashboard')} className="text-gray-700 hover:text-blue-500">Dashboard</button>
          <button onClick={() => handleNavigation('/role/admin/reports/ReportPerson')} className="text-gray-700 hover:text-blue-500">ReportPerson</button>
          <button onClick={() => handleNavigation('/role/admin/reports/ReportAnalytics')} className="text-gray-700 hover:text-blue-500">ReportAnalytics</button>
          <button onClick={() => handleNavigation('/role/admin/data/person/List')} className="text-gray-700 hover:text-blue-500">ManagePerson</button>
        </div>

        {/* Profile & Logout */}
        <div className="hidden md:flex space-x-4 border-l pl-4">
          <button onClick={() => handleNavigation('/role/admin/Profile')} className="text-gray-700 hover:text-blue-500">Profile</button>
          <button onClick={() => handleNavigation('/role/admin/Setting')} className="text-gray-700 hover:text-blue-500">Settings</button>
          <button onClick={handleLogout} className="text-red-500 hover:text-red-700">Logout</button>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden p-2 text-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          onClick={toggleMenu}
        >
          {isOpen ? '✖️' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-white shadow-md`}>
        <div className="flex flex-col space-y-2 px-4 py-2">
          <button onClick={() => handleNavigation('/role/admin/Dashboard')} className="text-gray-700 hover:text-blue-500">Dashboard</button>
          <button onClick={() => handleNavigation('/role/admin/reports/ReportPerson')} className="text-gray-700 hover:text-blue-500">ReportPerson</button>
          <button onClick={() => handleNavigation('/role/admin/reports/ReportAnalytics')} className="text-gray-700 hover:text-blue-500">ReportAnalytics</button>
          <button onClick={() => handleNavigation('/role/admin/data/person/List')} className="text-gray-700 hover:text-blue-500">ManagePerson</button>
          <button onClick={() => handleNavigation('/role/admin/Profile')} className="text-gray-700 hover:text-blue-500">Profile</button>
          <button onClick={() => handleNavigation('/role/admin/Setting')} className="text-gray-700 hover:text-blue-500">Settings</button>
          <button onClick={handleLogout} className="text-red-500 hover:text-red-700">Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
