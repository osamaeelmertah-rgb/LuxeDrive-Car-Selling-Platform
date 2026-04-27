import { Search } from 'lucide-react';

const FilterSidebar = ({ filters, setFilters, onSearch }) => {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="glass animate-fade-in" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', position: 'sticky', top: '100px' }}>
      <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Search size={20} className="text-accent-primary" /> 
        Find Your Car
      </h3>
      
      <div className="form-group">
        <label className="form-label">Search Keyword</label>
        <input type="text" name="keyword" className="form-control" placeholder="e.g. Civic, M3..." value={filters.keyword} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label className="form-label">Make / Brand</label>
        <select name="make" className="form-control" value={filters.make} onChange={handleChange}>
          <option value="">All Brands</option>
          <option value="toyota">Toyota</option>
          <option value="honda">Honda</option>
          <option value="bmw">BMW</option>
          <option value="mercedes">Mercedes-Benz</option>
          <option value="audi">Audi</option>
          <option value="ford">Ford</option>
          <option value="tesla">Tesla</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="form-group">
          <label className="form-label">Min Price</label>
          <input type="number" name="minPrice" className="form-control" placeholder="$" value={filters.minPrice} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Max Price</label>
          <input type="number" name="maxPrice" className="form-control" placeholder="$" value={filters.maxPrice} onChange={handleChange} />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Year</label>
        <input type="number" name="year" className="form-control" placeholder="e.g. 2023" value={filters.year} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label className="form-label">Max Mileage</label>
        <input type="number" name="maxMileage" className="form-control" placeholder="Miles" value={filters.maxMileage} onChange={handleChange} />
      </div>

      <button className="btn btn-primary" style={{ width: '100%' }} onClick={onSearch}>
        Apply Filters
      </button>
    </div>
  );
};

export default FilterSidebar;
