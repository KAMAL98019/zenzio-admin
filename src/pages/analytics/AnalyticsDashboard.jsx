import React, { useState } from 'react';
import { Download, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const AnalyticsDashboard = () => {
  const [dateRange, setDateRange] = useState('last7days');
  const [salesReport, setSalesReport] = useState('');

  // Daily Sales Data
  const dailySalesData = [
    { day: 'Mon', sales: 13000 },
    { day: 'Tue', sales: 11500 },
    { day: 'Wed', sales: 16000 },
    { day: 'Thu', sales: 14000 },
    { day: 'Fri', sales: 20000 },
    { day: 'Sat', sales: 23000 },
    { day: 'Sun', sales: 19000 }
  ];

  // Top Restaurants Data
  const topRestaurantsData = [
    { name: 'Burger House', sales: 31000 },
    { name: 'Pizza Hut', sales: 26000 },
    { name: 'Subway', sales: 23000 },
    { name: 'KFC', sales: 20000 },
    { name: 'Taco Bell', sales: 18000 }
  ];

  // Order Source Data
  const orderSourceData = [
    { name: 'App', value: 93, color: '#EF4444' },
    { name: 'Web', value: 10, color: '#FCD34D' },
    { name: 'Phone', value: 3, color: '#E5E7EB' }
  ];

  // Sales by Category Data
  const categoryData = [
    { category: 'Fast Food', orders: 3545, revenue: '₹38,675', avgOrder: '₹10.91', growth: '+8.9%' },
    { category: 'Casual Dining', orders: 1928, revenue: '₹32,860', avgOrder: '₹17.04', growth: '+5.2%' },
    { category: 'Fine Dining', orders: 683, revenue: '₹21,470', avgOrder: '₹31.44', growth: '+12.8%' },
    { category: 'Cafes', orders: 1592, revenue: '₹12,735', avgOrder: '₹8.00', growth: '+3.7%' },
    { category: 'Dessert Shops', orders: 1346, revenue: '₹6,810', avgOrder: '₹5.06', growth: '-3.3%' }
  ];

  const getGrowthColor = (growth) => {
    return growth.startsWith('+') ? 'text-green-600' : 'text-red-600';
  };

  const getGrowthIcon = (growth) => {
    return growth.startsWith('+') ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold text-gray-900">Analytics & Reports</h1>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              <span className="text-sm text-gray-600">Admin</span>
            </div>
          </div>
          
          {/* Filters */}
          <div className="flex gap-3 mb-4">
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="last7days">Last 7 Days</option>
              <option value="last30days">Last 30 Days</option>
              <option value="thismonth">This Month</option>
            </select>
            
            <select 
              value={salesReport}
              onChange={(e) => setSalesReport(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Sales Report</option>
              <option value="daily">Daily Report</option>
              <option value="weekly">Weekly Report</option>
              <option value="monthly">Monthly Report</option>
            </select>

            <button className="ml-auto px-4 py-2 bg-red-500 text-white rounded-lg text-sm flex items-center gap-2 hover:bg-red-600 transition-colors">
              <Download className="w-4 h-4" />
              Download Report (CSV/PDF)
            </button>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
            <div className="text-2xl font-bold text-gray-900">₹124,580</div>
            <div className="text-xs text-green-600 mt-1">↑ 8.3% from previous period</div>
          </div>
          
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Total Orders</div>
            <div className="text-2xl font-bold text-gray-900">8,742</div>
            <div className="text-xs text-green-600 mt-1">↑ 12.5% from previous period</div>
          </div>
          
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Average Order Value</div>
            <div className="text-2xl font-bold text-gray-900">₹42.36</div>
            <div className="text-xs text-green-600 mt-1">↑ 5.2% from previous period</div>
          </div>
          
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Active Customers</div>
            <div className="text-2xl font-bold text-gray-900">3,215</div>
            <div className="text-xs text-red-600 mt-1">↓ 2.1% from previous period</div>
          </div>
        </div>

        {/* Daily Sales Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Daily Sales</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={dailySalesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="sales" 
                stroke="#EF4444" 
                strokeWidth={2}
                dot={{ fill: '#EF4444', r: 4 }}
                activeDot={{ r: 6 }}
                name="Sales ($)"
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-3 text-sm text-gray-600">
            Total Revenue: <span className="font-semibold text-gray-900">₹124,580</span> 
            <span className="text-green-600 ml-2">↑ 5.4% increase from previous period</span>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Top 5 Restaurants */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Top 5 Restaurants by Sales</h2>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={topRestaurantsData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#6B7280', fontSize: 12 }} width={100} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="sales" fill="#EF4444" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Order Source Breakdown */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Source Breakdown</h2>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={orderSourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {orderSourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              {orderSourceData.map((source, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }}></div>
                  <span className="text-sm text-gray-600">{source.name}: {source.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sales by Category Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Sales by Category</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Orders</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg. Order</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Growth</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {categoryData.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.orders.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.revenue}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.avgOrder}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`flex items-center gap-1 text-sm font-medium ${getGrowthColor(item.growth)}`}>
                        {getGrowthIcon(item.growth)}
                        {item.growth}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;