import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Edit2, X } from 'lucide-react';
import api from '../services/api';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Form State
  const initialFormState = {
    make: '', model: '', year: '', price: '', mileage: '',
    engineType: 'petrol', transmission: 'automatic', condition: 'used',
    color: '', location: '', description: '', features: '', vin: '',
    fuelEconomy: '', horsepower: '', ownerHistory: '1', 
    accidentHistory: false, serviceHistory: true
  };
  const [formData, setFormData] = useState(initialFormState);
  const [selectedFiles, setSelectedFiles] = useState(null);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
      navigate('/admin/login');
    } else {
      fetchCars();
    }
  }, [navigate]);

  const fetchCars = async () => {
    try {
      const { data } = await api.get('/cars');
      setCars(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch cars');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this listing permanently?')) {
      try {
        await api.delete(`/cars/${id}`);
        fetchCars();
      } catch (error) {
        alert('Failed to delete');
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Create form data payload for multer
    const payload = new FormData();
    
    // Append text fields
    Object.keys(formData).forEach(key => {
      // features should be stringified JSON array if typed sequentially
      if (key === 'features' && formData[key]) {
        const arr = formData[key].split(',').map(item => item.trim());
        payload.append(key, JSON.stringify(arr));
      } else {
        payload.append(key, formData[key]);
      }
    });

    // Append images
    if (selectedFiles) {
      Array.from(selectedFiles).forEach(file => {
        payload.append('images', file);
      });
    }

    try {
      if (editingId) {
        await api.put(`/cars/${editingId}`, payload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await api.post('/cars', payload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      
      setShowModal(false);
      setEditingId(null);
      setFormData(initialFormState);
      setSelectedFiles(null);
      fetchCars();
    } catch (error) {
      alert('Error saving car: ' + error.message);
    }
  };

  const openEditModal = (car) => {
    setEditingId(car._id);
    setFormData({
      ...car,
      features: car.features ? car.features.join(', ') : ''
    });
    setShowModal(true);
  };

  if (loading) return <div className="loader mt-4"></div>;

  return (
    <div className="container mt-4 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2>Admin Dashboard</h2>
        <button className="btn btn-primary" onClick={() => {
          setEditingId(null);
          setFormData(initialFormState);
          setShowModal(true);
        }}>
          <Plus size={18} /> Add New Listing
        </button>
      </div>

      <div className="glass" style={{ borderRadius: 'var(--radius-lg)', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)' }}>
              <th style={{ padding: '1rem' }}>Vehicle</th>
              <th style={{ padding: '1rem' }}>Price</th>
              <th style={{ padding: '1rem' }}>Condition</th>
              <th style={{ padding: '1rem' }}>Mileage</th>
              <th style={{ padding: '1rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map(car => (
              <tr key={car._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontWeight: 600 }}>{car.make} {car.model}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{car.year} | {car.engineType}</div>
                </td>
                <td style={{ padding: '1rem' }}>${car.price.toLocaleString()}</td>
                <td style={{ padding: '1rem' }}>
                   <span style={{ 
                     background: car.condition === 'new' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                     color: car.condition === 'new' ? 'var(--success)' : 'var(--accent-primary)',
                     padding: '0.2rem 0.6rem',
                     borderRadius: 'var(--radius-full)',
                     fontSize: '0.85rem'
                   }}>{car.condition}</span>
                </td>
                <td style={{ padding: '1rem' }}>{car.mileage.toLocaleString()} mi</td>
                <td style={{ padding: '1rem' }}>
                  <div className="flex gap-2">
                    <button className="btn btn-secondary" style={{ padding: '0.5rem' }} onClick={() => openEditModal(car)}>
                      <Edit2 size={16} />
                    </button>
                    <button className="btn btn-danger" style={{ padding: '0.5rem' }} onClick={() => handleDelete(car._id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {cars.length === 0 && (
              <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No inventory found. Add your first car!</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '2rem'
        }}>
          <div className="glass" style={{ 
            background: 'var(--bg-secondary)', 
            width: '100%', maxWidth: '800px', 
            borderRadius: 'var(--radius-lg)',
            maxHeight: '90vh', overflowY: 'auto'
          }}>
            <div className="flex justify-between items-center" style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <h3>{editingId ? 'Edit Listing' : 'Create New Listing'}</h3>
              <button className="btn" style={{ background: 'transparent', color: 'var(--text-primary)' }} onClick={() => setShowModal(false)}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} style={{ padding: '1.5rem' }}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="form-group"><label className="form-label">Make</label><input required name="make" className="form-control" value={formData.make} onChange={handleInputChange} /></div>
                <div className="form-group"><label className="form-label">Model</label><input required name="model" className="form-control" value={formData.model} onChange={handleInputChange} /></div>
                <div className="form-group"><label className="form-label">Year</label><input required type="number" name="year" className="form-control" value={formData.year} onChange={handleInputChange} /></div>
                <div className="form-group"><label className="form-label">Price ($)</label><input required type="number" name="price" className="form-control" value={formData.price} onChange={handleInputChange} /></div>
                <div className="form-group"><label className="form-label">Mileage</label><input required type="number" name="mileage" className="form-control" value={formData.mileage} onChange={handleInputChange} /></div>
                <div className="form-group">
                  <label className="form-label">Engine Type</label>
                  <select name="engineType" className="form-control" value={formData.engineType} onChange={handleInputChange}>
                    <option value="petrol">Petrol</option><option value="diesel">Diesel</option><option value="electric">Electric</option><option value="hybrid">Hybrid</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Transmission</label>
                  <select name="transmission" className="form-control" value={formData.transmission} onChange={handleInputChange}>
                    <option value="automatic">Automatic</option><option value="manual">Manual</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Condition</label>
                  <select name="condition" className="form-control" value={formData.condition} onChange={handleInputChange}>
                    <option value="used">Used</option><option value="new">New</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea name="description" className="form-control" rows="3" value={formData.description} onChange={handleInputChange}></textarea>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                  <div className="form-group"><label className="form-label">Color</label><input name="color" className="form-control" value={formData.color} onChange={handleInputChange} /></div>
                  <div className="form-group"><label className="form-label">Location</label><input name="location" className="form-control" value={formData.location} onChange={handleInputChange} /></div>
                  <div className="form-group"><label className="form-label">VIN</label><input name="vin" className="form-control" value={formData.vin} onChange={handleInputChange} /></div>
                  <div className="form-group"><label className="form-label">Horsepower</label><input type="number" name="horsepower" className="form-control" value={formData.horsepower} onChange={handleInputChange} /></div>
                  <div className="form-group"><label className="form-label">Fuel Economy</label><input name="fuelEconomy" className="form-control" placeholder="e.g. 24 MPG" value={formData.fuelEconomy} onChange={handleInputChange} /></div>
                  <div className="form-group"><label className="form-label">Previous Owners</label><input type="number" name="ownerHistory" className="form-control" value={formData.ownerHistory} onChange={handleInputChange} /></div>
              </div>

              <div className="form-group">
                 <label className="form-label">Features (comma separated)</label>
                 <input name="features" className="form-control" placeholder="Sunroof, Navigation, Leather seats..." value={formData.features} onChange={handleInputChange} />
              </div>

              <div className="flex gap-4 mb-4">
                <label className="flex items-center gap-2"><input type="checkbox" name="accidentHistory" checked={formData.accidentHistory} onChange={handleInputChange}/> Accident History</label>
                <label className="flex items-center gap-2"><input type="checkbox" name="serviceHistory" checked={formData.serviceHistory} onChange={handleInputChange}/> Full Service History</label>
              </div>

              <div className="form-group">
                <label className="form-label">Upload Images (Maximum 10)</label>
                <input type="file" multiple accept="image/*" onChange={(e) => setSelectedFiles(e.target.files)} className="form-control" style={{ padding: '0.5rem' }} />
                {editingId && <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem' }}>Note: Uploading new images will append them to the existing gallery.</small>}
              </div>

              <div className="flex justify-between mt-4 border-t pt-4" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingId ? 'Update Listing' : 'Publish Listing'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
