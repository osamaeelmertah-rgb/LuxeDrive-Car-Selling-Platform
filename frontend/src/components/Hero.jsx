import { ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <div style={{
      position: 'relative',
      height: '80vh',
      minHeight: '600px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      marginBottom: '3rem',
      borderRadius: 'var(--radius-lg)',
      marginTop: '1rem'
    }} className="container">
      {/* Background Image & Overlay */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'url("https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=2000")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: -2,
        filter: 'brightness(0.6)'
      }}></div>
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(to top, var(--bg-primary) 0%, rgba(10,10,15,0.4) 100%)',
        zIndex: -1
      }}></div>

      <div style={{ textAlign: 'center', maxWidth: '800px', padding: '0 2rem', zIndex: 1 }} className="animate-fade-in">
        <span style={{ 
          display: 'inline-block', 
          padding: '0.4rem 1rem', 
          background: 'rgba(59, 130, 246, 0.2)', 
          color: '#60a5fa', 
          borderRadius: 'var(--radius-full)',
          fontWeight: 600,
          marginBottom: '1.5rem',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(59, 130, 246, 0.3)'
        }}>2024 Collection Available Now</span>
        
        <h1 style={{ 
          fontSize: 'clamp(3rem, 8vw, 5.5rem)', 
          lineHeight: '1.1', 
          marginBottom: '1.5rem',
          background: 'linear-gradient(to right, #fff, #94a3b8)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Find The Drive <br/> Of Your Life
        </h1>
        
        <p style={{ 
          fontSize: '1.25rem', 
          color: 'var(--text-secondary)', 
          marginBottom: '2.5rem',
          maxWidth: '600px',
          margin: '0 auto 2.5rem'
        }}>
          LuxeDrive offers the finest selection of premium, luxury, and high-performance vehicles curated for enthusiasts.
        </p>

        <div className="flex justify-center gap-4">
          <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }} onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}>
            View Inventory <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
