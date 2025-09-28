import axios from 'axios';

// const API_URL = 'http://localhost:5173/api'; 


const axiosInstance = axios.create({
  baseURL: 'http://localhost:5173/api',  
  timeout: 5173,
});


axiosInstance.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

//user registration
export const registerUser = (data) => axiosInstance.post('/auth/register', data);

//user login
export const loginUser = (data) => axiosInstance.post('/auth/login', data);

// Report a crime
export const reportCrime = (data) => axiosInstance.post('/crimes', data);

// Get user-reported cases
export const getUserCases = () => axiosInstance.get('/crimes/mycases');

// Get details of a case by ID
export const getCaseDetails = (caseId) => axiosInstance.get(`/crimes/${caseId}`);

// Get community crime statistics
export const getCrimeStats = () => axiosInstance.get('/stats/crime');

// Get judicial verdicts
export const getVerdicts = () => axiosInstance.get('/verdicts');


