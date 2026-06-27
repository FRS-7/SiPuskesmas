// src/components/Footer.jsx
import React from 'react';
import { HeartPulse, MapPin, Phone, Mail, Clock, ShieldCheck, Heart } from 'lucide-react';

export default function Footer({ setCurrentPage }) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      backgroundColor: '#0f172a',
      color: '#94a3b8',
      padding: '64px 0 24px',
      borderTop: '1px solid #1e293b',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9rem'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '40px',
          marginBottom: '48px'
        }}>
          {/* Col 1: Identity & Motto */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '20px'
            }}>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: '#60a5fa', // blue-400
                padding: '8px',
                borderRadius: '10px',
                display: 'flex'
              }}>
                <HeartPulse size={20} />
              </div>
              <h2 style={{
                fontSize: '1.2rem',
                fontWeight: 800,
                color: '#f8fafc',
                fontFamily: 'var(--font-heading)'
              }}>
                Si<span style={{ color: '#60a5fa' }}>Puskesmas</span>
              </h2>
            </div>
            <p style={{ lineHeight: 1.6, marginBottom: '20px' }}>
              Kami berkomitmen untuk memberikan pelayanan kesehatan tingkat pertama yang bermutu, terjangkau, dan merata demi terwujudnya masyarakat yang sehat dan mandiri.
            </p>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8rem',
              color: '#64748b'
            }}>
              <ShieldCheck size={14} style={{ color: '#60a5fa' }} />
              <span>Terakreditasi PARIPURNA oleh Kemenkes RI</span>
            </div>
          </div>

          {/* Col 2: Hubungi Kami */}
          <div>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: 700,
              color: '#f8fafc',
              marginBottom: '20px',
              fontFamily: 'var(--font-heading)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Kontak Kami
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <MapPin size={18} style={{ color: '#60a5fa', flexShrink: 0, marginTop: '2px' }} />
                <span>Jl. Kesehatan Mulia No. 77, Kel. Sehat, Kec. Prima, Kota Bandung, Jawa Barat 40123</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Phone size={18} style={{ color: '#60a5fa', flexShrink: 0 }} />
                <span>(022) 7654-321 / 0812-3456-7890</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Mail size={18} style={{ color: '#60a5fa', flexShrink: 0 }} />
                <span>info@sipuskesmas.go.id</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Jam Pelayanan */}
          <div>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: 700,
              color: '#f8fafc',
              marginBottom: '20px',
              fontFamily: 'var(--font-heading)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Jam Pelayanan
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <Clock size={18} style={{ color: '#60a5fa', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600, color: '#f8fafc' }}>Pendaftaran Rawat Jalan</div>
                  <div style={{ fontSize: '0.85rem' }}>Senin - Kamis: 07:30 - 12:00</div>
                  <div style={{ fontSize: '0.85rem' }}>Jumat: 07:30 - 10:30</div>
                  <div style={{ fontSize: '0.85rem' }}>Sabtu: 07:30 - 11:30</div>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <div style={{
                  backgroundColor: 'rgba(225, 29, 72, 0.15)',
                  color: '#f43f5e',
                  padding: '3px 8px',
                  borderRadius: '12px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  border: '1px solid rgba(225, 29, 72, 0.3)'
                }}>
                  UGD & Bersalin
                </div>
                <div style={{ fontWeight: 600, color: '#f43f5e', alignSelf: 'center' }}>
                  Buka 24 Jam (Setiap Hari)
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links & Location Visual */}
          <div>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: 700,
              color: '#f8fafc',
              marginBottom: '20px',
              fontFamily: 'var(--font-heading)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Peta Lokasi
            </h3>
            {/* Visual Simulated Map Grid */}
            <div style={{
              height: '110px',
              borderRadius: '8px',
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              padding: '12px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Map abstract drawing */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: 0.25,
                background: 'radial-gradient(circle, transparent 20%, #0f172a 20%, #0f172a 21%, transparent 21%), linear-gradient(0deg, transparent 49%, #334155 49%, #334155 51%, transparent 51%), linear-gradient(90deg, transparent 49%, #334155 49%, #334155 51%, transparent 51%)',
                backgroundSize: '30px 30px, 60px 60px, 60px 60px'
              }} />
              {/* Pin point */}
              <div className="pulse-primary" style={{
                zIndex: 2,
                backgroundColor: '#f43f5e',
                color: '#fff',
                padding: '6px',
                borderRadius: '50%',
                display: 'flex'
              }}>
                <MapPin size={16} />
              </div>
              <div style={{
                position: 'absolute',
                bottom: '8px',
                left: '8px',
                right: '8px',
                backgroundColor: 'rgba(15, 23, 42, 0.85)',
                color: '#fff',
                fontSize: '0.7rem',
                textAlign: 'center',
                padding: '4px',
                borderRadius: '4px',
                zIndex: 2,
                fontWeight: 500,
                border: '1px solid #334155'
              }}>
                SiPuskesmas Bandung
              </div>
            </div>
            {/* Quick navigational footer links */}
            <div style={{
              display: 'flex',
              gap: '12px',
              marginTop: '12px',
              fontSize: '0.8rem',
              justifyContent: 'center'
            }}>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('services'); }} style={{ color: '#60a5fa', textDecoration: 'underline' }}>Layanan</a>
              <span>•</span>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('schedule'); }} style={{ color: '#60a5fa', textDecoration: 'underline' }}>Jadwal Dokter</a>
              <span>•</span>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('register'); }} style={{ color: '#60a5fa', textDecoration: 'underline' }}>Daftar Online</a>
            </div>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #1e293b', marginBottom: '24px' }} />

        {/* Legal & Copyright */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          mdDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          fontSize: '0.8rem',
          color: '#64748b'
        }} className="footer-bottom-grid">
          <div>
            © {currentYear} SiPuskesmas. Hak Cipta Dilindungi Undang-Undang.
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <span>Dibuat dengan</span>
            <Heart size={12} style={{ color: '#f43f5e', fill: '#f43f5e' }} />
            <span>untuk Kesehatan Indonesia</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .footer-bottom-grid {
            flex-direction: row !important;
          }
        }
      `}</style>
    </footer>
  );
}
