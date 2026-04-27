import { Link } from 'react-router-dom';
import { Car } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ 
      marginTop: 'auto', 
      borderTop: '1px solid var(--border-color)', 
      padding: '4rem 0 2rem', 
      background: 'var(--bg-secondary)',
      boxShadow: 'inset 0 10px 30px rgba(0,0,0,0.5)'
    }}>
      <div className="container">
        <div className="grid md:grid-cols-4 gap-4 mb-4">
          <div style={{ gridColumn: 'span 2' }}>
            <Link to="/" className="flex items-center gap-2 mb-4" style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--accent-primary)' }}>
              <Car size={36} />
              LuxeDrive
            </Link>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '300px' }}>
              The ultimate destination for premium and luxury vehicles. We deliver excellence in every drive.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-secondary)' }}>
              <li><Link to="/" style={{ transition: 'color 0.2s', ':hover': { color: 'var(--text-primary)' }}}>Inventory</Link></li>
              <li><Link to="/admin/login">Dealer Login</Link></li>
              <li><a href="#">Financing</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Contact</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-secondary)' }}>
              <li>1-800-LUXE-CAR</li>
              <li>sales@luxedrive.com</li>
              <li>Beverly Hills, CA 90210</li>
            </ul>
          </div>
        </div>
        
        <div style={{ 
          borderTop: '1px solid var(--border-color)', 
          paddingTop: '2rem', 
          display: 'flex', 
          justifyContent: 'space-between',
          color: 'var(--text-muted)',
          fontSize: '0.9rem'
        }}>
          <p>&copy; {new Date().getFullYear()} LuxeDrive LLC. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
