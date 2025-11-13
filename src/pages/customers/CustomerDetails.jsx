import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, Mail, Phone, Trash2 } from "lucide-react";
import { getCustomerById, updateCustomerStatus } from "../../services/api";

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

const CustomerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusUpdating, setStatusUpdating] = useState(false);

  useEffect(() => {
    fetchCustomerDetails();
  }, [id]);

  const fetchCustomerDetails = async () => {
    try {
      setLoading(true);
      const response = await getCustomerById(id);
      console.log("✅ Customer Data:", response.data);
      setCustomer(response.data.data);
    } catch (error) {
      console.error("❌ Error fetching customer:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = async () => {
    if (!customer) return;
    try {
      setStatusUpdating(true);
      const newStatus = customer.personalInfo.status === "active" ? "blocked" : "active";
      await updateCustomerStatus(customer.personalInfo.id, newStatus);
      await fetchCustomerDetails();
    } catch (error) {
      console.error("❌ Error updating status:", error);
    } finally {
      setStatusUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-700">Customer not found</h2>
          <button
            onClick={() => navigate("/customers")}
            className="mt-4 text-red-500 hover:underline"
          >
            Back to Customers
          </button>
        </div>
      </div>
    );
  }

  const { personalInfo, accountActivity, reviewsAndFeedback, savedAddresses, paymentMethods } = customer;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <button
          onClick={() => navigate("/customers")}
          className="flex items-center text-gray-700 hover:text-gray-900"
        >
          <ChevronLeft size={20} />
          <span className="ml-1 text-base font-medium">Customer Details</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-1">
            {/* Profile Card */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex flex-col items-center text-center">
                {/* Profile Image */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center mb-4 overflow-hidden">
                  {personalInfo.profilePhoto ? (
                    <img
                      src={personalInfo.profilePhoto}
                      alt={personalInfo.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-white text-2xl font-bold">
                      {personalInfo.name?.charAt(0)?.toUpperCase()}
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-semibold text-gray-900">{personalInfo.name}</h2>
                <span
                  className={`mt-2 px-3 py-1 text-xs font-medium rounded ${
                    personalInfo.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {personalInfo.status === "active" ? "Active" : "Blocked"}
                </span>
                <p className="text-xs text-gray-500 mt-2">
                  Member since: {formatDate(personalInfo.memberSince)}
                </p>
              </div>
            </div>

            {/* Personal Information */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Personal Information</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Mail className="text-red-500 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Email</p>
                    <p className="text-sm text-gray-900 break-all">{personalInfo.email}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="text-red-500 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 mb-1">Phone</p>
                    <p className="text-sm text-gray-900">{personalInfo.mobile}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Date of Birth</p>
                  <p className="text-sm text-gray-900">
                    {personalInfo.birthday ? formatDate(personalInfo.birthday) : "Not provided"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Gender</p>
                  <p className="text-sm text-gray-900">{personalInfo.gender || "Not specified"}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Anniversary</p>
                  <p className="text-sm text-gray-900">
                    {personalInfo.anniversary ? formatDate(personalInfo.anniversary) : "Not provided"}
                  </p>
                </div>
              </div>
            </div>

            {/* Saved Addresses */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Saved Addresses</h3>
              <div className="space-y-4">
                {savedAddresses && savedAddresses.length > 0 ? (
                  savedAddresses.map((addr) => (
                    <div key={addr.id}>
                      <p className="text-xs font-medium text-gray-900 mb-1">{addr.type}</p>
                      <p className="text-xs text-gray-600 leading-relaxed">{addr.fullAddress}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500">No saved addresses</p>
                )}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Payment Methods</h3>
              <div className="space-y-2">
                {paymentMethods && paymentMethods.length > 0 ? (
                  paymentMethods.map((method, idx) => (
                    <div key={idx} className="flex items-start text-xs text-gray-600">
                      <span className="mr-2 text-base">
                        {method.includes('Card') || method.includes('CARD') ? '💳' : 
                         method.includes('UPI') ? '📱' : '💵'}
                      </span>
                      <span>{method}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500">No payment methods saved</p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <div className="flex gap-3">
                <button
                  onClick={handleStatusToggle}
                  disabled={statusUpdating}
                  className={`flex-1 px-4 py-2 text-sm font-medium rounded transition-colors ${
                    personalInfo.status === "active"
                      ? "bg-red-500 text-white hover:bg-red-600"
                      : "bg-green-500 text-white hover:bg-green-600"
                  } ${statusUpdating ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {personalInfo.status === "active" ? "Block Customer" : "Unblock Customer"}
                </button>
                <button className="flex-1 px-4 py-2 border border-red-500 text-red-500 text-sm font-medium rounded hover:bg-red-50 transition-colors">
                  Issue Refund
                </button>
              </div>
              <button className="w-full px-4 py-2 text-red-500 text-sm font-medium hover:bg-red-50 rounded transition-colors flex items-center justify-center gap-2">
                <Trash2 size={16} />
                Delete Customer Account
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            {/* Account Activity */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Account Activity</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Order Summary */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-4">Order Summary</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Orders:</span>
                      <span className="font-medium text-gray-900">
                        {accountActivity.orderSummary.totalOrders}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Last Order Date:</span>
                      <span className="font-medium text-gray-900">
                        {accountActivity.orderSummary.lastOrderDate
                          ? formatDate(accountActivity.orderSummary.lastOrderDate)
                          : "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Spent:</span>
                      <span className="font-medium text-gray-900">
                        ₹{accountActivity.orderSummary.totalSpent.toLocaleString()}
                      </span>
                    </div>
                  
                  </div>
                </div>

                {/* Booking Summary */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-4">Booking Summary</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Dining Bookings:</span>
                      <span className="font-medium text-gray-900">
                        {accountActivity.totalBookings || 0}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Last Booking Date:</span>
                      <span className="font-medium text-gray-900">N/A</span>
                    </div>
                   
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews & Feedback */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Reviews & Feedback</h3>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex text-yellow-400 text-lg">
                  {"★".repeat(Math.floor(reviewsAndFeedback.averageRating))}
                  {"☆".repeat(5 - Math.floor(reviewsAndFeedback.averageRating))}
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {reviewsAndFeedback.averageRating}/5
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Number of Reviews: {reviewsAndFeedback.totalReviews} reviews
              </p>

              {reviewsAndFeedback.recentReviews && reviewsAndFeedback.recentReviews.length > 0 ? (
                <div className="space-y-3">
                  {reviewsAndFeedback.recentReviews.slice(0, 2).map((review, idx) => (
                    <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm italic text-gray-700 mb-2">"{review.comment}"</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-500">
                          Rating: {review.rating}/5
                          {review.restaurantName && ` • ${review.restaurantName}`}
                        </p>
                        <p className="text-xs text-gray-500">{formatDate(review.date)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500 text-center">No reviews yet</p>
                </div>
              )}

            
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ORDER ID
                      </th>
                      <th className="text-left py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        DATE
                      </th>
                      <th className="text-left py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        AMOUNT
                      </th>
                      <th className="text-left py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        STATUS
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {accountActivity.recentOrders && accountActivity.recentOrders.length > 0 ? (
                      accountActivity.recentOrders.map((order) => (
                        <tr key={order.orderId} className="hover:bg-gray-50 transition-colors">
                          <td className="py-3 text-red-500 font-medium">{order.orderId}</td>
                          <td className="py-3 text-gray-700">{formatDate(order.date)}</td>
                          <td className="py-3 text-gray-900 font-medium">₹{order.amount.toLocaleString()}</td>
                          <td className="py-3">
                            <span
                              className={`inline-block px-3 py-1 text-xs font-medium rounded ${
                                order.status === "DELIVERED"
                                  ? "bg-green-100 text-green-700"
                                  : order.status === "CANCELLED"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}
                            >
                              {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="py-8 text-center text-gray-500 text-sm">
                          No recent orders
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;