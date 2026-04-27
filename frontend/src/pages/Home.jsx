import { useState, useEffect } from 'react';
import api from '../services/api';
import CarCard from '../components/CarCard';
import FilterSidebar from '../components/FilterSidebar';
import Hero from '../components/Hero';

const Home = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [filters, setFilters] = useState({
    keyword: '',
    make: '',
    minPrice: '',
    maxPrice: '',
    year: '',
    maxMileage: ''
  });

  const fetchCars = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key]) queryParams.append(key, filters[key]);
      });

      const { data } = await api.get(`/cars?${queryParams.toString()}`);
      setCars(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch cars. Is the backend running?');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []); // Initial load

  return (
    <>
      <Hero />
      <div className="container mt-4 mb-4" id="inventory">
        <div style={{ textAlign: 'center', margin: '2rem 0 4rem' }}>
          <h2 className="animate-fade-in" style={{ textShadow: 'var(--shadow-glow)' }}>Explore Inventory</h2>
          <p className="animate-fade-in" style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', animationDelay: '0.1s' }}>
            Filter by brand, price, or mileage to find exactly what you are looking for.
          </p>
        </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 300px) 1fr', gap: '2rem', alignItems: 'start' }}>
        <div style={{ position: 'relative' }}>
           <FilterSidebar filters={filters} setFilters={setFilters} onSearch={fetchCars} />
        </div>

        <div>
          {loading ? (
            <div className="loader"></div>
          ) : error ? (
            <div className="glass" style={{ padding: '2rem', textAlign: 'center', color: 'var(--error)' }}>
              {error}
            </div>
          ) : cars.length === 0 ? (
            <div className="glass" style={{ padding: '4rem 2rem', textAlign: 'center', borderRadius: 'var(--radius-lg)' }}>
              <h3>No cars found.</h3>
              <p style={{ color: 'var(--text-muted)' }}>Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3">
              {cars.map((car, index) => (
                <div key={car._id} style={{ animationDelay: `${index * 0.1}s` }}>
                  <CarCard car={car} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      </div>
    </>
  );
};

export default Home;
