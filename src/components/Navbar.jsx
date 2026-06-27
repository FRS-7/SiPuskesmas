// src/components/Navbar.jsx
import React, { useState } from 'react';
import { HeartPulse, Menu, X, Phone, UserCheck, Calendar, Info, LayoutDashboard } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Beranda', icon: HeartPulse },
    { id: 'services', label: 'Layanan', icon: Info },
    { id: 'schedule', label: 'Jadwal Dokter', icon: Calendar },
    { id: 'register', label: 'Daftar Online', icon: UserCheck },
    { id: 'admin', label: 'Admin Portal', icon: LayoutDashboard },
  ];

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="glass-panel" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '80px',
      zIndex: 100,
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      borderRadius: 0,
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer'
          }}
        >
          <div className="pulse-primary" style={{
            backgroundColor: 'var(--primary)',
            color: 'var(--text-inverse)',
            padding: '10px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <HeartPulse size={24} />
          </div>
          <div>
            <h1 style={{
              fontSize: '1.25rem',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              letterSpacing: '-0.025em',
              lineHeight: 1.1
            }}>
              Si<span style={{ color: 'var(--primary)' }}>Puskesmas</span>
            </h1>
            <p style={{
              fontSize: '0.7rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontWeight: 600
            }}>
              Melayani dengan Hati
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div style={{
          display: 'none',
          alignItems: 'center',
          gap: '8px'
        }} className="desktop-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`btn btn-ghost ${isActive ? 'active-nav-btn' : ''}`}
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  padding: '8px 16px',
                  borderRadius: '8px',
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Emergency Info & CTA */}
        <div style={{
          display: 'none',
          alignItems: 'center',
          gap: '16px'
        }} className="desktop-cta">
          <a 
            href="tel:119"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--danger)',
              fontSize: '0.85rem',
              fontWeight: 700,
              backgroundColor: 'var(--danger-light)',
              padding: '6px 12px',
              borderRadius: '20px',
              border: '1px solid rgba(225, 29, 72, 0.2)'
            }}
          >
            <Phone size={14} className="pulse-danger" />
            IGD 24 Jam: 119
          </a>
          <button 
            onClick={() => handleNavClick('register')}
            className="btn btn-primary btn-sm"
            style={{
              borderRadius: '20px',
              boxShadow: '0 4px 12px rgba(var(--primary-rgb), 0.25)'
            }}
          >
            Daftar Online
          </button>
        </div>

        {/* Mobile Hamburguer */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="btn btn-ghost"
          style={{
            display: 'flex',
            padding: '8px',
            borderRadius: '8px'
          }}
          className="mobile-toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="glass-panel animate-slide-down" style={{
          position: 'fixed',
          top: '80px',
          left: 0,
          right: 0,
          borderTop: 'none',
          borderLeft: 'none',
          borderRight: 'none',
          borderRadius: '0 0 var(--radius-md) var(--radius-md)',
          padding: '16px 24px 24px',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          zIndex: 99
        }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="btn btn-ghost"
                style={{
                  width: '100%',
                  justifyContent: 'flex-start',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
                }}
              >
                <Icon size={18} style={{ marginRight: '10px' }} />
                {item.label}
              </button>
            );
          })}
          
          <hr style={{ border: 'none', borderTop: '1px solid var(--surface-border)', margin: '8px 0' }} />
          
          <a 
            href="tel:119"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              color: 'var(--danger)',
              fontWeight: 700,
              backgroundColor: 'var(--danger-light)',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid rgba(225, 29, 72, 0.15)',
              fontSize: '0.95rem'
            }}
          >
            <Phone size={16} />
            IGD Darurat: Call 119
          </a>
        </div>
      )}

      {/* Inline styles for media query responsive display */}
      <style>{`
        @media (min-width: 992px) {
          .desktop-menu { display: flex !important; }
          .desktop-cta { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
        @media (max-width: 991px) {
          .desktop-menu { display: none !important; }
          .desktop-cta { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
