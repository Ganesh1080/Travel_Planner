import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../Shared/Navbar';
import { api } from '../../services/api';
import { formatDate, isUpcoming, isPast } from '../../utils/helpers';

const Dashboard = ({ user, onLogout }) => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchTrips();
  }, [user]);

  const fetchTrips = async () => {
    try {
      const response = await api.getTripsByUserId(user.id);
      setTrips(response.data);
    } catch (error) {
      console.error('Error fetching trips:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTrip = async (tripId) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      try {
        await api.deleteTrip(tripId);
        setTrips(trips.filter(trip => trip.id !== tripId));

        // Also delete associated checklist
        const checklistResponse = await api.getChecklistByTripId(tripId);
        if (checklistResponse.data.length > 0) {
          await api.deleteChecklist(checklistResponse.data[0].id);
        }
      } catch (error) {
        console.error('Error deleting trip:', error);
      }
    }
  };

  const upcomingTrips = trips.filter(trip => isUpcoming(trip.startDate));
  const pastTrips = trips.filter(trip => isPast(trip.endDate));

  const filteredTrips = trips.filter(trip => 
    trip.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div>
        <Navbar user={user} onLogout={onLogout} />
        <div className="container mt-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <Navbar user={user} onLogout={onLogout} />

      <div className="container mt-4">
        {/* Welcome Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card bg-primary text-white border-0 shadow">
              <div className="card-body p-4">
                <h1 className="mb-2">
                  <i className="bi bi-airplane-fill me-2"></i>
                  Welcome back, {user.name}!
                </h1>
                <p className="mb-0 lead">Ready to plan your next adventure?</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body text-center">
                <i className="bi bi-calendar-event display-4 text-primary mb-2"></i>
                <h3 className="mb-0">{upcomingTrips.length}</h3>
                <p className="text-muted mb-0">Upcoming Trips</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body text-center">
                <i className="bi bi-geo-alt display-4 text-success mb-2"></i>
                <h3 className="mb-0">{trips.length}</h3>
                <p className="text-muted mb-0">Total Trips</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body text-center">
                <i className="bi bi-clock-history display-4 text-info mb-2"></i>
                <h3 className="mb-0">{pastTrips.length}</h3>
                <p className="text-muted mb-0">Past Trips</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions and Search */}
        <div className="row mb-4">
          <div className="col-md-6 mb-3 mb-md-0">
            <Link to="/trip" className="btn btn-primary btn-lg w-100">
              <i className="bi bi-plus-circle me-2"></i>
              Create New Trip
            </Link>
          </div>
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search trips by destination..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Upcoming Trips Section */}
        {upcomingTrips.length > 0 && (
          <div className="mb-5">
            <h3 className="mb-3 fw-bold">
              <i className="bi bi-calendar-check me-2"></i>
              Upcoming Trips
            </h3>
            <div className="row g-3">
              {upcomingTrips.map(trip => (
                <TripCard 
                  key={trip.id} 
                  trip={trip} 
                  onDelete={handleDeleteTrip}
                  isUpcoming={true}
                />
              ))}
            </div>
          </div>
        )}

        {/* All Trips Section */}
        <div className="mb-5">
          <h3 className="mb-3 fw-bold">
            <i className="bi bi-list me-2"></i>
            {searchTerm ? 'Search Results' : 'All Trips'}
          </h3>
          {filteredTrips.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-inbox display-1 text-muted"></i>
              <p className="lead text-muted mt-3">
                {searchTerm ? 'No trips found matching your search.' : 'No trips yet. Start planning your first adventure!'}
              </p>
              {!searchTerm && (
                <Link to="/trip" className="btn btn-primary">
                  <i className="bi bi-plus-circle me-2"></i>
                  Create Your First Trip
                </Link>
              )}
            </div>
          ) : (
            <div className="row g-3">
              {filteredTrips.map(trip => (
                <TripCard 
                  key={trip.id} 
                  trip={trip} 
                  onDelete={handleDeleteTrip}
                  isUpcoming={isUpcoming(trip.startDate)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const TripCard = ({ trip, onDelete, isUpcoming }) => {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="card h-100 border-0 shadow-sm hover-shadow">
        {trip.coverImage && (
          <img 
            src={trip.coverImage} 
            className="card-img-top" 
            alt={trip.destination}
            style={{ height: '200px', objectFit: 'cover' }}
          />
        )}
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h5 className="card-title fw-bold mb-0">
              <i className="bi bi-geo-alt-fill text-danger me-1"></i>
              {trip.destination}
            </h5>
            {isUpcoming && (
              <span className="badge bg-success">Upcoming</span>
            )}
          </div>
          <p className="text-muted small mb-2">
            <i className="bi bi-calendar3 me-1"></i>
            {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
          </p>
          {trip.notes && (
            <p className="card-text text-muted small">{trip.notes.substring(0, 100)}...</p>
          )}
          {trip.collaborators && trip.collaborators.length > 0 && (
            <p className="small mb-2">
              <i className="bi bi-people me-1"></i>
              {trip.collaborators.length} collaborator(s)
            </p>
          )}
        </div>
        <div className="card-footer bg-white border-0">
          <div className="btn-group w-100" role="group">
            <Link 
              to={`/itinerary/${trip.id}`} 
              className="btn btn-sm btn-outline-primary"
            >
              <i className="bi bi-eye me-1"></i>
              View
            </Link>
            <Link 
              to={`/checklist/${trip.id}`} 
              className="btn btn-sm btn-outline-success"
            >
              <i className="bi bi-list-check me-1"></i>
              Checklist
            </Link>
            <Link 
              to={`/trip/${trip.id}`} 
              className="btn btn-sm btn-outline-warning"
            >
              <i className="bi bi-pencil me-1"></i>
              Edit
            </Link>
            <button 
              onClick={() => onDelete(trip.id)} 
              className="btn btn-sm btn-outline-danger"
            >
              <i className="bi bi-trash me-1"></i>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
