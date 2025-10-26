import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../Shared/Navbar';
import { api } from '../../services/api';
import { validateEmail } from '../../utils/helpers';

const CollaborationPage = ({ user, onLogout }) => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [newCollaboratorEmail, setNewCollaboratorEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  const handleAddCollaborator = async () => {
    setError('');

    if (!validateEmail(newCollaboratorEmail)) {
      setError('Please enter a valid email address');
      return;
    }

    if (trip.collaborators && trip.collaborators.includes(newCollaboratorEmail)) {
      setError('This collaborator is already added');
      return;
    }

    if (newCollaboratorEmail === user.email) {
      setError('You cannot add yourself as a collaborator');
      return;
    }

    const updatedCollaborators = [...(trip.collaborators || []), newCollaboratorEmail];

    try {
      await api.updateTrip(tripId, {
        ...trip,
        collaborators: updatedCollaborators
      });
      setTrip({ ...trip, collaborators: updatedCollaborators });
      setNewCollaboratorEmail('');
    } catch (error) {
      console.error('Error adding collaborator:', error);
      setError('An error occurred while adding collaborator');
    }
  };

  const handleRemoveCollaborator = async (email) => {
    const updatedCollaborators = trip.collaborators.filter(c => c !== email);

    try {
      await api.updateTrip(tripId, {
        ...trip,
        collaborators: updatedCollaborators
      });
      setTrip({ ...trip, collaborators: updatedCollaborators });
    } catch (error) {
      console.error('Error removing collaborator:', error);
    }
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

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <button 
                  onClick={() => navigate('/dashboard')} 
                  className="btn btn-outline-secondary btn-sm mb-3"
                >
                  <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
                </button>

                <h2 className="fw-bold mb-2">
                  <i className="bi bi-people me-2"></i>
                  Manage Collaborators
                </h2>
                <p className="text-muted mb-4">
                  <i className="bi bi-geo-alt-fill text-danger me-1"></i>
                  {trip?.destination}
                </p>

                {/* Add Collaborator */}
                <div className="card bg-light border-0 mb-4">
                  <div className="card-body">
                    <h5 className="mb-3">
                      <i className="bi bi-person-plus me-2"></i>
                      Invite Collaborator
                    </h5>

                    {error && (
                      <div className="alert alert-danger" role="alert">
                        <i className="bi bi-exclamation-circle me-2"></i>
                        {error}
                      </div>
                    )}

                    <div className="input-group">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Enter collaborator's email"
                        value={newCollaboratorEmail}
                        onChange={(e) => setNewCollaboratorEmail(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddCollaborator()}
                      />
                      <button 
                        className="btn btn-primary" 
                        onClick={handleAddCollaborator}
                      >
                        <i className="bi bi-plus-lg me-1"></i>
                        Add
                      </button>
                    </div>
                    <small className="text-muted mt-2 d-block">
                      <i className="bi bi-info-circle me-1"></i>
                      They will be notified about this trip (simulated)
                    </small>
                  </div>
                </div>

                {/* Collaborators List */}
                <div>
                  <h5 className="mb-3">
                    <i className="bi bi-people-fill me-2"></i>
                    Current Collaborators ({trip?.collaborators?.length || 0})
                  </h5>

                  {!trip?.collaborators || trip.collaborators.length === 0 ? (
                    <div className="text-center py-5">
                      <i className="bi bi-person-x display-1 text-muted"></i>
                      <p className="lead text-muted mt-3">No collaborators yet</p>
                      <p className="text-muted">Add collaborators to share your trip planning!</p>
                    </div>
                  ) : (
                    <div className="list-group">
                      {trip.collaborators.map((email, index) => (
                        <div 
                          key={index} 
                          className="list-group-item d-flex justify-content-between align-items-center"
                        >
                          <div>
                            <i className="bi bi-person-circle me-2 text-primary"></i>
                            <span className="fw-medium">{email}</span>
                          </div>
                          <button 
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleRemoveCollaborator(email)}
                          >
                            <i className="bi bi-trash me-1"></i>
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Info Section */}
                <div className="alert alert-info mt-4" role="alert">
                  <i className="bi bi-lightbulb me-2"></i>
                  <strong>Collaboration Features:</strong>
                  <ul className="mb-0 mt-2">
                    <li>Collaborators can view and edit trip details</li>
                    <li>Real-time updates when changes are made (simulated)</li>
                    <li>Shared checklists and itineraries</li>
                  </ul>
                </div>

                <div className="d-flex gap-2 mt-4">
                  <button 
                    onClick={() => navigate(`/itinerary/${tripId}`)} 
                    className="btn btn-outline-primary flex-grow-1"
                  >
                    <i className="bi bi-eye me-2"></i>
                    View Itinerary
                  </button>
                  <button 
                    onClick={() => navigate(`/checklist/${tripId}`)} 
                    className="btn btn-outline-success flex-grow-1"
                  >
                    <i className="bi bi-list-check me-2"></i>
                    View Checklist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollaborationPage;
