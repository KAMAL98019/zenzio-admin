// =============================================
// FILE: src/pages/delivery-partners/AttendanceLog.jsx
// =============================================
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, Calendar, List, AlertCircle } from 'lucide-react';
import { getPartnerAttendance, downloadAttendanceReport } from '../../services/api';

const AttendanceLog = () => {
  const { partnerId } = useParams();
  const navigate = useNavigate();
  const [attendance, setAttendance] = useState([]);
  const [partnerName, setPartnerName] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('this-month');
  const [summary, setSummary] = useState({ 
    totalDaysPresent: 0, 
    totalDaysAbsent: 0, 
    lateCheckIns: 0 
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'calendar'

  useEffect(() => {
    fetchAttendance();
  }, [partnerId, selectedPeriod]);

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await getPartnerAttendance(partnerId, { period: selectedPeriod });
      
      if (response.data.success) {
        const data = response.data.data;
        setAttendance(data.attendance || []);
        setSummary(data.summary || { totalDaysPresent: 0, totalDaysAbsent: 0, lateCheckIns: 0 });
        setPartnerName(data.partner?.name || 'Partner');
      } else {
        setError(response.data.message || 'Failed to fetch attendance');
      }
    } catch (error) {
      console.error('Error fetching attendance:', error);
      setError(error.response?.data?.message || 'Failed to fetch attendance log');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      // Get date range based on period
      const now = new Date();
      let startDate, endDate;

      if (selectedPeriod === 'this-month') {
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      } else if (selectedPeriod === 'last-month') {
        startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        endDate = new Date(now.getFullYear(), now.getMonth(), 0);
      } else if (selectedPeriod === 'last-quarter') {
        const quarterStartMonth = Math.floor(now.getMonth() / 3) * 3 - 3;
        startDate = new Date(now.getFullYear(), quarterStartMonth, 1);
        endDate = new Date(now.getFullYear(), quarterStartMonth + 3, 0);
      }

      const formattedStartDate = startDate.toISOString().split('T')[0];
      const formattedEndDate = endDate.toISOString().split('T')[0];

      const response = await downloadAttendanceReport(partnerId, {
        startDate: formattedStartDate,
        endDate: formattedEndDate
      });

      // Create blob and download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `attendance_${partnerName}_${formattedStartDate}_${formattedEndDate}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading attendance report:', error);
      alert('Failed to download attendance report');
    }
  };

  const periodOptions = [
    { value: 'this-month', label: 'This Month' },
    { value: 'last-month', label: 'Last Month' },
    { value: 'last-quarter', label: 'Last Quarter' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading attendance log...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <button 
          onClick={() => navigate(`/delivery-partners/${partnerId}`)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ChevronLeft size={20} />
          <span>Back to Partner Details</span>
        </button>
        <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg flex items-center space-x-2">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <button 
        onClick={() => navigate(`/delivery-partners/${partnerId}`)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
      >
        <ChevronLeft size={20} />
        <span className="ml-1">Back to Partner Details</span>
      </button>

      <div className="bg-white rounded-lg shadow p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Attendance Log</h1>
            <p className="text-gray-600 text-sm mt-1">{partnerName}</p>
          </div>
          <button 
            onClick={handleDownload}
            className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 flex items-center space-x-2"
          >
            <Download size={16} />
            <span>Download Report</span>
          </button>
        </div>

        {/* Period Filter & View Toggle */}
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div className="flex space-x-2">
            {periodOptions.map(period => (
              <button
                key={period.value}
                onClick={() => setSelectedPeriod(period.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  selectedPeriod === period.value
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setViewMode('calendar')}
              className={`px-4 py-2 border rounded-md flex items-center space-x-2 ${
                viewMode === 'calendar' ? 'bg-gray-100' : 'hover:bg-gray-50'
              }`}
            >
              <Calendar size={16} />
              <span>Calendar</span>
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 border rounded-md flex items-center space-x-2 ${
                viewMode === 'list' ? 'bg-gray-100' : 'hover:bg-gray-50'
              }`}
            >
              <List size={16} />
              <span>List</span>
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center p-6 bg-green-50 rounded-lg border border-green-100">
            <p className="text-4xl font-bold text-green-600">{summary.totalDaysPresent}</p>
            <p className="text-sm text-gray-600 mt-2">Days Present</p>
          </div>
          <div className="text-center p-6 bg-yellow-50 rounded-lg border border-yellow-100">
            <p className="text-4xl font-bold text-yellow-600">{summary.lateCheckIns}</p>
            <p className="text-sm text-gray-600 mt-2">Late Check-Ins</p>
          </div>
          <div className="text-center p-6 bg-red-50 rounded-lg border border-red-100">
            <p className="text-4xl font-bold text-red-600">{summary.totalDaysAbsent}</p>
            <p className="text-sm text-gray-600 mt-2">Days Absent</p>
          </div>
        </div>

        {/* Attendance List/Calendar */}
        {attendance.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No attendance records found for this period</p>
          </div>
        ) : (
          <div className="space-y-3">
            {attendance.map((day, idx) => (
              <div 
                key={idx} 
                className="border rounded-lg p-4 hover:shadow-md transition flex justify-between items-center"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">
                    {new Date(day.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </p>
                  <div className="flex items-center space-x-6 mt-2 text-sm text-gray-600">
                    <div>
                      <span className="text-gray-500">Check-In:</span>
                      <span className="ml-2 font-medium text-gray-800">
                        {day.checkIn 
                          ? new Date(day.checkIn).toLocaleTimeString('en-US', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            }) 
                          : 'N/A'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Check-Out:</span>
                      <span className="ml-2 font-medium text-gray-800">
                        {day.checkOut 
                          ? new Date(day.checkOut).toLocaleTimeString('en-US', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            }) 
                          : 'N/A'}
                      </span>
                    </div>
                    {day.photo && (
                      <a 
                        href={day.photo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline text-sm"
                      >
                        View Photo
                      </a>
                    )}
                  </div>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                  day.status === 'present' ? 'bg-green-100 text-green-800' :
                  day.status === 'absent' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {day.status.charAt(0).toUpperCase() + day.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceLog;