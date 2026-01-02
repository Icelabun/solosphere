import axios from 'axios';

// Create axios instance with default config
const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5001', // Fallback to localhost if not defined in .env
  withCredentials: true, // Allow cookies and credentials with requests
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000, // 10-second timeout
});

// Add a request interceptor to include the token in requests
axiosInstance.interceptors.request.use(
  (config) => {
    // Check if this is an admin route
    const isAdminRoute = config.url?.includes('/admin/');
    
    // Use admin token for admin routes, regular token for user routes
    const token = isAdminRoute 
      ? localStorage.getItem('adminToken') 
      : localStorage.getItem('token');
    
    // If token exists, add it to headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle errors
axiosInstance.interceptors.response.use(
  (response) => {
    // Handle successful response
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with a status code out of the 2xx range
      switch (error.response.status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          // Check if it's an admin route
          if (error.config?.url?.includes('/admin/')) {
            localStorage.removeItem('adminToken');
            localStorage.removeItem('admin');
            window.location.href = '/admin';
          } else {
            localStorage.removeItem('token');
            window.location.href = '/auth';
          }
          break;
        case 403:
          // Forbidden
          console.error('❌ Access forbidden');
          break;
        case 404:
          // Not found
          console.error('❌ Resource not found');
          break;
        case 500:
          console.error('❌ Server error:', error.response.data);
          break;
        default:
          console.error('❌ HTTP Error:', error.response.data);
      }
    } else if (error.request) {
      // The request was made but no response was received
      console.error('❌ Network error - no response received');
    } else {
      // Something happened while setting up the request
      console.error('❌ Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// Test the connection when the instance is created
axiosInstance.get('/')
  .then(() => console.log('✅ Successfully connected to backend API'))
  .catch(error => console.error('❌ Failed to connect to backend API:', error));

// Register user
export const registerUser = async (userData) => {
  try {
    const response = await axiosInstance.post('/api/auth/register', userData);
    return response.data;
  } catch (error) {
    console.error('Registration error:', error);
    throw error; // Propagate the error for further handling
  }
};

// Login user
export const loginUser = async (userData) => {
  try {
    const response = await axiosInstance.post('/api/auth/login', userData);
    // Save token in localStorage or handle cookies if needed
    localStorage.setItem('token', response.data.token);
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    throw error; // Propagate the error for further handling
  }
};

export default axiosInstance;
