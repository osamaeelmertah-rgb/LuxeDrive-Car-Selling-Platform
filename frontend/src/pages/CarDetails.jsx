import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

const CarDetails = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchCarInfo = async () => {
      try {
        const { data } = await api.get(`/cars/${id}`);
        setCar(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch car details.');
        setLoading(false);
      }
    };
    fetchCarInfo();
  }, [id]);

  if (loading) return <div className="loader mt-4"></div>;
  if (error || !car) return <div className="container mt-4 text-center glass">{error}</div>;

  const images = car.images && car.images.length > 0 
    ? car.images.map(img => `http://localhost:5000${img}`)
    : ['https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1200'];

  return (
    <div className="container mt-4 mb-4 animate-fade-in">
      <Link to="/" className="btn btn-secondary mb-4">
        <ArrowLeft size={18} /> Back to Inventory
      </Link>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Gallery */}
        <div>
          <div className="glass" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '400px' }}>
            <img 
              src={images[activeImage]} 
              alt={car.model} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 mt-4" style={{ overflowX: 'auto' }}>
              {images.map((img, idx) => (
                <img 
                  key={idx} 
                  src={img} 
                  alt="thumbnail" 
                  onClick={() => setActiveImage(idx)}
                  className="glass"
                  style={{ 
                    cursor: 'pointer', 
                    width: '80px', 
                    height: '60px', 
                    objectFit: 'cover', 
                    borderRadius: 'var(--radius-sm)',
                    border: activeImage === idx ? '2px solid var(--accent-primary)' : 'none'
                  }} 
                />
              ))}
            </div>
          )}
        </div>

        {/* Specs and Info */}
        <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
          <h1 style={{ marginBottom: '0.25rem' }}>{car.make} {car.model}</h1>
          <h2 style={{ color: 'var(--accent-primary)', marginTop: 0 }}>${car.price.toLocaleString()}</h2>
          
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
            {car.description}
          </p>

          <div className="grid grid-cols-2 gap-4" style={{ marginBottom: '2rem' }}>
            <div className="glass" style={{ padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Year</span>
              <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{car.year}</div>
            </div>
            <div className="glass" style={{ padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Mileage</span>
              <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{car.mileage.toLocaleString()} mi</div>
            </div>
            <div className="glass" style={{ padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Engine</span>
              <div style={{ fontSize: '1.2rem', fontWeight: 600, textTransform: 'capitalize' }}>{car.engineType}</div>
            </div>
            <div className="glass" style={{ padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Transmission</span>
              <div style={{ fontSize: '1.2rem', fontWeight: 600, textTransform: 'capitalize' }}>{car.transmission}</div>
            </div>
            <div className="glass" style={{ padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Horsepower</span>
              <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{car.horsepower ? `${car.horsepower} HP` : 'N/A'}</div>
            </div>
            <div className="glass" style={{ padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <span style={{ color: 'var(--text-muted)' }}>VIN</span>
              <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{car.vin || 'N/A'}</div>
            </div>
          </div>

          <h3>Features</h3>
          <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.8rem', marginTop: '1rem' }}>
            {car.features && car.features.length > 0 ? (
              car.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={16} className="text-accent-primary" color="var(--accent-primary)"/> {feature}
                </li>
              ))
            ) : (
              <li style={{ color: 'var(--text-muted)' }}>No special features listed</li>
            )}
          </ul>
          
          <button className="btn btn-primary mt-4" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>
            Interested? Contact Seller
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
