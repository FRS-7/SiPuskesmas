// src/pages/Services.jsx
import React from 'react';
import * as Icons from 'lucide-react';
import { ShieldAlert, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Services({ setCurrentPage, setSelectedClinicId, clinicsData, doctorsData }) {
  
  // Dynamic icon helper
  const renderIcon = (iconName, color = "var(--primary)") => {
    const IconComponent = Icons[iconName] || Icons.Activity;
    return <IconComponent size={24} style={{ color }} />;
  };

  const handleRegisterPoli = (clinicId) => {
    setSelectedClinicId(clinicId);
    setCurrentPage('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Flow steps for patients
  const flowSteps = [
    { title: '1. Pendaftaran Online / Mandiri', desc: 'Isi data pasien dan pilih poli yang dituju di website ini untuk mendapatkan nomor antrean.' },
    { title: '2. Verifikasi Berkas (BPJS / Umum)', desc: 'Datang 15 menit sebelum jam pelayanan. Tunjukkan KTP/BPJS/Tiket Antrean Online ke loket pendaftaran.' },
    { title: '3. Pemeriksaan Klinis', desc: 'Pasien menunggu di depan poli tujuan. Dokter akan memanggil sesuai urutan antrean online.' },
    { title: '4. Farmasi & Rujukan', desc: 'Ambil obat gratis di apotek puskesmas, atau terima surat rujukan jika memerlukan penanganan rumah sakit.' }
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 60px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-heading)', fontWeight: 800, marginBottom: '12px' }}>
          Informasi & Poli Pelayanan
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
          SiPuskesmas menyediakan layanan rawat jalan tingkat pertama lengkap dengan jaminan BPJS Kesehatan penuh.
        </p>
      </div>

      {/* BPJS Info Card */}
      <div className="glass-panel" style={{
        padding: '24px 32px',
        borderRadius: 'var(--radius-md)',
        marginBottom: '48px',
        border: '1px solid rgba(var(--primary-rgb), 0.15)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '24px',
        background: 'linear-gradient(to right, var(--primary-light), rgba(255,255,255,0.8))'
      }}>
        <div style={{
          backgroundColor: 'var(--primary)',
          color: '#fff',
          padding: '16px',
          borderRadius: '50%',
          display: 'flex'
        }}>
          <ShieldCheck size={32} />
        </div>
        <div style={{ flexGrow: 1, maxWidth: '720px' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px' }}>
            Informasi Kepesertaan JKN-BPJS
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: 1.6 }}>
            Seluruh pelayanan di SiPuskesmas **gratis** bagi pemegang kartu BPJS Aktif yang terdaftar di FKTP (Fasilitas Kesehatan Tingkat Pertama) kami. Pasien non-BPJS (Umum) dikenakan tarif retribusi sesuai Perda yang berlaku (rata-rata Rp10.000 - Rp15.000).
          </p>
        </div>
        <div style={{ flexShrink: 0 }}>
          <span className="badge badge-success" style={{ fontSize: '0.8rem', padding: '6px 14px' }}>BPJS AKTIF = GRATIS</span>
        </div>
      </div>

      {/* Service Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '32px',
        marginBottom: '64px'
      }} className="services-grid">
        {clinicsData.filter(c => c.isActive).map((clinic) => {
          // Get doctors in this clinic
          const clinicDoctors = doctorsData.filter(d => d.clinicId === clinic.id && d.status === 'Aktif');

          return (
            <div key={clinic.id} className="card" style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '32px',
              gap: '24px'
            }} className="service-card-responsive">
              
              {/* Left/Top Column: Info & Title */}
              <div style={{ flexGrow: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{
                    backgroundColor: 'var(--primary-light)',
                    padding: '12px',
                    borderRadius: '12px',
                    display: 'flex'
                  }}>
                    {renderIcon(clinic.icon)}
                  </div>
                  <div>
                    <h2 style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                      {clinic.name}
                    </h2>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                      {clinic.room}
                    </span>
                  </div>
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '24px' }}>
                  {clinic.description}
                </p>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  backgroundColor: 'var(--background)',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  width: 'fit-content',
                  border: '1px solid var(--surface-border)',
                  color: 'var(--text-main)'
                }}>
                  <Icons.Clock size={16} style={{ color: 'var(--primary)' }} />
                  <span>Jam Buka: {clinic.hours}</span>
                </div>
              </div>

              {/* Right/Bottom Column: Doctors & Register Button */}
              <div style={{
                borderLeft: '1px solid var(--surface-border)',
                paddingLeft: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minWidth: '280px'
              }} className="doctors-panel-responsive">
                
                <div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px', letterSpacing: '0.05em' }}>
                    Dokter Bertugas
                  </h4>
                  
                  {clinicDoctors.length === 0 ? (
                    <p style={{ fontSize: '0.85rem', color: 'var(--danger)', fontStyle: 'italic' }}>
                      Tidak ada dokter aktif bertugas minggu ini.
                    </p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {clinicDoctors.map((doc) => (
                        <div key={doc.id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor: doc.gender === 'Laki-laki' ? 'var(--primary-light)' : 'var(--secondary-light)',
                            color: doc.gender === 'Laki-laki' ? 'var(--primary)' : 'var(--secondary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.8rem',
                            fontWeight: 700
                          }}>
                            {doc.gender === 'Laki-laki' ? 'Dr' : 'Bd'}
                          </div>
                          <div>
                            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>
                              {doc.name}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              Praktek: {doc.days.join(', ')} ({doc.time})
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => handleRegisterPoli(clinic.id)}
                  className="btn btn-primary"
                  style={{
                    width: '100%',
                    marginTop: '24px',
                    boxShadow: '0 4px 12px rgba(var(--primary-rgb), 0.15)'
                  }}
                >
                  Daftar di Poli Ini
                  <ArrowRight size={16} />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Visual Alur Pelayanan */}
      <section style={{ borderTop: '1px solid var(--surface-border)', paddingTop: '60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>
            Alur Pelayanan Pasien Puskesmas
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '8px auto 0' }}>
            Bagaimana cara berobat menggunakan antrean online? Ikuti 4 langkah mudah berikut.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '24px'
        }}>
          {flowSteps.map((step, idx) => (
            <div key={idx} className="card" style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--surface-border)',
              padding: '24px',
              position: 'relative'
            }}>
              {/* Step counter */}
              <div style={{
                position: 'absolute',
                top: '16px',
                right: '24px',
                fontSize: '2.5rem',
                fontWeight: 900,
                color: 'var(--primary-light)',
                lineHeight: 1
              }}>
                0{idx + 1}
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '12px', paddingRight: '40px' }}>
                {step.title}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Inline styles for responsive layout */}
      <style>{`
        @media (min-width: 768px) {
          .service-card-responsive {
            flex-direction: row !important;
          }
          .doctors-panel-responsive {
            border-left: 1px solid var(--surface-border) !important;
            border-top: none !important;
            padding-left: 32px !important;
            padding-top: 0 !important;
            width: 320px !important;
          }
        }
        @media (max-width: 767px) {
          .service-card-responsive {
            flex-direction: column !important;
          }
          .doctors-panel-responsive {
            border-left: none !important;
            border-top: 1px solid var(--surface-border) !important;
            padding-left: 0 !important;
            padding-top: 24px !important;
            width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}
