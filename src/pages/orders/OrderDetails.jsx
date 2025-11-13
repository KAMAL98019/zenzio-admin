// =============================================
// FILE: src/pages/orders/OrderDetails.jsx
// COMPLETE REWRITE - EXACT UI MATCH WITH BACKEND
// =============================================
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Mail, Phone, MapPin, CheckCircle, Circle, Printer } from 'lucide-react';
import { getOrderDetails, updateOrderStatus } from '../../services/api';

const OrderDetails = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      const response = await getOrderDetails(orderId);
      setOrder(response.data.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      DELIVERED: 'text-green-600',
      OUT_FOR_DELIVERY: 'text-red-600',
      PREPARING: 'text-orange-600',
      CONFIRMED: 'text-blue-600',
      PENDING: 'text-yellow-600',
      CANCELLED: 'text-red-600'
    };
    return colors[status] || 'text-gray-600';
  };

  const formatDateTime = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return <div className="p-6">Order not found</div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <button 
        onClick={() => navigate('/orders')}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
      >
        <ChevronLeft size={20} />
        <span className="ml-1">Order Details - #ORD{orderId.substring(0, 6).toUpperCase()}</span>
      </button>

      {/* Status Header */}
      <div className="bg-white rounded-lg shadow mb-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`text-3xl font-bold ${getStatusColor(order.status)}`}>
              {order.status.replace('_', ' ')}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Last Updated: {formatDateTime(order.lastUpdated)}
            </p>
          </div>
          <div className="text-right text-sm space-y-3">
            <div>
              <p className="text-gray-500">Order Date</p>
              <p className="font-medium text-gray-800">{formatDateTime(order.orderSummary.orderPlacement)}</p>
            </div>
            <div>
              <p className="text-gray-500">Delivery Time</p>
              <p className="font-medium text-gray-800">{order.deliveryTime}</p>
            </div>
            <div>
              <p className="text-gray-500">Payment Method</p>
              <p className="font-medium text-gray-800">
                {order.paymentMethod === 'COD' ? 'Cash on Delivery' : 'Online - UPI'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Summary */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg mb-4 text-gray-800">Order Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Order ID:</span>
              <span className="font-medium">ORD{order.orderId.substring(0, 6).toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Order Placement:</span>
              <span className="font-medium">{formatDateTime(order.orderSummary.orderPlacement)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Amount:</span>
              <span className="font-medium text-lg text-gray-900">₹{order.orderSummary.totalAmount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Payment Method:</span>
              <span className="flex items-center">
                <span className="mr-2">💳</span>
                {order.orderSummary.paymentMethod === 'COD' ? 'Cash on Delivery' : 'Online - UPI'}
              </span>
            </div>
            {order.orderSummary.discountApplied && (
              <div className="flex justify-between">
                <span className="text-gray-600">Discount Applied:</span>
                <span className="font-medium text-green-600">-₹{order.orderSummary.discountApplied}</span>
              </div>
            )}
          </div>
        </div>

        {/* Restaurant Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg mb-4 text-gray-800">Restaurant Information</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-semibold text-gray-900">{order.restaurantInformation.name}</p>
              <p className="text-xs text-gray-500">Restaurant ID: RES-{order.orderId.substring(0, 5)}</p>
            </div>
            <div className="flex items-start space-x-2">
              <Mail size={16} className="text-red-500 mt-1" />
              <p className="font-medium text-gray-700">{order.restaurantInformation.email}</p>
            </div>
            <div className="flex items-start space-x-2">
              <Phone size={16} className="text-red-500 mt-1" />
              <p className="font-medium text-gray-700">{order.restaurantInformation.mobile}</p>
            </div>
            <div className="flex items-start space-x-2">
              <MapPin size={16} className="text-red-500 mt-1" />
              <p className="font-medium text-gray-700">{order.restaurantInformation.address}</p>
            </div>
            <button className="w-full px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 mt-2 text-sm font-medium">
              Track Live on Map
            </button>
          </div>
        </div>

        {/* Items Ordered */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg mb-4 text-gray-800">Items Ordered</h3>
          <div className="space-y-3 text-sm mb-4">
            {order.itemsOrdered.map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span className="text-gray-700">
                  {item.quantity}x {item.name}
                  {item.addOns && item.addOns.length > 0 && (
                    <span className="text-xs text-gray-500 block ml-4">
                      + {item.addOns.join(', ')}
                    </span>
                  )}
                </span>
                <span className="font-medium text-gray-900">₹{item.price}</span>
              </div>
            ))}
          </div>

          {order.priceSummary && (
            <div className="border-t pt-3 mt-3 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal:</span>
                <span>₹{order.priceSummary.subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax:</span>
                <span>₹{order.priceSummary.tax}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee:</span>
                <span>₹{order.priceSummary.deliveryFee}</span>
              </div>
              {order.priceSummary.discount > 0 && (
                <div className="flex justify-between text-red-600">
                  <span>Discount:</span>
                  <span>-₹{order.priceSummary.discount}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-lg border-t pt-2 text-gray-900">
                <span>Total:</span>
                <span>₹{order.priceSummary.total}</span>
              </div>
            </div>
          )}
        </div>

        {/* Customer Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg mb-4 text-gray-800">Customer Information</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-semibold text-gray-900">{order.customerInformation.name}</p>
              <p className="text-xs text-gray-500">Customer ID: {order.customerInformation.customerId.substring(0, 12)}</p>
            </div>
            <div className="flex items-start space-x-2">
              <Mail size={16} className="text-red-500 mt-1" />
              <p className="font-medium text-gray-700">{order.customerInformation.email}</p>
            </div>
            <div className="flex items-start space-x-2">
              <Phone size={16} className="text-red-500 mt-1" />
              <p className="font-medium text-gray-700">{order.customerInformation.mobile}</p>
            </div>
            <div className="flex items-start space-x-2">
              <MapPin size={16} className="text-red-500 mt-1" />
              <div>
                <p className="font-medium text-gray-700">{order.customerInformation.deliveryAddress}</p>
                <button className="text-red-500 text-sm mt-1 hover:underline">View on Map</button>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Partner Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold text-lg mb-4 text-gray-800">Delivery Partner Information</h3>
          {order.deliveryPartnerInformation ? (
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-gray-900">{order.deliveryPartnerInformation.name}</p>
                <p className="text-xs text-gray-500">Partner ID: {order.deliveryPartnerInformation.partnerId.substring(0, 12)}</p>
              </div>
              <div className="flex items-start space-x-2">
                <Phone size={16} className="text-red-500 mt-1" />
                <p className="font-medium text-gray-700">{order.deliveryPartnerInformation.mobile}</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-gray-600 mt-1">🏍️</span>
                <div>
                  <p className="font-medium text-gray-700">
                    {order.deliveryPartnerInformation.vehicleType} • {order.deliveryPartnerInformation.vehicleNumber}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No delivery partner assigned yet</p>
          )}
        </div>
      </div>

      {/* Order Timeline */}
      <div className="bg-white rounded-lg shadow p-6 mt-6">
        <h3 className="font-bold text-lg mb-4 text-gray-800">Order Timeline</h3>
        <div className="space-y-4">
          {order.orderTimeline.reverse().map((item, idx) => (
            <div key={idx} className="flex items-start space-x-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                item.timestamp ? 'bg-green-100' : 'bg-gray-100'
              }`}>
                {item.timestamp ? (
                  <CheckCircle className="text-green-600" size={20} />
                ) : (
                  <Circle className="text-gray-400" size={20} />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-gray-900">{item.status}</p>
                  <p className="text-sm text-gray-500">{formatDateTime(item.timestamp)}</p>
                </div>
                <p className="text-sm text-gray-600 mt-1">{item.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-end gap-3 mt-6">
        <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 flex items-center gap-2">
          <Printer size={16} /> Print Order Summary
        </button>
        <button className="px-6 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-50">
          Contact Restaurant
        </button>
        <button className="px-6 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-50">
          Contact Customer
        </button>
        
      </div>
    </div>
  );
};

export default OrderDetails;