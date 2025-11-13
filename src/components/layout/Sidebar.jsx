import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Utensils, Truck, 
  ClipboardList, Tag, Menu, BarChart3, 
  Settings, HelpCircle, CheckCircle, Calendar,
  Gift, Award
} from 'lucide-react';

const Sidebar = ({ isOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 'dashboard', path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'customers', path: '/customers', icon: Users, label: 'Customers' },
    { id: 'restaurants', path: '/restaurants', icon: Utensils, label: 'Restaurants' },
    { id: 'delivery-partners', path: '/delivery-partners', icon: Truck, label: 'Delivery Partners' },
    { id: 'orders', path: '/orders', icon: ClipboardList, label: 'Order Monitoring' },
    
    // Booking Management
    { id: 'booking-approval', path: '/bookings/approval', icon: CheckCircle, label: 'Dining Approval' },
    { id: 'bookings', path: '/bookings', icon: Calendar, label: 'Booking Management' },
    
    // Offer Management - Two separate sections
    { id: 'offers-approval', path: '/offers', icon: Tag, label: 'Restaurant Offers' },
    { id: 'admin-offers', path: '/offers/existing', icon: Gift, label: 'Admin Offers' },
    
    { id: 'menu', path: '/menu', icon: Menu, label: 'Menu' },
    { id: 'analytics', path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'settings', path: '/settings', icon: Settings, label: 'Settings' },
    { id: 'support', path: '/support', icon: HelpCircle, label: 'Support' }
  ];

  if (!isOpen) return null;

  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-4 flex items-center space-x-3">
        <div className="w-8 h-8 bg-red-500 rounded"></div>
        <span className="font-bold text-lg">Zenzio Admin</span>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map(item => {
          // Check if current path matches or starts with the item path
          const isActive = location.pathname === item.path || 
                          (item.id === 'admin-offers' && location.pathname.startsWith('/offers/'));
          
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center space-x-3 px-6 py-3 transition ${
                isActive
                  ? 'bg-red-500 text-white' 
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="p-4 text-xs text-gray-500">
        © 2025 Zenzio Admin<br />Version 1.2.4
      </div>
    </div>
  );
};

export default Sidebar;