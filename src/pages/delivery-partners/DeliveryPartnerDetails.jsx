// DeliveryPartnerDetails.jsx - NOTIFICATION REMOVED

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { getDeliveryPartnerById, updatePartnerStatus } from '../../services/api';

const DeliveryPartnerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [partner, setPartner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchPartnerDetails();
  }, [id]);

  const showAlert = (type, message) => {
    setAlert({ show: true, type, message });
    setTimeout(() => {
      setAlert({ show: false, type: '', message: '' });
    }, 3000);
  };

  const fetchPartnerDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await getDeliveryPartnerById(id);
      
      if (response.data.success) {
        setPartner(response.data.data);
      } else {
        setError(response.data.message || 'Failed to fetch partner details');
      }
    } catch (error) {
      console.error('Error fetching partner:', error);
      setError(error.response?.data?.message || 'Failed to fetch partner details');
    } finally {
      setLoading(false);
    }
  };

  // ✅ NOTIFICATION REMOVED - Silent status change
  const handleStatusChange = async (newStatus) => {
    try {
      setActionLoading(true);
      
      await updatePartnerStatus(id, newStatus);
      
      // ✅ No notification shown
      
      // Refresh partner details after status change
      await fetchPartnerDetails();
      
    } catch (error) {
      console.error('Error updating status:', error);
      showAlert('error', error.response?.data?.message || 'Failed to update status');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading partner details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <button 
          onClick={() => navigate('/delivery-partners')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ChevronLeft size={20} />
          <span>Back</span>
        </button>
        <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg flex items-center space-x-2">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  if (!partner) {
    return (
      <div className="p-6">
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-lg">
          Partner not found
        </div>
      </div>
    );
  }

  const { personalInfo, vehicleInfo, payoutBankDetails, workAndAttendance, documents } = partner;
  const currentStatus = personalInfo?.status?.toLowerCase();

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Alert Notification - Only for errors */}
      {alert.show && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg flex items-center space-x-3 ${
          alert.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`} style={{ animation: 'slideIn 0.3s ease-out' }}>
          {alert.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          <span className="font-medium">{alert.message}</span>
        </div>
      )}

      {/* Back Button */}
      <button 
        onClick={() => navigate('/delivery-partners')}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-4 transition"
      >
        <ChevronLeft size={20} />
        <span className="ml-1">Back to Partners</span>
      </button>

      {/* Partner Header */}
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Delivery Partner Details
      </h1>

      {/* Profile Card */}
      <div className="bg-white rounded-lg shadow mb-6 p-6 flex items-start space-x-6">
        <div className="flex-shrink-0">
          {personalInfo.profilePhoto ? (
            <img 
              src={personalInfo.profilePhoto} 
              alt={personalInfo.fullName}
              className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
            />
          ) : (
            <div className="w-24 h-24 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {personalInfo.fullName.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-1 text-gray-800">{personalInfo.fullName}</h2>
          <p className="text-gray-500 text-sm mb-3">Partner Code: {partner.partnerCode}</p>
          
          <div className="flex items-center space-x-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              currentStatus === 'active' ? 'bg-green-100 text-green-800' :
              currentStatus === 'on-duty' ? 'bg-blue-100 text-blue-800' :
              currentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
              currentStatus === 'blocked' ? 'bg-red-100 text-red-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {personalInfo.status.charAt(0).toUpperCase() + personalInfo.status.slice(1)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">Personal Information</h3>
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 mb-1">Full Name</p>
                <p className="font-medium text-gray-800">{personalInfo.fullName}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Gender</p>
                <p className="font-medium text-gray-800">{personalInfo.gender || 'N/A'}</p>
              </div>
            </div>

            <div>
              <p className="text-gray-500 mb-1">Email</p>
              <p className="font-medium text-red-600">{personalInfo.email}</p>
            </div>

            <div>
              <p className="text-gray-500 mb-1">Mobile Number</p>
              <p className="font-medium text-gray-800">{personalInfo.mobile}</p>
            </div>

            <div>
              <p className="text-gray-500 mb-1">Date of Birth</p>
              <p className="font-medium text-gray-800">
                {personalInfo.dob ? new Date(personalInfo.dob).toLocaleDateString('en-IN') : 'N/A'}
              </p>
            </div>

            <div>
              <p className="text-gray-500 mb-1">Address</p>
              <p className="font-medium text-gray-800">{personalInfo.address}</p>
            </div>

            <div>
              <p className="text-gray-500 mb-1">Emergency Contact</p>
              <p className="font-medium text-gray-800">
                {personalInfo.emergencyContact?.name || 'N/A'} 
                {personalInfo.emergencyContact?.mobile && ` - ${personalInfo.emergencyContact.mobile}`}
              </p>
            </div>

            <div>
              <p className="text-gray-500 mb-1">Joined Date</p>
              <p className="font-medium text-gray-800">
                {new Date(personalInfo.joinedDate).toLocaleDateString('en-IN')}
              </p>
            </div>
          </div>
        </div>

        {/* Attendance Summary */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">
            Work & Attendance (Current Month)
          </h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-green-50 rounded-lg text-center border border-green-100">
              <p className="text-3xl font-bold text-green-600">
                {workAndAttendance.daysPresent}
              </p>
              <p className="text-sm text-gray-600 mt-1">Days Present</p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg text-center border border-red-100">
              <p className="text-3xl font-bold text-red-600">
                {workAndAttendance.daysAbsent}
              </p>
              <p className="text-sm text-gray-600 mt-1">Days Absent</p>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <p className="text-gray-500 mb-1">Work Type</p>
              <p className="font-medium text-gray-800">{workAndAttendance.workType || 'N/A'}</p>
            </div>

            <div>
              <p className="text-gray-500 mb-1">Break Time</p>
              <p className="font-medium text-gray-800">{workAndAttendance.breakTime}</p>
            </div>
          </div>

          <button 
            onClick={() => navigate(`/delivery-partners/${id}/attendance`)}
            className="mt-4 w-full text-red-500 text-sm hover:bg-red-50 py-2 rounded-md transition border border-red-200"
          >
            View Full Attendance Log →
          </button>
        </div>

        {/* Vehicle Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">Vehicle Information</h3>
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 mb-1">Vehicle Type</p>
                <p className="font-medium text-gray-800">{vehicleInfo.vehicleType || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Vehicle Model</p>
                <p className="font-medium text-gray-800">{vehicleInfo.vehicleModel || 'N/A'}</p>
              </div>
            </div>

            <div>
              <p className="text-gray-500 mb-1">License Plate Number</p>
              <p className="font-medium text-gray-800">{vehicleInfo.licensePlate || 'N/A'}</p>
            </div>

            <div>
              <p className="text-gray-500 mb-1">Vehicle RC</p>
              {vehicleInfo.rcFile ? (
                <a 
                  href={vehicleInfo.rcFile} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-red-500 hover:underline font-medium inline-block"
                >
                  View RC Document →
                </a>
              ) : (
                <p className="text-gray-400 font-medium">Not uploaded</p>
              )}
            </div>

            <div>
              <p className="text-gray-500 mb-1">Driving License</p>
              {vehicleInfo.dlFile ? (
                <a 
                  href={vehicleInfo.dlFile} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-red-500 hover:underline font-medium inline-block"
                >
                  View DL Document →
                </a>
              ) : (
                <p className="text-gray-400 font-medium">Not uploaded</p>
              )}
            </div>
          </div>
        </div>

        {/* Payout & Bank Details */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">Payout & Bank Details</h3>
          <div className="space-y-4 text-sm">
            <div>
              <p className="text-gray-500 mb-1">Bank Name</p>
              <p className="font-medium text-gray-800">{payoutBankDetails.bankName || 'N/A'}</p>
            </div>

            <div>
              <p className="text-gray-500 mb-1">Account Number</p>
              <p className="font-medium text-gray-800">
                {payoutBankDetails.accountNumber 
                  ? `XXXX-XXXX-${payoutBankDetails.accountNumber.slice(-4)}` 
                  : 'N/A'}
              </p>
            </div>

            <div>
              <p className="text-gray-500 mb-1">IFSC Code</p>
              <p className="font-medium text-gray-800">{payoutBankDetails.ifsc || 'N/A'}</p>
            </div>

            <div>
              <p className="text-gray-500 mb-1">ID Proof</p>
              {payoutBankDetails.idProofFile ? (
                <a 
                  href={payoutBankDetails.idProofFile} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-red-500 hover:underline font-medium inline-block"
                >
                  View ID Proof →
                </a>
              ) : (
                <p className="text-gray-400 font-medium">Not uploaded</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Documents Section */}
      {documents && documents.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6 mt-6">
          <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">Uploaded Documents</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {documents.map((doc, index) => (
              <div key={index} className="border rounded-lg p-4 hover:shadow-md transition">
                <p className="font-medium text-gray-800 mb-2">{doc.name}</p>
                <p className={`text-sm mb-2 ${
                  doc.status === 'Uploaded' ? 'text-green-600' : 'text-yellow-600'
                }`}>
                  Status: {doc.status}
                </p>
                {doc.file && (
                  <a 
                    href={doc.file} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-red-500 text-sm hover:underline"
                  >
                    View Document →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between items-center mt-6 bg-white rounded-lg shadow p-4">
        <button 
          onClick={() => {
            if (window.confirm('Are you sure you want to delete this partner? This cannot be undone.')) {
              console.log('Delete partner:', id);
              // Add delete API call here if needed
            }
          }}
          disabled={actionLoading}
          className="text-red-500 hover:text-red-700 font-medium transition disabled:opacity-50"
        >
          Delete Partner Account
        </button>
        
        <div className="flex items-center space-x-3">
          {/* Conditional buttons based on current status */}
          {currentStatus === 'pending' && (
            <button 
              onClick={() => handleStatusChange('active')}
              disabled={actionLoading}
              className="px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {actionLoading ? 'Processing...' : 'Approve Partner'}
            </button>
          )}
          
          {currentStatus === 'active' && (
            <button 
              onClick={() => handleStatusChange('blocked')}
              disabled={actionLoading}
              className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {actionLoading ? 'Processing...' : 'Block Partner'}
            </button>
          )}
          
          {currentStatus === 'blocked' && (
            <button 
              onClick={() => handleStatusChange('active')}
              disabled={actionLoading}
              className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {actionLoading ? 'Processing...' : 'Unblock Partner'}
            </button>
          )}
          
          {currentStatus === 'inactive' && (
            <button 
              onClick={() => handleStatusChange('active')}
              disabled={actionLoading}
              className="px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {actionLoading ? 'Processing...' : 'Activate Partner'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeliveryPartnerDetails;