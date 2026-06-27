// src/pages/Schedule.jsx
import React, { useState } from 'react';
import { Search, Calendar, Check, X, Clock, MapPin, ArrowRight } from 'lucide-react';

export default function Schedule({ 
  setCurrentPage, 
  setSelectedClinicId,
  clinicsData, 
  doctorsData,
  onBookDoctor
}) {
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPoli, setSelectedPoli] = useState('all');

  const daysOfWeek = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  // Filter doctors based on search & poli
  const filteredDoctors = doctorsData.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPoli = selectedPoli === 'all' || doc.clinicId === selectedPoli;
    return matchesSearch && matchesPoli;
  });

  const getClinicName = (clinicId) => {
    const c = clinicsData.find(item => item.id === clinicId);
    return c ? c.name : '';
  };

  const getClinicRoom = (clinicId) => {
    const c = clinicsData.find(item => item.id === clinicId);
    return c ? c.room : '';
  };

  const handleBookDoctorClick = (doc) => {
    // Notify parent to pre-select clinic and doctor
    onBookDoctor(doc.clinicId, doc.id);
    setCurrentPage('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 60px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-heading)', fontWeight: 800, marginBottom: '12px' }}>
          Jadwal Praktek Dokter
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
          Cari dokter spesialis kami dan jadwalkan kunjungan Anda dengan mudah melalui pemesanan antrean online.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel" style={{
        padding: '24px',
        borderRadius: 'var(--radius-md)',
        marginBottom: '40px',
        border: '1px solid var(--surface-border)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        
        {/* Search input */}
        <div style={{
          position: 'relative',
          flexGrow: 1,
          maxWidth: '400px',
          minWidth: '260px'
        }}>
          <Search size={18} style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)'
          }} />
          <input 
            type="text"
            className="form-control"
            placeholder="Cari nama dokter atau keahlian..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '48px', borderRadius: '12px' }}
          />
        </div>

        {/* Poli select filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)' }}>Poli Layanan:</span>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setSelectedPoli('all')}
              className={`btn btn-sm ${selectedPoli === 'all' ? 'btn-primary' : 'btn-outline'}`}
              style={{ borderRadius: '20px' }}
            >
              Semua Poli
            </button>
            {clinicsData.filter(c => c.isActive).map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedPoli(c.id)}
                className={`btn btn-sm ${selectedPoli === c.id ? 'btn-primary' : 'btn-outline'}`}
                style={{ borderRadius: '20px' }}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Doctor Schedule List Grid */}
      {filteredDoctors.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>👨‍⚕️</div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Dokter Tidak Ditemukan</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Cobalah mencari kata kunci lain atau pilih filter poli yang berbeda.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '24px'
        }}>
          {filteredDoctors.map((doc) => (
            <div key={doc.id} className="card" style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
              padding: '28px',
              border: '1px solid var(--surface-border)'
            }}>
              
              {/* Profile Card Header */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      {doc.name}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 700 }}>
                      {doc.specialty}
                    </p>
                  </div>
                  <span className={`badge ${doc.status === 'Aktif' ? 'badge-success' : 'badge-danger'}`}>
                    {doc.status}
                  </span>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid var(--surface-border)', marginBottom: '16px' }} />

                {/* Place and time */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px', fontSize: '0.88rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)' }}>
                    <MapPin size={16} style={{ color: 'var(--text-muted)' }} />
                    <span>Poli: {getClinicName(doc.clinicId)} ({getClinicRoom(doc.clinicId)})</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)' }}>
                    <Clock size={16} style={{ color: 'var(--text-muted)' }} />
                    <span>Waktu: {doc.time}</span>
                  </div>
                </div>

                {/* Days of week matrix */}
                <div style={{ marginBottom: '24px' }}>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                    Hari Praktek
                  </h4>
                  <div style={{
                    display: 'flex',
                    gap: '4px',
                    justifyContent: 'space-between',
                    backgroundColor: 'var(--background)',
                    padding: '8px',
                    borderRadius: '8px',
                    border: '1px solid var(--surface-border)'
                  }}>
                    {daysOfWeek.map((day) => {
                      const isPracticing = doc.days.includes(day);
                      return (
                        <div key={day} style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '4px',
                          flexGrow: 1
                        }}>
                          <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                            {day.slice(0, 3)}
                          </span>
                          <div style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            backgroundColor: isPracticing ? 'var(--primary)' : 'rgba(0,0,0,0.05)',
                            color: isPracticing ? 'var(--text-inverse)' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.7rem'
                          }}>
                            {isPracticing ? <Check size={12} strokeWidth={3} /> : <X size={10} style={{ color: 'var(--text-muted)' }} />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* CTA Booking Button */}
              <div>
                <button
                  onClick={() => handleBookDoctorClick(doc)}
                  className="btn btn-outline"
                  disabled={doc.status !== 'Aktif'}
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    fontWeight: 700
                  }}
                >
                  Booking Dokter Ini
                  <ArrowRight size={16} />
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
