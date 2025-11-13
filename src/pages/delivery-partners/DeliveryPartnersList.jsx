// =============================================
// FILE: src/pages/delivery-partners/DeliveryPartnersList.jsx
// NOTIFICATION REMOVED FROM STATUS CHANGES
// =============================================

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Download, Star, Edit, AlertCircle } from 'lucide-react';
import { getAllDeliveryPartners, updatePartnerStatus } from '../../services/api';
import { saveAs } from 'file-saver';

const DeliveryPartnersList = () => {
  const navigate = useNavigate();
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('info');
  const [activeFilter, setActiveFilter] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [vehicleFilter, setVehicleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });
  const [pagination, setPagination] = useState({
    totalPartners: 0,
    totalPages: 1,
    currentPage: 1,
    limit: 10
  });

  useEffect(() => {
    fetchPartners();
  }, [activeFilter, currentPage, vehicleFilter, statusFilter]);

  const showAlert = (type, message) => {
    setAlert({ show: true, type, message });
    setTimeout(() => {
      setAlert({ show: false, type: '', message: '' });
    }, 3000);
  };

  const fetchPartners = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: pagination.limit,
        status:
          activeFilter !== 'All'
            ? activeFilter
            : statusFilter !== 'All'
            ? statusFilter
            : undefined,
        vehicleType: vehicleFilter !== 'All' ? vehicleFilter : undefined,
        search: searchTerm || undefined
      };

      const response = await getAllDeliveryPartners(params);
      const data =
        response?.data?.data ||
        response?.data ||
        { partners: [], pagination: { totalPartners: 0, totalPages: 1, currentPage: 1 } };

      const backendPartners = data.partners || [];
      const transformedPartners = backendPartners.map((p) => ({
        id: p.id,
        name: p.fullName || p.name || '-',
        email: p.email || '-',
        phone: p.mobile || '-',
        vehicleType: p.vehicleType || 'N/A',
        registrationDate: new Date(p.registrationDate || p.createdAt).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        }),
        rating: p.rating || 'N/A',
        status: p.status || 'inactive'
      }));

      setPartners(transformedPartners);
      setPagination(
        data.pagination || {
          totalPartners: transformedPartners.length,
          totalPages: 1,
          currentPage: 1,
          limit: 10
        }
      );
    } catch (error) {
      console.error('Error fetching partners:', error);
      showAlert('error', 'Failed to fetch delivery partners');
      setPartners([]);
      setPagination({ totalPartners: 0, totalPages: 1, currentPage: 1, limit: 10 });
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      setCurrentPage(1);
      fetchPartners();
    }
  };

  // ✅ NOTIFICATION REMOVED - Silent status change
  const handleStatusChange = async (partnerId, currentStatus, partnerName) => {
    try {
      let newStatus;

      switch (currentStatus.toLowerCase()) {
        case 'pending':
          newStatus = 'active';
          break;
        case 'active':
          newStatus = 'blocked';
          break;
        case 'blocked':
          newStatus = 'active';
          break;
        case 'inactive':
          newStatus = 'active';
          break;
        default:
          newStatus = 'inactive';
          break;
      }

      await updatePartnerStatus(partnerId, newStatus);
      // ✅ No notification shown
      fetchPartners();
    } catch (error) {
      console.error('Error updating status:', error);
      showAlert('error', error.response?.data?.message || 'Failed to update status');
    }
  };

  const exportCSV = () => {
    if (partners.length === 0) {
      showAlert('error', 'No data to export');
      return;
    }
    const headers = ['Name', 'Email', 'Phone', 'Vehicle', 'Status', 'Rating', 'Registration Date'];
    const rows = partners.map((p) => [
      p.name,
      p.email,
      p.phone,
      p.vehicleType,
      p.status,
      p.rating,
      p.registrationDate
    ]);
    const csvContent = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'delivery-partners.csv');
    showAlert('success', 'Data exported successfully!');
  };

  const mainTabs = [
    { label: 'Delivery Partner Info', value: 'info' },
    { label: 'Referral', value: 'referral' }
  ];

  const filterTabs = [
    { label: 'Pending Approval', value: 'pending', color: 'bg-yellow-50 text-yellow-600' },
    { label: 'Active Partners', value: 'active', color: 'bg-green-50 text-green-600' },
    { label: 'Blocked Partners', value: 'blocked', color: 'bg-red-50 text-red-600' },
    { label: 'Inactive Partners', value: 'inactive', color: 'bg-gray-50 text-gray-600' }
  ];

  const getVehicleIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'bike':
        return '🏍️';
      case 'scooter':
        return '🛵';
      default:
        return '🚗';
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      active: { label: 'Active', color: 'bg-green-100 text-green-800' },
      pending: { label: 'Pending Review', color: 'bg-yellow-100 text-yellow-800' },
      inactive: { label: 'Inactive', color: 'bg-gray-100 text-gray-800' },
      blocked: { label: 'Blocked', color: 'bg-red-100 text-red-800' }
    };
    const info = statusMap[status?.toLowerCase()] || statusMap.inactive;
    return (
      <span className={`px-3 py-1 rounded text-xs font-medium ${info.color}`}>{info.label}</span>
    );
  };

  const getActionButton = (partner) => {
    const status = partner.status?.toLowerCase();
    
    if (status === 'pending') {
      return (
        <button
          onClick={() => handleStatusChange(partner.id, status, partner.name)}
          className="px-3 py-1 rounded text-sm font-medium bg-green-500 text-white hover:bg-green-600 transition"
        >
          Approve
        </button>
      );
    }
    
    if (status === 'active') {
      return (
        <button
          onClick={() => handleStatusChange(partner.id, status, partner.name)}
          className="px-3 py-1 rounded text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition"
        >
          Block
        </button>
      );
    }
    
    if (status === 'blocked') {
      return (
        <button
          onClick={() => handleStatusChange(partner.id, status, partner.name)}
          className="px-3 py-1 rounded text-sm font-medium bg-blue-500 text-white hover:bg-blue-600 transition"
        >
          Unblock
        </button>
      );
    }
    
    if (status === 'inactive') {
      return (
        <button
          onClick={() => handleStatusChange(partner.id, status, partner.name)}
          className="px-3 py-1 rounded text-sm font-medium bg-green-500 text-white hover:bg-green-600 transition"
        >
          Activate
        </button>
      );
    }
    
    return null;
  };

  return (
    <div className="p-6">
      {/* Alert Notification - Only for errors and export */}
      {alert.show && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg flex items-center space-x-3 ${
          alert.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`}>
          <AlertCircle size={20} />
          <span className="font-medium">{alert.message}</span>
        </div>
      )}

      <h1 className="text-3xl font-bold mb-6">Delivery Partner Management</h1>

      <div className="bg-white rounded-lg shadow">
        {/* Main Tabs */}
        <div className="border-b px-6 py-4 flex items-center space-x-2">
          {mainTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-4 py-2 font-medium ${
                activeTab === tab.value
                  ? 'text-red-500 border-b-2 border-red-500'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Filter Tabs */}
          <div className="flex space-x-2 mb-6 text-sm">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => {
                  setActiveFilter(tab.value);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  activeFilter === tab.value
                    ? tab.color
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search + Filters */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search by name or ID"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleSearch}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <select
              value={vehicleFilter}
              onChange={(e) => {
                setVehicleFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="All">Vehicle Type: All</option>
              <option value="Bike">Bike</option>
              <option value="Scooter">Scooter</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="All">Status: All</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
              <option value="blocked">Blocked</option>
            </select>
            <button
              onClick={exportCSV}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 flex items-center space-x-2 transition"
            >
              <Download size={16} />
              <span>Export Data</span>
            </button>
          </div>

          {/* Table */}
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-red-500"></div>
              <p className="mt-4 text-gray-600">Loading...</p>
            </div>
          ) : partners.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No delivery partners found</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Partner Name
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Contact
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Vehicle
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Registration
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Rating
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {partners.map((p) => (
                      <tr key={p.id} className="hover:bg-gray-50 transition">
                        <td className="px-4 py-4 font-medium text-gray-900">{p.name}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{p.email}</td>
                        <td className="px-4 py-4 text-sm">
                          <span className="mr-1">{getVehicleIcon(p.vehicleType)}</span>
                          {p.vehicleType}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">{p.registrationDate}</td>
                        <td className="px-4 py-4">
                          {p.rating !== 'N/A' ? (
                            <div className="flex items-center text-yellow-500">
                              <Star size={16} fill="currentColor" />
                              <span className="ml-1 text-sm font-medium">{p.rating}</span>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-400">N/A</span>
                          )}
                        </td>
                        <td className="px-4 py-4">{getStatusBadge(p.status)}</td>
                        <td className="px-4 py-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => navigate(`/delivery-partners/${p.id}`)}
                              className="text-red-500 hover:text-red-700 text-sm font-medium transition"
                            >
                              View Details
                            </button>

                            {getActionButton(p)}

                            <button 
                              className="text-gray-400 hover:text-gray-600 transition"
                              onClick={() => navigate(`/delivery-partners/${p.id}/edit`)}
                            >
                              <Edit size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Numbered Pagination */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t">
                <p className="text-sm text-gray-600">
                  {(currentPage - 1) * pagination.limit + 1}–
                  {Math.min(currentPage * pagination.limit, pagination.totalPartners)} of{' '}
                  {pagination.totalPartners} partners
                </p>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Prev
                  </button>

                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 border rounded transition ${
                        currentPage === page 
                          ? 'bg-red-500 text-white border-red-500' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(pagination.totalPages, p + 1))}
                    disabled={currentPage === pagination.totalPages}
                    className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeliveryPartnersList;