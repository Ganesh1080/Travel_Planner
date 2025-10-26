import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../Shared/Navbar';
import { api } from '../../services/api';

const TripPage = ({ user, onLogout }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    notes: '',
    activities: '',
    accommodation: '',
    coverImage: ''
  });

  useEffect(() => {
    if (id) {
      fetchTrip();
    }
  }, [id]);

  const fetchTrip = async () => {
    try {
      const response = await api.getTripById(id);
      const trip = response.data;
      setFormData({
        destination: trip.destination,
        startDate: trip.startDate,
        endDate: trip.endDate,
        notes: trip.notes || '',
        activities: trip.activities ? trip.activities.join(', ') : '',
        accommodation: trip.accommodation || '',
        coverImage: trip.coverImage || ''
      });
    } catch (error) {
      console.error('Error fetching trip:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const tripData = {
      userId: user.id,
      destination: formData.destination,
      startDate: formData.startDate,
      endDate: formData.endDate,
      notes: formData.notes,
      activities: formData.activities.split(',').map(a => a.trim()).filter(a => a),
      accommodation: formData.accommodation,
      coverImage: formData.coverImage,
      collaborators: []
    };

    try {
      if (id) {
        await api.updateTrip(id, tripData);
      } else {
        const response = await api.createTrip(tripData);
        // Create empty checklist for new trip
        await api.createChecklist({
          tripId: response.data.id,
          items: []
        });
      }
      navigate('/dashboard');
    } catch (error) {
      console.error('Error saving trip:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h2 className="mb-4 fw-bold">
                  <i className="bi bi-plus-circle me-2"></i>
                  {id ? 'Edit Trip' : 'Create New Trip'}
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="destination" className="form-label">Destination *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="destination"
                      name="destination"
                      placeholder="e.g., Paris, France"
                      value={formData.destination}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label htmlFor="startDate" className="form-label">Start Date *</label>
                      <input
                        type="date"
                        className="form-control"
                        id="startDate"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="endDate" className="form-label">End Date *</label>
                      <input
                        type="date"
                        className="form-control"
                        id="endDate"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="accommodation" className="form-label">Accommodation</label>
                    <input
                      type="text"
                      className="form-control"
                      id="accommodation"
                      name="accommodation"
                      placeholder="Hotel name or address"
                      value={formData.accommodation}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="activities" className="form-label">Activities</label>
                    <input
                      type="text"
                      className="form-control"
                      id="activities"
                      name="activities"
                      placeholder="Separate activities with commas"
                      value={formData.activities}
                      onChange={handleChange}
                    />
                    <small className="text-muted">Example: Eiffel Tower, Louvre Museum, Seine Cruise</small>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="notes" className="form-label">Notes</label>
                    <textarea
                      className="form-control"
                      id="notes"
                      name="notes"
                      rows="4"
                      placeholder="Add any additional notes or details about your trip"
                      value={formData.notes}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="coverImage" className="form-label">Cover Image URL</label>
                    <input
                      type="url"
                      className="form-control"
                      id="coverImage"
                      name="coverImage"
                      placeholder="https://example.com/image.jpg"
                      value={formData.coverImage}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="d-flex gap-2">
                    <button 
                      type="submit" 
                      className="btn btn-primary flex-grow-1"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Saving...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-save me-2"></i>
                          {id ? 'Update Trip' : 'Create Trip'}
                        </>
                      )}
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-outline-secondary"
                      onClick={() => navigate('/dashboard')}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripPage;
