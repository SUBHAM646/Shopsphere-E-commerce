import axios from 'axios';

const API = axios.create({ baseURL: 'http://192.168.0.106:5000/api' });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const signup = (data) => API.post('/auth/signup', data);
export const verifyOtp = (data) => API.post('/auth/verify-otp', data);
export const login = (data) => API.post('/auth/login', data);
export const forgotPassword = (data) => API.post('/auth/forgot-password', data);
export const verifyResetOtp = (data) => API.post('/auth/verify-reset-otp', data);
export const resetPassword = (data) => API.post('/auth/reset-password', data);
export const getMe = () => API.get('/auth/me'); 
export const updateAddress = (data) => API.put('/auth/address', data);

export const getProducts = (params) => API.get('/products', { params });
export const getProduct = (id) => API.get(`/products/${id}`);
export const getCategories = () => API.get('/products/categories');
export const addProduct = (data) => API.post('/products/add', data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);

export const getCart = () => API.get('/cart');
export const addToCart = (data) => API.post('/cart/add', data);
export const removeFromCart = (data) => API.delete('/cart/remove', { data });
export const updateCartQuantity = (data) => API.put('/cart/quantity', data);

export const getWishlist = () => API.get('/wishlist');
export const addToWishlist = (data) => API.post('/wishlist/add', data);
export const removeFromWishlist = (data) => API.delete('/wishlist/remove', { data });

export const createOrder = () => API.post('/payment/create-order');
export const verifyPayment = (data) => API.post('/payment/verify-payment', data);
export const getOrders = () => API.get('/payment/orders');

export const getAdminDashboard = () => API.get('/admin/dashboard');
export const getAdminUsers = () => API.get('/admin/users');
export const getAdminOrders = () => API.get('/admin/orders');
export const updateOrderStatus = (id, data) => API.put(`/admin/orders/${id}`, data);

export const getPaymentStatus = (txnId) => API.get(`/payment/status/${txnId}`); 