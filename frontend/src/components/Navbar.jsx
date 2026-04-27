import { Link, useNavigate } from 'react-router-dom';
import { Car, UserCircle, LogOut } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const userInfo = localStorage.getItem('userInfo');

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/');
  };

  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '80px',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container flex justify-between items-center" style={{ width: '100%' }}>
        <Link to="/" className="flex items-center gap-2" style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--accent-primary)' }}>
          <Car size={32} />
          LuxeDrive
        </Link>

        <div className="flex items-center gap-4">
          {userInfo ? (
            <>
              <Link to="/admin/dashboard" className="btn btn-secondary">Dashboard</Link>
              <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem' }} title="Logout">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <Link to="/admin/login" className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
              <UserCircle size={24} />
              Admin
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
