import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const api = {
  // Users
  getUsers: () => axios.get(`${API_URL}/users`),
  getUserById: (id) => axios.get(`${API_URL}/users/${id}`),
  createUser: (user) => axios.post(`${API_URL}/users`, user),

  // Trips
  getTrips: () => axios.get(`${API_URL}/trips`),
  getTripById: (id) => axios.get(`${API_URL}/trips/${id}`),
  getTripsByUserId: (userId) => axios.get(`${API_URL}/trips?userId=${userId}`),
  createTrip: (trip) => axios.post(`${API_URL}/trips`, trip),
  updateTrip: (id, trip) => axios.put(`${API_URL}/trips/${id}`, trip),
  deleteTrip: (id) => axios.delete(`${API_URL}/trips/${id}`),

  // Checklists
  getChecklists: () => axios.get(`${API_URL}/checklists`),
  getChecklistByTripId: (tripId) => axios.get(`${API_URL}/checklists?tripId=${tripId}`),
  createChecklist: (checklist) => axios.post(`${API_URL}/checklists`, checklist),
  updateChecklist: (id, checklist) => axios.put(`${API_URL}/checklists/${id}`, checklist),
  deleteChecklist: (id) => axios.delete(`${API_URL}/checklists/${id}`)
};
