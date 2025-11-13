// =============================================
// FILE: src/components/layout/Header.jsx
// =============================================
import React from 'react';
import { Menu, Bell, LogOut } from 'lucide-react';

const Header = ({ onToggleSidebar, onLogout }) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <button onClick={onToggleSidebar} className="text-gray-600 hover:text-gray-900">
        <Menu size={24} />
      </button>
      
      <div className="flex items-center space-x-4">
        <button className="relative">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
            3
          </span>
        </button>
        
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
            A
          </div>
          <span className="font-medium">Admin</span>
        </div>

        <button 
          onClick={onLogout}
          className="text-gray-600 hover:text-red-500 flex items-center space-x-1"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
};

export default Header;