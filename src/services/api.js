import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
const CLIENT_SECRET = import.meta.env.VITE_CLIENT_SECRET;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'clientId': CLIENT_ID,
    //  'clientSecret': CLIENT_SECRET,
  },
});

// ✅ FIXED: include role properly
export const adminLogin = (email, password, role) =>
  api.post('/super-admin/login', { email, password, role });

  export const adminRegister = (formData) =>
    api.post('/super-admin/create', formData);

// Customers
export const getAllCustomers = (params) => 
  api.get('/customers', { params });

export const getCustomerStats = () => 
  api.get('/customers/stats');

export const getCustomerById = (id) => 
  api.get(`/customers/${id}`);

export const updateCustomerStatus = (id, status) => 
  api.put(`/customers/${id}/status`, { status });

// Restaurants
export const getAllRestaurants = (params) => 
  api.get('/restaurants', { params });

export const getRestaurantStats = () => 
  api.get('/restaurants/stats');

export const getCuisineTypes = () => 
  api.get('/restaurants/cuisines');

export const getRestaurantById = (id) => 
  api.get(`/restaurants/${id}`);

export const updateRestaurantStatus = (id, status) => 
  api.put(`/restaurants/${id}/status`, { status });

// ============================================
// ✅ CATEGORIES - ADD THIS SECTION
// ============================================
export const getAllCategories = (params) => 
  api.get('/categories', { params });

export const getCategoryById = (id) => 
  api.get(`/categories/${id}`);

export const createCategory = (data) => 
  api.post('/categories', data);

export const updateCategory = (id, data) => 
  api.put(`/categories/${id}`, data);

export const deleteCategory = (id) => 
  api.delete(`/categories/${id}`);

// Delivery Partners
export const getAllDeliveryPartners = (params) => 
  api.get('/delivery-partners', { params });

export const getPartnerStats = () => 
  api.get('/delivery-partners/stats');

export const getVehicleTypes = () => 
  api.get('/delivery-partners/vehicles');

export const getDeliveryPartnerById = (id) => 
  api.get(`/delivery-partners/${id}`);

export const updatePartnerStatus = (id, status) => 
  api.put(`/delivery-partners/${id}/status`, { status });

export const getPartnerAttendance = (partnerId, params) => 
  api.get(`/delivery-partners/${partnerId}/attendance`, { params });

export const downloadAttendanceReport = (partnerId) => 
  api.get(`/delivery-partners/${partnerId}/attendance/download`, { responseType: 'blob' });

// Orders
export const getAllOrders = (params) => 
  api.get('/orders', { params });

export const getOrderStats = () => 
  api.get('/orders/stats');

export const getOrderDetails = (orderId) => 
  api.get(`/orders/${orderId}`);

export const updateOrderStatus = (orderId, status) => 
  api.put(`/orders/${orderId}/status`, { status });

// ========================================
// EVENT APPROVAL ENDPOINTS
// ========================================
export const getPendingEvents = async (params = {}) => {
  return api.get('/events/pending', { params });
};

export const getEventForApproval = async (id) => {
  return api.get(`/events/approval/${id}`);
};

export const approveEvent = async (id) => {
  return api.put(`/events/approve/${id}`);
};

export const rejectEvent = async (id, data) => {
  return api.put(`/events/reject/${id}`, data);
};

export const getAllEvents = async (params = {}) => {
  return api.get('/events', { params });
};

export const getEventStats = async (params = {}) => {
  return api.get('/events/stats', { params });
};

// ========================================
// BOOKING ENDPOINTS
// ========================================
export const getAllBookings = async (params = {}) => {
  return api.get('/bookings', { params });
};

export const getBookingById = async (id) => {
  return api.get(`/bookings/${id}`);
};

export const getBookingStats = async (params = {}) => {
  return api.get('/bookings/stats', { params });
};

// ============ ADMIN OFFER APPROVAL APIS ============
export const getPendingOffers = () => {
  return api.get('/offers/pending');
};

export const getAllOffers = (params = {}) => {
  return api.get('/offers', { params });
};

export const getOfferDetails = (offerId) => {
  return api.get(`/offers/${offerId}`);
};

export const approveOffer = (offerId, comments = '') => {
  return api.put(`/offers/${offerId}/approve`, { comments });
};

export const rejectOffer = (offerId, reason) => {
  return api.put(`/offers/${offerId}/reject`, { reason });
};

export const requestChanges = (offerId, comments) => {
  return api.put(`/offers/${offerId}/request-changes`, { comments });
};

// -------------------- Admin Offers --------------------
export const getAdminOffers = (params = {}) => {
// backend route: GET /admin/offers/admin-created
return api.get('/offers/admin-created', { params });
};


export const getAdminOfferById = (id) => {
return api.get(`/offers/admin-created/${id}`);
};


export const createOfferByAdmin = (formData) => {
// backend route expects multipart/form-data
return axios.post(`${API_BASE_URL}/offers/admin-create`, formData, {
headers: { 'Content-Type': 'multipart/form-data' },
});
};


export const updateAdminOffer = (id, formData) => {
return axios.put(`${API_BASE_URL}/offers/admin-created/${id}`, formData, {
headers: { 'Content-Type': 'multipart/form-data' },
});
};


export const deleteAdminOffer = (id) => {
return api.delete(`/offers/admin-created/${id}`);
};


export default api;