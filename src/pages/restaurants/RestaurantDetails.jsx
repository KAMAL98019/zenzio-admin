// =============================================
// FILE: src/pages/restaurants/RestaurantDetails.jsx
// =============================================
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, FileText, Star } from "lucide-react";
import { getRestaurantById, updateRestaurantStatus } from "../../services/api";

const RestaurantDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRestaurantDetails();
  }, [id]);

  const fetchRestaurantDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log("🔍 Fetching restaurant with ID:", id);
      
      const response = await getRestaurantById(id);
      console.log("📥 API Response:", response);
      
      const data = response.data.data || response.data;
      console.log("📦 Extracted Data:", data);

      // Format cuisines
      data.cuisines =
        data.foodItems?.map((f) => f.cuisine?.name).filter(Boolean) || [];

      // 🔍 DEBUG: Log specific fields
      console.log("🖼️ Restaurant Logo:", data.rest_logo);
      console.log("⏰ Operational Hours:", data.operationalHours);
      console.log("📄 Documents:", data.documents);

      setRestaurant(data);
    } catch (error) {
      console.error("❌ Error fetching restaurant:", error);
      setError(error.message || "Failed to load restaurant details");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleBlock = async () => {
    if (!restaurant) return;
    try {
      const newStatus =
        restaurant.status === "blocked" ? "active" : "blocked";
      
      console.log("🔄 Updating status to:", newStatus);
      
      const response = await updateRestaurantStatus(
        restaurant.id,
        newStatus
      );
      
      console.log("✅ Status updated:", response);
      
      setRestaurant((prev) => ({
        ...prev,
        status: response.data.data.status,
      }));
    } catch (error) {
      console.error("❌ Error updating status:", error);
      alert("Failed to update restaurant status");
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading restaurant details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">Error: {error}</p>
          <button
            onClick={fetchRestaurantDetails}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="p-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800">Restaurant not found</p>
          <button
            onClick={() => navigate("/restaurants")}
            className="mt-2 px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700"
          >
            Back to Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate("/restaurants")}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
      >
        <ChevronLeft size={20} />
        <span className="ml-2 font-semibold">Back to Restaurants</span>
      </button>

      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6 flex items-start space-x-6">
        {restaurant.rest_logo ? (
          <img
            src={restaurant.rest_logo}
            alt="Restaurant Logo"
            className="w-24 h-24 rounded-lg object-cover border"
            onError={(e) => {
              console.error("❌ Image failed to load:", restaurant.rest_logo);
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        
        <div 
          className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400"
          style={{ display: restaurant.rest_logo ? 'none' : 'flex' }}
        >
          <div className="text-center text-xs">
            <div>No Logo</div>
            {restaurant.rest_logo && (
              <div className="text-red-500 mt-1">(Failed to load)</div>
            )}
          </div>
        </div>

        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-2">{restaurant.rest_name}</h1>
          <p className="text-gray-500 text-sm mb-2">
            Restaurant ID:{" "}
            <span className="font-semibold">
              {restaurant.restaurant_code || "-"}
            </span>
          </p>
          <div className="flex items-center space-x-2">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                restaurant.status === "active"
                  ? "bg-green-100 text-green-800"
                  : restaurant.status === "pending"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {restaurant.status}
            </span>
            <div className="flex items-center text-yellow-500">
              <Star size={16} fill="currentColor" />
              <span className="ml-1 text-sm font-medium">
                {restaurant.rating || "N/A"}
              </span>
              <span className="text-gray-500 text-sm ml-1">
                ({restaurant.reviewCount || 0} reviews)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Info Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Basic Info */}
        <div className="bg-white rounded-lg shadow p-6 space-y-3">
          <h2 className="font-bold text-lg mb-4">Basic Information</h2>
          <Info label="Restaurant Name" value={restaurant.rest_name} />
          <Info label="Contact Number" value={restaurant.contact_number} />
          <Info
            label="Email Address"
            value={restaurant.contact_email}
            highlight
          />
          <Info
            label="Cuisine Types"
            value={restaurant.cuisines?.join(", ") || "-"}
          />
          <Info label="Address" value={restaurant.rest_address} />
        </div>

        {/* Operational Details */}
        <div className="bg-white rounded-lg shadow p-6 space-y-3">
          <h2 className="font-bold text-lg mb-4">Operational Details</h2>

          <div>
            <p className="text-gray-500">Currently Online</p>
            <label className="relative inline-flex items-center cursor-pointer mt-1">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={restaurant.status === "active"}
                readOnly
              />
              <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-green-500"></div>
              <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-5"></div>
            </label>
          </div>

          <Info
            label="Delivery Radius"
            value={`${restaurant.deliveryRadius || "N/A"} km`}
          />
          <Info
            label="Service Areas"
            value={restaurant.deliveryZones?.join(", ") || "-"}
          />

          <div>
            <p className="text-gray-500">Daily Operational Hours</p>
            <div className="font-medium space-y-1 mt-2">
              {restaurant.operationalHours && restaurant.operationalHours.length > 0 ? (
                restaurant.operationalHours.map((day, idx) => (
                  <div key={idx} className="flex justify-between py-1">
                    <span className="capitalize">{day.day}:</span>
                    <span className={day.enabled ? "text-green-600" : "text-red-500"}>
                      {day.enabled ? `${day.from} - ${day.to}` : "Closed"}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-gray-400 italic">No operational hours set</div>
              )}
            </div>
          </div>
        </div>

        {/* Financial & Legal */}
        <div className="bg-white rounded-lg shadow p-6 space-y-3">
          <h2 className="font-bold text-lg mb-4">Financial & Legal</h2>
          <Info label="Bank Account Name" value={restaurant.bankAccountName} />
          <Info label="Account Number" value={restaurant.bankAccountNumber} />
          <Info label="IFSC Code" value={restaurant.ifscCode} />
          <Info label="Commission Rate" value={restaurant.commissionRate} />
          <Info label="Total Payouts" value={restaurant.totalPayouts} />
        </div>

        {/* Performance & Activity */}
        <div className="bg-white rounded-lg shadow p-6 space-y-3">
          <h2 className="font-bold text-lg mb-4">Performance & Activity</h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <Stat value={restaurant.totalOrders || 0} label="Total Orders" />
            <Stat value={restaurant.totalBookings || 0} label="Total Bookings" />
            <Stat value={restaurant.avgPrepTime || "-"} label="Avg Prep Time" />
          </div>
          <Metric
            label="Order Acceptance Rate"
            value={restaurant.orderAcceptanceRate || "-"}
          />
          <Metric
            label="Customer Complaints"
            value={restaurant.customerComplaints || 0}
          />
        </div>
      </div>

      {/* Uploaded Documents */}
      <div className="bg-white rounded-lg shadow p-6 mt-6">
        <h2 className="font-bold text-lg mb-4">Uploaded Documents</h2>
        <div className="space-y-3">
          {restaurant.documents && restaurant.documents.length > 0 ? (
            restaurant.documents.map((doc, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 border rounded-md hover:bg-gray-50"
              >
                <div className="flex items-center space-x-3">
                  <FileText size={20} className="text-gray-400" />
                  <div>
                    <p className="font-medium">{doc.name}</p>
                    <p className="text-xs text-gray-500">
                      {doc.date && doc.date !== "-" 
                        ? `Uploaded on ${doc.date}` 
                        : "No upload date"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span
                    className={`px-3 py-1 rounded text-xs font-medium ${
                      doc.status === "Verified"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {doc.status}
                  </span>
                  {doc.file ? (
                    <a
                      href={doc.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 text-sm hover:underline"
                      onClick={(e) => {
                        console.log("📄 Opening document:", doc.file);
                      }}
                    >
                      View Document
                    </a>
                  ) : (
                    <span className="text-gray-400 text-sm">No File</span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-400">
              <FileText size={48} className="mx-auto mb-2 opacity-50" />
              <p>No documents uploaded</p>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-between items-center mt-6 gap-3">
        <button
          onClick={handleToggleBlock}
          className={`px-6 py-2 rounded-md text-white font-medium transition-colors ${
            restaurant.status === "blocked"
              ? "bg-green-500 hover:bg-green-600"
              : "bg-red-500 hover:bg-red-600"
          }`}
        >
          {restaurant.status === "blocked"
            ? "Unblock Restaurant"
            : "Block Restaurant"}
        </button>

        <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
          Edit Restaurant Info
        </button>

        <button className="px-6 py-2 border border-yellow-500 text-yellow-600 rounded-md hover:bg-yellow-50">
          Suspend Operations
        </button>
      </div>
    </div>
  );
};

// Small Reusable Components
const Info = ({ label, value, highlight }) => (
  <div>
    <p className="text-gray-500 text-sm">{label}</p>
    <p className={`font-medium ${highlight ? "text-red-500" : ""}`}>
      {value || <span className="text-gray-400">-</span>}
    </p>
  </div>
);

const Stat = ({ value, label }) => (
  <div>
    <p className="text-3xl font-bold text-red-500">{value}</p>
    <p className="text-sm text-gray-500">{label}</p>
  </div>
);

const Metric = ({ label, value }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="font-medium">{value}</span>
  </div>
);

export default RestaurantDetails;