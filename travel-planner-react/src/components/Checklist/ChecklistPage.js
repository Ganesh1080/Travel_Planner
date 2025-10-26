import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../Shared/Navbar';
import { api } from '../../services/api';

const ChecklistPage = ({ user, onLogout }) => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [checklist, setChecklist] = useState(null);
  const [newItem, setNewItem] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [tripId]);

  const fetchData = async () => {
    try {
      const tripResponse = await api.getTripById(tripId);
      setTrip(tripResponse.data);

      const checklistResponse = await api.getChecklistByTripId(tripId);
      if (checklistResponse.data.length > 0) {
        setChecklist(checklistResponse.data[0]);
      } else {
        // Create new checklist if none exists
        const newChecklist = await api.createChecklist({
          tripId: parseInt(tripId),
          items: []
        });
        setChecklist(newChecklist.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async () => {
    if (!newItem.trim()) return;

    const newChecklistItem = {
      id: Date.now(),
      text: newItem,
      completed: false
    };

    const updatedItems = [...(checklist.items || []), newChecklistItem];

    try {
      await api.updateChecklist(checklist.id, {
        ...checklist,
        items: updatedItems
      });
      setChecklist({ ...checklist, items: updatedItems });
      setNewItem('');
    } catch (error) {
      console.error('Error adding item:', error);
    }
  };

  const handleToggleItem = async (itemId) => {
    const updatedItems = checklist.items.map(item =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );

    try {
      await api.updateChecklist(checklist.id, {
        ...checklist,
        items: updatedItems
      });
      setChecklist({ ...checklist, items: updatedItems });
    } catch (error) {
      console.error('Error toggling item:', error);
    }
  };

  const handleDeleteItem = async (itemId) => {
    const updatedItems = checklist.items.filter(item => item.id !== itemId);

    try {
      await api.updateChecklist(checklist.id, {
        ...checklist,
        items: updatedItems
      });
      setChecklist({ ...checklist, items: updatedItems });
    } catch (error) {
      console.error('Error deleting item:', error);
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

  const completedCount = checklist?.items?.filter(item => item.completed).length || 0;
  const totalCount = checklist?.items?.length || 0;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-sm border-0 mb-3">
              <div className="card-body">
                <button 
                  onClick={() => navigate('/dashboard')} 
                  className="btn btn-outline-secondary btn-sm mb-3"
                >
                  <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
                </button>
                <h2 className="fw-bold mb-2">
                  <i className="bi bi-list-check me-2"></i>
                  Checklist
                </h2>
                <p className="text-muted mb-3">
                  <i className="bi bi-geo-alt-fill text-danger me-1"></i>
                  {trip?.destination}
                </p>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="fw-bold">Progress</span>
                    <span className="text-muted">{completedCount} of {totalCount} completed</span>
                  </div>
                  <div className="progress" style={{ height: '25px' }}>
                    <div 
                      className="progress-bar bg-success" 
                      role="progressbar" 
                      style={{ width: `${progress}%` }}
                      aria-valuenow={progress} 
                      aria-valuemin="0" 
                      aria-valuemax="100"
                    >
                      {Math.round(progress)}%
                    </div>
                  </div>
                </div>

                {/* Add New Item */}
                <div className="input-group mb-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Add a new checklist item..."
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddItem()}
                  />
                  <button 
                    className="btn btn-primary" 
                    onClick={handleAddItem}
                  >
                    <i className="bi bi-plus-lg me-1"></i>
                    Add
                  </button>
                </div>

                {/* Checklist Items */}
                {checklist?.items?.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-inbox display-1 text-muted"></i>
                    <p className="lead text-muted mt-3">No items yet. Start adding to your checklist!</p>
                  </div>
                ) : (
                  <div className="list-group">
                    {checklist?.items?.map(item => (
                      <div 
                        key={item.id} 
                        className="list-group-item d-flex justify-content-between align-items-center"
                      >
                        <div className="form-check flex-grow-1">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={item.completed}
                            onChange={() => handleToggleItem(item.id)}
                            id={`item-${item.id}`}
                          />
                          <label 
                            className={`form-check-label ms-2 ${item.completed ? 'text-decoration-line-through text-muted' : ''}`}
                            htmlFor={`item-${item.id}`}
                          >
                            {item.text}
                          </label>
                        </div>
                        <div>
                          {item.completed && (
                            <span className="badge bg-success me-2">
                              <i className="bi bi-check-lg"></i>
                            </span>
                          )}
                          <button 
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDeleteItem(item.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChecklistPage;
