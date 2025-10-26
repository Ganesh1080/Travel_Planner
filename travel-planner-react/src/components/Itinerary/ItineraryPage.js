import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../Shared/Navbar';
import { api } from '../../services/api';
import { formatDate } from '../../utils/helpers';

const ItineraryPage = ({ user, onLogout }) => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrip();
  }, [tripId]);

  const fetchTrip = async () => {
    try {
      const response = await api.getTripById(tripId);
      setTrip(response.data);
    } catch (error) {
      console.error('Error fetching trip:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDaysDifference = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays + 1;
  };

  if (loading) {
    return (
      <div>
        <Navbar user={user} onLogout={onLogout} />
        <div className="container mt-5 text-center">
          <div className="spinner-border text-primary"></div>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div>
        <Navbar user={user} onLogout={onLogout} />
        <div className="container mt-5 text-center">
          <p>Trip not found</p>
        </div>
      </div>
    );
  }

  const numberOfDays = getDaysDifference(trip.startDate, trip.endDate);

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <button 
              onClick={() => navigate('/dashboard')} 
              className="btn btn-outline-secondary btn-sm mb-3"
            >
              <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
            </button>

            {/* Trip Header */}
            <div className="card shadow-sm border-0 mb-4">
              {trip.coverImage && (
                <img 
                  src={trip.coverImage} 
                  className="card-img-top" 
                  alt={trip.destination}
                  style={{ height: '300px', objectFit: 'cover' }}
                />
              )}
              <div className="card-body p-4">
                <h1 className="fw-bold mb-3">
                  <i className="bi bi-geo-alt-fill text-danger me-2"></i>
                  {trip.destination}
                </h1>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <p className="mb-2">
                      <i className="bi bi-calendar3 text-primary me-2"></i>
                      <strong>Start Date:</strong> {formatDate(trip.startDate)}
                    </p>
                  </div>
                  <div className="col-md-6">
                    <p className="mb-2">
                      <i className="bi bi-calendar-check text-success me-2"></i>
                      <strong>End Date:</strong> {formatDate(trip.endDate)}
                    </p>
                  </div>
                </div>
                <p className="mb-2">
                  <i className="bi bi-clock text-info me-2"></i>
                  <strong>Duration:</strong> {numberOfDays} days
                </p>
                {trip.accommodation && (
                  <p className="mb-2">
                    <i className="bi bi-house-fill text-warning me-2"></i>
                    <strong>Accommodation:</strong> {trip.accommodation}
                  </p>
                )}
                {trip.collaborators && trip.collaborators.length > 0 && (
                  <p className="mb-0">
                    <i className="bi bi-people text-secondary me-2"></i>
                    <strong>Collaborators:</strong> {trip.collaborators.join(', ')}
                  </p>
                )}
              </div>
            </div>

            {/* Notes Section */}
            {trip.notes && (
              <div className="card shadow-sm border-0 mb-4">
                <div className="card-body">
                  <h4 className="fw-bold mb-3">
                    <i className="bi bi-journal-text me-2"></i>
                    Notes
                  </h4>
                  <p className="mb-0">{trip.notes}</p>
                </div>
              </div>
            )}

            {/* Activities Section */}
            {trip.activities && trip.activities.length > 0 && (
              <div className="card shadow-sm border-0 mb-4">
                <div className="card-body">
                  <h4 className="fw-bold mb-3">
                    <i className="bi bi-list-stars me-2"></i>
                    Planned Activities
                  </h4>
                  <div className="timeline">
                    {trip.activities.map((activity, index) => (
                      <div key={index} className="timeline-item mb-3 d-flex">
                        <div className="timeline-marker me-3">
                          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" 
                               style={{ width: '40px', height: '40px' }}>
                            {index + 1}
                          </div>
                        </div>
                        <div className="timeline-content flex-grow-1">
                          <div className="card border-0 shadow-sm">
                            <div className="card-body">
                              <h6 className="mb-0">{activity}</h6>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Day-by-Day View */}
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body">
                <h4 className="fw-bold mb-3">
                  <i className="bi bi-calendar-week me-2"></i>
                  Day-by-Day Itinerary
                </h4>
                {[...Array(numberOfDays)].map((_, index) => {
                  const currentDate = new Date(trip.startDate);
                  currentDate.setDate(currentDate.getDate() + index);
                  return (
                    <div key={index} className="card border mb-3">
                      <div className="card-header bg-light">
                        <h6 className="mb-0 fw-bold">
                          Day {index + 1} - {formatDate(currentDate.toISOString().split('T')[0])}
                        </h6>
                      </div>
                      <div className="card-body">
                        <p className="text-muted mb-0">
                          {trip.activities && trip.activities[index] 
                            ? trip.activities[index] 
                            : 'No activities planned for this day yet'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="d-flex gap-2 mb-4">
              <button 
                onClick={() => navigate(`/checklist/${tripId}`)} 
                className="btn btn-success flex-grow-1"
              >
                <i className="bi bi-list-check me-2"></i>
                View Checklist
              </button>
              <button 
                onClick={() => navigate(`/collaboration/${tripId}`)} 
                className="btn btn-info flex-grow-1"
              >
                <i className="bi bi-people me-2"></i>
                Manage Collaborators
              </button>
              <button 
                onClick={() => navigate(`/trip/${tripId}`)} 
                className="btn btn-warning flex-grow-1"
              >
                <i className="bi bi-pencil me-2"></i>
                Edit Trip
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryPage;
