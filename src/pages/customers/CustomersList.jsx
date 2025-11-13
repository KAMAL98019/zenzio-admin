import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Download, Eye, UserX, UserCheck, ExternalLink } from 'lucide-react';
import { getAllCustomers, updateCustomerStatus, getCustomerById } from '../../services/api';
import { saveAs } from 'file-saver';

const CustomersList = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, [statusFilter, currentPage, sortBy, startDate, endDate]);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const params = {
        status: statusFilter !== 'All' ? statusFilter.toLowerCase() : undefined,
        page: currentPage,
        search: searchTerm,
        sortBy,
      };

      // Add date range if selected
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const response = await getAllCustomers(params);

      const data = response.data.data || {};
      setCustomers(data.customers || []);
      setPagination(data.pagination || {});
    } catch (error) {
      console.error('Error fetching customers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = async (customerId, currentStatus) => {
    try {
      const newStatus = currentStatus === 'active' ? 'blocked' : 'active';
      await updateCustomerStatus(customerId, newStatus);
      fetchCustomers();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleExport = async () => {
    if (!customers.length) return;
    
    try {
      // Fetch full details for all customers
      const detailedCustomers = await Promise.all(
        customers.map(async (customer) => {
          try {
            const response = await getCustomerById(customer.id);
            return response.data.data;
          } catch (error) {
            console.error(`Error fetching details for ${customer.id}:`, error);
            return null;
          }
        })
      );

      // Create comprehensive CSV with full customer details
      const csvContent = [
        [
          'Name',
          'User ID',
          'Email',
          'Phone',
          'Birthday',
          'Anniversary',
          'Status',
          'Registration Date',
          'Total Orders',
          'Total Spent',
          'Last Order Date',
          'Average Rating',
          'Total Reviews',
          'Saved Addresses',
          'Payment Methods'
        ],
        ...detailedCustomers
          .filter(c => c !== null)
          .map((c) => [
            c.personalInfo.name,
            c.personalInfo.customerId || c.personalInfo.id,
            c.personalInfo.email,
            c.personalInfo.mobile,
            c.personalInfo.birthday ? new Date(c.personalInfo.birthday).toLocaleDateString() : 'N/A',
            c.personalInfo.anniversary ? new Date(c.personalInfo.anniversary).toLocaleDateString() : 'N/A',
            c.personalInfo.status,
            new Date(c.personalInfo.memberSince).toLocaleDateString(),
            c.accountActivity.orderSummary.totalOrders,
            c.accountActivity.orderSummary.totalSpent,
            c.accountActivity.orderSummary.lastOrderDate 
              ? new Date(c.accountActivity.orderSummary.lastOrderDate).toLocaleDateString() 
              : 'N/A',
            c.reviewsAndFeedback.averageRating,
            c.reviewsAndFeedback.totalReviews,
            c.savedAddresses.length,
            (c.paymentMethods || []).join('; ')
          ])
      ]
        .map((e) => e.map(val => `"${val}"`).join(','))
        .join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const timestamp = new Date().toISOString().split('T')[0];
      saveAs(blob, `customers-detailed-${timestamp}.csv`);
    } catch (error) {
      console.error('Error exporting customers:', error);
      alert('Failed to export customers. Please try again.');
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <h1 className="text-2xl font-semibold mb-6 text-gray-900">User Management</h1>

      {/* Main Container */}
      <div className="bg-white rounded-lg shadow-sm">
        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex px-6">
            <button className="px-4 py-3 text-sm font-medium text-red-500 border-b-2 border-red-500 -mb-px">
              Used Information
            </button>
            <button className="px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900">
              Refund
            </button>
            <div className="ml-auto flex items-center py-3">
              <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="p-6 space-y-4">
          {/* Search and Filters Row */}
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search users by name or ID"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && fetchCustomers()}
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 text-sm border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-red-500"
            >
              <option>Status: All</option>
              <option value="Active">Active</option>
              <option value="Blocked">Blocked</option>
            </select>

            <div className="relative">
              <button 
                onClick={() => setShowDatePicker(!showDatePicker)}
                className="px-4 py-2 text-sm border border-gray-300 rounded bg-white text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                {startDate || endDate ? '📅 Date Selected' : 'Registration Date'}
              </button>
              
              {showDatePicker && (
                <div className="absolute top-full mt-2 left-0 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-10 w-72">
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-red-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        End Date
                      </label>
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-red-500"
                      />
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => {
                          setStartDate('');
                          setEndDate('');
                          setShowDatePicker(false);
                        }}
                        className="flex-1 px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50"
                      >
                        Clear
                      </button>
                      <button
                        onClick={() => {
                          setShowDatePicker(false);
                          fetchCustomers();
                        }}
                        className="flex-1 px-3 py-1.5 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 text-sm border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-red-500"
            >
              <option value="">Sort By</option>
              <option value="createdAt_asc">Registration Date ↑</option>
              <option value="createdAt_desc">Registration Date ↓</option>
              <option value="name_asc">Name A-Z</option>
              <option value="name_desc">Name Z-A</option>
            </select>

            <button
              onClick={handleExport}
              className="px-4 py-2 text-sm border border-gray-300 rounded bg-white hover:bg-gray-50 flex items-center gap-2"
            >
              <Download size={16} />
              <span>Export</span>
            </button>
          </div>

          {/* Table */}
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
            </div>
          ) : customers.length === 0 ? (
            <div className="text-center py-12 text-gray-500">No customers found.</div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        USER NAME
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        USER ID
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        CONTACT INFO
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        REGISTRATION DATE
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        STATUS
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ACTIONS
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {customers.map((customer) => (
                      <tr key={customer.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4 text-sm font-medium text-gray-900">
                          {customer.name}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-400">
                          {customer.customerId || 'N/A'}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          <div>{customer.email}</div>
                          <div className="text-gray-500">{customer.mobile}</div>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {new Date(customer.createdAt).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-block px-3 py-1 text-xs font-medium rounded ${
                              customer.status === 'active'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm">
                          <div className="flex items-center gap-4">
                            <button
                              onClick={() => navigate(`/customers/${customer.id}`)}
                              className="flex items-center gap-1 text-red-500 hover:text-red-700"
                            >
                              <Eye size={16} />
                              <span>View</span>
                            </button>
                            <button
                              onClick={() => handleStatusToggle(customer.id, customer.status)}
                              className={`flex items-center gap-1 ${
                                customer.status === 'active'
                                  ? 'text-red-500 hover:text-red-700'
                                  : 'text-red-500 hover:text-red-700'
                              }`}
                            >
                              {customer.status === 'active' ? (
                                <>
                                  <UserX size={16} />
                                  <span>Block</span>
                                </>
                              ) : (
                                <>
                                  <UserCheck size={16} />
                                  <span>Unblock</span>
                                </>
                              )}
                            </button>
                            <button className="text-gray-400 hover:text-gray-600">
                              <ExternalLink size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  Showing 1 to 8 of {pagination.totalCustomers || 24} results
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
                  >
                    &lt; Previous
                  </button>
                  <button
                    className={`px-3 py-1 text-sm rounded ${
                      currentPage === 1
                        ? 'bg-red-500 text-white'
                        : 'border border-gray-300 hover:bg-gray-50'
                    }`}
                    onClick={() => setCurrentPage(1)}
                  >
                    1
                  </button>
                  <button
                    className={`px-3 py-1 text-sm rounded ${
                      currentPage === 2
                        ? 'bg-red-500 text-white'
                        : 'border border-gray-300 hover:bg-gray-50'
                    }`}
                    onClick={() => setCurrentPage(2)}
                  >
                    2
                  </button>
                  <button
                    className={`px-3 py-1 text-sm rounded ${
                      currentPage === 3
                        ? 'bg-red-500 text-white'
                        : 'border border-gray-300 hover:bg-gray-50'
                    }`}
                    onClick={() => setCurrentPage(3)}
                  >
                    3
                  </button>
                  <button
                    onClick={() =>
                      setCurrentPage((p) => Math.min(pagination.totalPages || 1, p + 1))
                    }
                    disabled={currentPage === pagination.totalPages}
                    className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
                  >
                    Next &gt;
                  </button>
                  <span className="text-sm text-gray-600 ml-2">Show</span>
                  <select className="px-2 py-1 text-sm border border-gray-300 rounded">
                    <option>10</option>
                    <option>25</option>
                    <option>50</option>
                  </select>
                  <span className="text-sm text-gray-600">entries</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomersList;