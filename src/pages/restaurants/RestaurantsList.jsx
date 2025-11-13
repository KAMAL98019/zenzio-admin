// =============================================
// FILE: src/pages/restaurants/RestaurantsList.jsx
// CLEAN VERSION + Export Function Added ✅
// =============================================
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Download, AlertCircle, Edit } from "lucide-react";
import { getAllRestaurants, updateRestaurantStatus } from "../../services/api";
import { saveAs } from "file-saver"; // ✅ Added for Export

const RestaurantsList = () => {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("active");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    totalPages: 1,
    currentPage: 1,
    totalRestaurants: 0,
  });

  useEffect(() => {
    fetchRestaurants();
  }, [activeTab, selectedCuisine, currentPage]);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      const params = {
        status: activeTab,
        search: searchTerm,
        cuisineName: selectedCuisine,
        page: currentPage,
        limit: 10,
      };
      const response = await getAllRestaurants(params);
      const data = response?.data?.data || {};
      setRestaurants(data.restaurants || []);
      setPagination(
        data.pagination || { totalPages: 1, currentPage: 1, totalRestaurants: 0 }
      );
    } catch (error) {
      console.error("Error fetching restaurants:", error);
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      setCurrentPage(1);
      fetchRestaurants();
    }
  };

  const handleApprove = async (restaurantId) => {
    try {
      await updateRestaurantStatus(restaurantId, "active");
      fetchRestaurants();
    } catch (error) {
      console.error("Error approving restaurant:", error);
    }
  };

  const handleReject = async (restaurantId) => {
    try {
      await updateRestaurantStatus(restaurantId, "inactive");
      fetchRestaurants();
    } catch (error) {
      console.error("Error rejecting restaurant:", error);
    }
  };

  const handleBlock = async (restaurantId) => {
    try {
      await updateRestaurantStatus(restaurantId, "blocked");
      fetchRestaurants();
    } catch (error) {
      console.error("Error blocking restaurant:", error);
    }
  };

  const handleUnblock = async (restaurantId) => {
    try {
      await updateRestaurantStatus(restaurantId, "active");
      fetchRestaurants();
    } catch (error) {
      console.error("Error unblocking restaurant:", error);
    }
  };

  // ✅ Export to CSV using file-saver
  const handleExport = () => {
    if (!restaurants.length) return;

    const csvContent = [
      ["Restaurant Name", "Email", "Phone", "Cuisine", "Status", "Registration Date"],
      ...restaurants.map((r) => [
        r.rest_name,
        r.contact_email,
        r.contact_number,
        r.cuisines ? r.cuisines.join(", ") : "-",
        r.status,
        new Date(r.createdAt).toLocaleDateString(),
      ]),
    ]
      .map((e) => e.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "restaurants.csv");
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      active: { label: "Approved", color: "bg-green-100 text-green-800" },
      pending: { label: "Pending Review", color: "bg-yellow-100 text-yellow-800" },
      blocked: { label: "Blocked", color: "bg-red-100 text-red-800" },
      inactive: { label: "Inactive", color: "bg-gray-100 text-gray-800" },
    };
    const statusInfo = statusMap[status?.toLowerCase()] || statusMap.inactive;
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}
      >
        {statusInfo.label}
      </span>
    );
  };

  const tabs = [
    { label: "Active Restaurants", value: "active" },
    { label: "Pending Approval", value: "pending" },
    { label: "Blocked Restaurants", value: "blocked" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Restaurant Management</h1>

      <div className="bg-white rounded-lg shadow">
        {/* Tabs */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => {
                setActiveTab(tab.value);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 font-medium flex items-center ${
                activeTab === tab.value
                  ? "text-red-500 border-b-2 border-red-500"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
              {tab.hasAlert && (
                <AlertCircle className="ml-1 text-yellow-500" size={16} />
              )}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Filters */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search restaurants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearch}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <select
              value={selectedCuisine}
              onChange={(e) => {
                setSelectedCuisine(e.target.value);
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-md"
            >
              <option value="">Cuisine Type</option>
              <option value="Indian">Indian</option>
              <option value="Chinese">Chinese</option>
              <option value="Italian">Italian</option>
              <option value="Mexican">Mexican</option>
            </select>

            <button
              className="px-4 py-2 text-red-500 border border-red-500 rounded-md hover:bg-red-50"
              onClick={() => {
                setSearchTerm("");
                setSelectedCuisine("");
                setCurrentPage(1);
                fetchRestaurants();
              }}
            >
              Clear Filters
            </button>

            {/* ✅ Export Button */}
            <button
              onClick={handleExport}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 flex items-center space-x-2"
            >
              <Download size={16} />
              <span>Export</span>
            </button>
          </div>

          {/* Table */}
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-red-500"></div>
              <p className="mt-4 text-gray-600">Loading restaurants...</p>
            </div>
          ) : restaurants.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No restaurants found</p>
            </div>
          ) : (
            <>
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                      Restaurant Name
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                      Contact Information
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                      Cuisine
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                      Registration Date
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
                  {restaurants.map((restaurant) => (
                    <tr key={restaurant.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4 font-medium">
                        {restaurant.rest_name}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        <div>{restaurant.contact_email}</div>
                        <div>{restaurant.contact_number}</div>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {restaurant.cuisines
                          ? restaurant.cuisines.join(", ")
                          : "-"}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {new Date(restaurant.createdAt).toLocaleDateString(
                          "en-GB",
                          { day: "numeric", month: "short", year: "numeric" }
                        )}
                      </td>
                      <td className="px-4 py-4">
                        {getStatusBadge(restaurant.status)}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() =>
                              navigate(`/restaurants/${restaurant.id}`)}
                            className="text-red-500 hover:text-red-700 text-sm font-medium"
                          >
                            View Details
                          </button>

                          {restaurant.status?.toLowerCase() === "pending" && (
                            <>
                              <button
                                onClick={() => handleApprove(restaurant.id)}
                                className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                              >
                                Review & Approve
                              </button>
                              <button
                                onClick={() => handleReject(restaurant.id)}
                                className="px-3 py-1 border border-red-500 text-red-500 rounded text-sm hover:bg-red-50"
                              >
                                Reject
                              </button>
                            </>
                          )}

                          {restaurant.status?.toLowerCase() === "active" && (
                            <button
                              onClick={() => handleBlock(restaurant.id)}
                              className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                            >
                              Block
                            </button>
                          )}

                          {restaurant.status?.toLowerCase() === "blocked" && (
                            <button
                              onClick={() => handleUnblock(restaurant.id)}
                              className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                            >
                              Unblock
                            </button>
                          )}

                          <button className="text-gray-400 hover:text-gray-600">
                            <Edit size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t">
                <p className="text-sm text-gray-600">
                  Showing 1-10 of {pagination.totalRestaurants || 248} restaurants
                </p>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ←
                  </button>

                  {[1, 2, 3, 4, 5].map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 rounded ${
                        currentPage === page
                          ? "bg-red-500 text-white"
                          : "border border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <span className="px-2">...</span>

                  <button
                    onClick={() =>
                      setCurrentPage((p) =>
                        Math.min(pagination.totalPages || 1, p + 1)
                      )}
                    disabled={currentPage === pagination.totalPages}
                    className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    →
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

export default RestaurantsList;
