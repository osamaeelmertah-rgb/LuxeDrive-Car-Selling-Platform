import { Link } from 'react-router-dom';
import { Gauge, Calendar, Fuel } from 'lucide-react';

const CarCard = ({ car }) => {
  // Try to use backend images if available, otherwise use 3 high-quality fallbacks
  const images = car.images && car.images.length >= 3 
    ? car.images.slice(0, 3).map(img => `http://localhost:5000${img}`)
    : car.images && car.images.length > 0 
      ? [
          `http://localhost:5000${car.images[0]}`,
          `http://localhost:5000${car.images[0]}`,
          `http://localhost:5000${car.images[0]}`
        ]
      : [
          'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=400',
          'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=400'
        ];

  return (
    <div className="car-card glass animate-fade-in" style={{
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      transition: 'var(--transition)',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      border: '1px solid var(--border-color)'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      {/* 3-Image Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gridTemplateRows: '120px 120px', gap: '4px', height: '244px', padding: '8px' }}>
        <div style={{ gridRow: 'span 2', overflow: 'hidden', borderRadius: 'var(--radius-lg) 0 0 var(--radius-lg)' }}>
          <img src={images[0]} alt="car main" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ overflow: 'hidden', borderRadius: '0 var(--radius-lg) 0 0' }}>
           <img src={images[1]} alt="car side" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ overflow: 'hidden', borderRadius: '0 0 var(--radius-lg) 0' }}>
           <img src={images[2]} alt="car interior" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>
      
      <div style={{
          position: 'relative',
          marginTop: '-20px',
          marginRight: '1rem',
          marginLeft: 'auto',
          background: 'var(--accent-secondary)', // Red accent
          color: 'white',
          padding: '0.5rem 1rem',
          borderRadius: 'var(--radius-full)',
          fontWeight: 600,
          boxShadow: '0 4px 12px rgba(225, 29, 72, 0.5)',
          zIndex: 10,
          width: 'max-content'
      }}>
        ${car.price.toLocaleString()}
      </div>

      <div style={{ padding: '0 1.5rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ marginBottom: '0.5rem' }}>{car.make} {car.model}</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flex: 1 }}>{car.condition === 'new' ? 'New' : 'Used'} • {car.location}</p>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '0.5rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--border-color)',
          color: 'var(--text-muted)',
          fontSize: '0.85rem'
        }}>
          <div className="flex items-center gap-2"><Calendar size={16}/> {car.year}</div>
          <div className="flex items-center gap-2"><Gauge size={16}/> {car.mileage.toLocaleString()} mi</div>
          <div className="flex items-center gap-2"><Fuel size={16}/> {car.fuelEconomy || car.engineType}</div>
        </div>

        <Link to={`/car/${car._id}`} className="btn btn-primary mt-4" style={{ width: '100%' }}>
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CarCard;
