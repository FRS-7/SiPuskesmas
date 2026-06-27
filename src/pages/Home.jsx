// src/pages/Home.jsx
import React from 'react';
import { 
  UserCheck, Calendar, PhoneCall, ArrowRight, ShieldCheck, 
  Activity, Users, Clock, Award, Star, Quote, ChevronRight 
} from 'lucide-react';

export default function Home({ setCurrentPage, clinicsData, registrationsData }) {
  
  // Calculate dynamic stats
  const activeQueues = registrationsData.filter(r => r.status === 'Menunggu' || r.status === 'Dipanggil').length;
  const completedToday = registrationsData.filter(r => r.status === 'Selesai').length;
  
  const stats = [
    { label: 'Antrean Hari Ini', value: activeQueues + completedToday, subtext: `${activeQueues} sedang menunggu`, icon: Users, color: 'var(--primary)' },
    { label: 'Dokter Bertugas', value: 7, subtext: 'Semua poli aktif', icon: Activity, color: 'var(--secondary)' },
    { label: 'Rata-rata Layanan', value: '15 Min', subtext: 'Estimasi waktu tunggu', icon: Clock, color: 'var(--info)' },
    { label: 'Akreditasi Puskesmas', value: 'Paripurna', subtext: 'Standar Mutu Tertinggi', icon: Award, color: 'var(--warning)' },
  ];

  const servicesPreview = [
    { title: 'Poli Umum', desc: 'Pemeriksaan kesehatan dasar untuk segala keluhan penyakit umum.', icon: 'Stethoscope', color: 'rgba(15, 118, 110, 0.1)' },
    { title: 'Poli Gigi & Mulut', desc: 'Perawatan gigi pencegahan, pencabutan, dan penambalan.', icon: 'Activity', color: 'rgba(4, 120, 87, 0.1)' },
    { title: 'Poli KIA & KB', desc: 'Pemeriksaan kehamilan, imunisasi balita, dan konsultasi KB.', icon: 'HeartPulse', color: 'rgba(2, 132, 199, 0.1)' }
  ];

  const testimonials = [
    { name: 'Rahmat Hidayat', role: 'Pasien Poli Umum', text: 'Pendaftaran online sangat membantu! Saya datang tinggal tunjukkan barcode di HP, langsung dipanggil tanpa antre berjam-jam.', rating: 5 },
    { name: 'Siti Aminah', role: 'Ibu Balita (Poli KIA)', text: 'Bidan dan dokternya ramah sekali. Ruang KIA yang baru sangat bersih dan ramah anak. Pelayanan imunisasinya teratur.', rating: 5 },
  ];

  const handleQuickNav = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="animate-fade-in" style={{ position: 'relative' }}>
      <div className="hero-glow" />

      {/* Hero Section */}
      <section style={{ padding: '60px 0 40px', overflow: 'hidden' }}>
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '40px',
          alignItems: 'center'
        }} className="hero-grid">
          <div>
            {/* BPJS Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              padding: '6px 16px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 700,
              marginBottom: '20px',
              border: '1px solid rgba(var(--primary-rgb), 0.15)'
            }}>
              <ShieldCheck size={16} />
              <span>Menerima Pasien BPJS & Umum - 100% Gratis Sesuai Ketentuan</span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              lineHeight: 1.1,
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              marginBottom: '20px'
            }}>
              Layanan Medis <br />
              <span className="gradient-text">Modern, Cepat & Terpadu</span>
            </h1>

            <p style={{
              fontSize: '1.05rem',
              color: 'var(--text-muted)',
              marginBottom: '32px',
              maxWidth: '540px',
              lineHeight: 1.7
            }}>
              SiPuskesmas menyediakan portal layanan mandiri. Daftar antrean klinik secara online, cek jadwal praktek dokter, dan pantau antrean secara real-time dari rumah.
            </p>

            {/* Quick CTAs */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px'
            }}>
              <button 
                onClick={() => handleQuickNav('register')}
                className="btn btn-primary btn-lg pulse-primary"
                style={{
                  boxShadow: '0 10px 20px -5px rgba(var(--primary-rgb), 0.35)'
                }}
              >
                <UserCheck size={20} />
                Daftar Online Sekarang
              </button>
              <button 
                onClick={() => handleQuickNav('schedule')}
                className="btn btn-outline btn-lg"
              >
                <Calendar size={20} />
                Cek Jadwal Dokter
              </button>
            </div>
          </div>

          {/* Quick Action Grid */}
          <div className="glass-panel" style={{
            padding: '32px',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--card-shadow)',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            border: '1px solid var(--surface-border)'
          }}>
            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span style={{ color: 'var(--primary)' }}>⚡</span> Akses Layanan Cepat
            </h3>
            
            <div style={{ display: 'grid', gap: '16px' }}>
              <div 
                onClick={() => handleQuickNav('register')}
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--background)',
                  border: '1px solid var(--surface-border)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  transition: 'all var(--transition-fast)'
                }}
                className="action-card"
              >
                <div style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '12px', borderRadius: '12px' }}>
                  <UserCheck size={22} />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Ambil Antrean Online</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Pendaftaran pasien baru/lama tanpa antre fisik.</p>
                </div>
                <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
              </div>

              <div 
                onClick={() => handleQuickNav('schedule')}
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--background)',
                  border: '1px solid var(--surface-border)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  transition: 'all var(--transition-fast)'
                }}
                className="action-card"
              >
                <div style={{ backgroundColor: 'var(--secondary-light)', color: 'var(--secondary)', padding: '12px', borderRadius: '12px' }}>
                  <Calendar size={22} />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Booking Jadwal Dokter</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Pilih dokter favorit dan jadwalkan kedatangan Anda.</p>
                </div>
                <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
              </div>

              <div 
                onClick={() => handleQuickNav('services')}
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--background)',
                  border: '1px solid var(--surface-border)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  transition: 'all var(--transition-fast)'
                }}
                className="action-card"
              >
                <div style={{ backgroundColor: 'rgba(2, 132, 199, 0.1)', color: 'var(--info)', padding: '12px', borderRadius: '12px' }}>
                  <Activity size={22} />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Cari Info Pelayanan</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Informasi Poli, UGD, Lab, KB dan Farmasi.</p>
                </div>
                <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Announcement */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div style={{
            backgroundColor: 'rgba(225, 29, 72, 0.05)',
            border: '1px solid rgba(225, 29, 72, 0.15)',
            borderRadius: '12px',
            padding: '16px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap'
          }}>
            <div style={{
              backgroundColor: 'var(--danger)',
              color: '#fff',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '0.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span style={{
                display: 'inline-block',
                width: '8px',
                height: '8px',
                backgroundColor: '#fff',
                borderRadius: '50%',
                animation: 'spin 1.5s infinite linear'
              }} />
              Pengumuman
            </div>
            <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)', flexGrow: 1, margin: 0 }}>
              Poli KIA dipindahkan ke Gedung B Lantai 2 untuk renovasi kenyamanan pasien mulai 18-25 Juni 2026. UGD tetap beroperasi 24/7 seperti biasa.
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic Statistics Section */}
      <section style={{ padding: '40px 0', backgroundColor: '#f1f5f9' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px'
          }}>
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="card" style={{
                  padding: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px'
                }}>
                  <div style={{
                    backgroundColor: stat.color === 'var(--primary)' ? 'var(--primary-light)' : 
                                     stat.color === 'var(--secondary)' ? 'var(--secondary-light)' : 
                                     stat.color === 'var(--info)' ? 'rgba(2, 132, 199, 0.1)' : 'rgba(217, 119, 6, 0.1)',
                    color: stat.color,
                    padding: '14px',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon size={28} />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-heading)', lineHeight: 1.1, color: 'var(--text-main)' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '2px' }}>
                      {stat.label}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {stat.subtext}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Highlighted Services Section */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>
              Klinik & Pelayanan Unggulan
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '8px auto 0' }}>
              Kami menyediakan berbagai poli spesialisasi terpadu untuk melayani seluruh kebutuhan kesehatan keluarga Anda.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            marginBottom: '32px'
          }}>
            {servicesPreview.map((service, idx) => (
              <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--primary)' }}>•</span> {service.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', flexGrow: 1, lineHeight: 1.6, marginBottom: '20px' }}>
                  {service.desc}
                </p>
                <button 
                  onClick={() => handleQuickNav('services')}
                  style={{
                    alignSelf: 'flex-start',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--primary)',
                    fontWeight: 700,
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                  }}
                  className="btn-text-arrow"
                >
                  Detail Layanan <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button 
              onClick={() => handleQuickNav('services')}
              className="btn btn-outline"
            >
              Lihat Semua Poli Layanan
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials (Social Proof) */}
      <section style={{ padding: '60px 0', backgroundColor: '#f8fafc', borderTop: '1px solid var(--surface-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>
              Apa Kata Mereka?
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '8px auto 0' }}>
              Ulasan nyata dari warga masyarakat yang telah merasakan kenyamanan mendaftar secara online.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px'
          }}>
            {testimonials.map((t, idx) => (
              <div key={idx} className="card" style={{ backgroundColor: 'var(--surface)', padding: '32px' }}>
                <div style={{ display: 'flex', color: '#fbbf24', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#fbbf24" stroke="none" />
                  ))}
                </div>
                <p style={{
                  fontStyle: 'italic',
                  color: 'var(--text-main)',
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  marginBottom: '24px',
                  position: 'relative'
                }}>
                  <Quote size={24} style={{ color: 'var(--primary-light)', position: 'absolute', top: '-12px', left: '-12px', zIndex: 0, opacity: 0.5 }} />
                  <span style={{ position: 'relative', zIndex: 1 }}>"{t.text}"</span>
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '1rem'
                  }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700, margin: 0 }}>{t.name}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Styled inline selectors for custom grid */}
      <style>{`
        .action-card:hover {
          transform: translateX(4px);
          background-color: var(--surface) !important;
          border-color: rgba(var(--primary-rgb), 0.3) !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.03);
        }
        .btn-text-arrow:hover svg {
          transform: translateX(4px);
          transition: transform var(--transition-fast);
        }
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.2fr 0.8fr !important;
            padding: 80px 0 !important;
          }
        }
      `}</style>
    </div>
  );
}
