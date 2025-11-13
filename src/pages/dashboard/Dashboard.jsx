// =============================================
// FILE: src/pages/dashboard/Dashboard.jsx
// =============================================
import React, { useState, useEffect } from 'react';
import { Users, Utensils, Truck, ShoppingCart, Calendar, Tag, Check, AlertCircle, XCircle, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Total Customers', value: '34,582', change: '+12% vs last week', icon: Users, color: 'text-red-500' },
    { label: 'Total Restaurants', value: '1,245', change: '+3% vs last week', icon: Utensils, color: 'text-red-500' },
    { label: 'Total Delivery Partners', value: '865', change: '+4% vs last week', icon: Truck, color: 'text-red-500' },
    { label: 'Active Orders', value: '128', change: '-2% vs last week', icon: ShoppingCart, color: 'text-red-500', negative: true },
    { label: 'Pending Bookings', value: '43', change: '+4% vs last week', icon: Calendar, color: 'text-red-500' },
    { label: 'Offers Pending Approval', value: '17', change: '+23% vs last week', icon: Tag, color: 'text-red-500' }
  ];

  const activities = [
    { type: 'success', text: 'New Restaurant Registered: Pasta Palace', time: '30 minutes ago' },
    { type: 'warning', text: 'Delivery Partner #245 Availability Status Changed', time: '1 hour ago' },
    { type: 'error', text: 'Order #45621 Cancelled', time: '2 hours ago' },
    { type: 'success', text: '3 New Users Registered', time: '3 hours ago' },
    { type: 'warning', text: 'Payment Gateway Timeout: Order #45632', time: '4 hours ago' }
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <stat.icon className={stat.color} size={24} />
            </div>
            <p className={`text-sm ${stat.negative ? 'text-red-500' : 'text-green-500'}`}>
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {activities.map((activity, idx) => (
            <div key={idx} className="flex items-start space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                activity.type === 'success' ? 'bg-green-100' :
                activity.type === 'warning' ? 'bg-yellow-100' :
                'bg-red-100'
              }`}>
                {activity.type === 'success' ? <Check className="text-green-600" size={16} /> :
                 activity.type === 'warning' ? <AlertCircle className="text-yellow-600" size={16} /> :
                 <XCircle className="text-red-600" size={16} />}
              </div>
              <div className="flex-1">
                <p className="text-gray-800">{activity.text}</p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
        
        <div className="flex space-x-3 mt-6">
          <button className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 flex items-center space-x-2">
            <Check size={16} />
            <span>Approve New Restaurant</span>
          </button>
          <button className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 flex items-center space-x-2">
            <Tag size={16} />
            <span>View Pending Offers</span>
          </button>
          <button className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 flex items-center space-x-2">
            <span>Process Refunds</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
