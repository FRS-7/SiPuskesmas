// src/pages/AdminDashboard.jsx
import React, { useState } from 'react';
import { 
  Lock, LayoutDashboard, Users, UserCheck, Clock, CheckCircle2, 
  Search, Filter, RefreshCw, Eye, Power, Edit3, Save, X, Calendar, 
  Activity, Settings, ClipboardCheck, Ban, Trash2, Printer
} from 'lucide-react';
import { 
  updateRegistrationStatus, 
  updateDoctorSchedule, 
  updateClinicDetails 
} from '../data/mockData';

export default function AdminDashboard({ 
  clinicsData, 
  doctorsData, 
  registrationsData, 
  onRefreshData 
}) {
  
  // Auth States
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dashboard Sub-navigation Tabs
  const [activeTab, setActiveTab] = useState('queue'); // 'queue' | 'doctors' | 'services'
  
  // Search & Filter States for Patient Log
  const [queueSearch, setQueueSearch] = useState('');
  const [queuePoliFilter, setQueuePoliFilter] = useState('all');
  const [queueStatusFilter, setQueueStatusFilter] = useState('all');

  // Edit Doctor Schedule Modal State
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [editDays, setEditDays] = useState([]);

  // Edit Clinic Details Modal State
  const [editingClinic, setEditingClinic] = useState(null);
  const [editHours, setEditHours] = useState('');
  const [editIsActive, setEditIsActive] = useState(true);

  // Authentication Login Handler
  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() === 'admin' && password === 'admin123') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Username atau password salah! Hubungi IT Support.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
  };

  // Helper getters
  const getClinicName = (id) => {
    const c = clinicsData.find(item => item.id === id);
    return c ? c.name : '';
  };

  const getDoctorName = (id) => {
    const d = doctorsData.find(item => item.id === id);
    return d ? d.name : '';
  };

  // Metrics Calculations
  const totalRegistrationsCount = registrationsData.length;
  const pendingCount = registrationsData.filter(r => r.status === 'Menunggu').length;
  const callingCount = registrationsData.filter(r => r.status === 'Dipanggil').length;
  const completedCount = registrationsData.filter(r => r.status === 'Selesai').length;

  // Filtered Patient Queue List
  const filteredRegistrations = registrationsData.filter(reg => {
    const matchesSearch = reg.name.toLowerCase().includes(queueSearch.toLowerCase()) || 
                          reg.id.toLowerCase().includes(queueSearch.toLowerCase()) ||
                          reg.nik.includes(queueSearch);
    const matchesPoli = queuePoliFilter === 'all' || reg.clinicId === queuePoliFilter;
    const matchesStatus = queueStatusFilter === 'all' || reg.status === queueStatusFilter;
    return matchesSearch && matchesPoli && matchesStatus;
  });

  // Action: Change Patient Queue Status
  const handleStatusChange = (regId, nextStatus) => {
    updateRegistrationStatus(regId, nextStatus);
    onRefreshData(); // Sync parent database states
  };

  // Action: Open Edit Doctor Schedule
  const openEditDoctor = (doc) => {
    setEditingDoctor(doc);
    setEditDays(doc.days);
  };

  const toggleEditDay = (day) => {
    if (editDays.includes(day)) {
      setEditDays(editDays.filter(d => d !== day));
    } else {
      setEditDays([...editDays, day]);
    }
  };

  const handleSaveDoctorDays = () => {
    if (editingDoctor) {
      updateDoctorSchedule(editingDoctor.id, editDays);
      setEditingDoctor(null);
      onRefreshData();
    }
  };

  // Action: Open Edit Clinic details
  const openEditClinic = (clinic) => {
    setEditingClinic(clinic);
    setEditHours(clinic.hours);
    setEditIsActive(clinic.isActive);
  };

  const handleSaveClinic = () => {
    if (editingClinic) {
      updateClinicDetails(editingClinic.id, {
        hours: editHours,
        isActive: editIsActive
      });
      setEditingClinic(null);
      onRefreshData();
    }
  };

  // 1. ADMIN LOGIN COMPONENT
  if (!isAuthenticated) {
    return (
      <div className="container" style={{ padding: '60px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 200px)' }}>
        <div className="card" style={{ maxWidth: '420px', width: '100%', padding: '40px 32px', border: '1px solid var(--surface-border)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.1)' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{
              display: 'inline-flex',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              padding: '16px',
              borderRadius: '50%',
              marginBottom: '16px'
            }}>
              <Lock size={32} />
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
              Portal Admin
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '6px' }}>
              Silakan login untuk mengakses data antrean & jadwal.
            </p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'grid', gap: '20px' }}>
            {loginError && (
              <div style={{
                backgroundColor: 'var(--danger-light)',
                border: '1px solid rgba(225, 29, 72, 0.2)',
                borderRadius: '8px',
                padding: '10px 14px',
                fontSize: '0.8rem',
                color: 'var(--danger)',
                fontWeight: 600
              }}>
                {loginError}
              </div>
            )}
            
            <div className="form-group">
              <label className="form-label" htmlFor="username">Username</label>
              <input 
                id="username"
                type="text"
                className="form-control"
                placeholder="Masukkan username (admin)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input 
                id="password"
                type="password"
                className="form-control"
                placeholder="Masukkan password (admin123)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
              Login Sistem
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 2. MAIN ADMIN DASHBOARD COMPONENT (Authenticated)
  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 60px' }}>
      
      {/* Header Panel */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '32px',
        borderBottom: '1px solid var(--surface-border)',
        paddingBottom: '20px'
      }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-heading)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <LayoutDashboard style={{ color: 'var(--primary)' }} />
            Dashboard Administrasi
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Kelola antrean online, ubah jadwal dokter bertugas, dan pantau status poli layanan.
          </p>
        </div>
        <button 
          onClick={handleLogout}
          className="btn btn-outline btn-sm"
          style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}
        >
          <Power size={14} />
          Keluar (Logout)
        </button>
      </div>

      {/* Metrics Row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        {/* Total Metric */}
        <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '12px', borderRadius: '12px' }}>
            <Users size={24} />
          </div>
          <div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-main)', lineHeight: 1.1 }}>
              {totalRegistrationsCount}
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 700 }}>Total Pendaftar</div>
          </div>
        </div>

        {/* Pending Metric */}
        <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ backgroundColor: 'var(--warning-light)', color: 'var(--warning)', padding: '12px', borderRadius: '12px' }}>
            <Clock size={24} />
          </div>
          <div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-main)', lineHeight: 1.1 }}>
              {pendingCount}
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 700 }}>Menunggu</div>
          </div>
        </div>

        {/* Calling Metric */}
        <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ backgroundColor: 'rgba(2, 132, 199, 0.1)', color: 'var(--info)', padding: '12px', borderRadius: '12px' }}>
            <Activity size={24} className="pulse-info" />
          </div>
          <div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-main)', lineHeight: 1.1 }}>
              {callingCount}
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 700 }}>Sedang Dipanggil</div>
          </div>
        </div>

        {/* Completed Metric */}
        <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)', padding: '12px', borderRadius: '12px' }}>
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-main)', lineHeight: 1.1 }}>
              {completedCount}
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 700 }}>Selesai Dilayani</div>
          </div>
        </div>
      </div>

      {/* Dashboard Section Switcher tabs */}
      <div style={{
        display: 'flex',
        gap: '8px',
        borderBottom: '2px solid var(--surface-border)',
        marginBottom: '28px',
        overflowX: 'auto',
        paddingBottom: '2px'
      }}>
        <button 
          onClick={() => setActiveTab('queue')}
          style={{
            padding: '12px 20px',
            border: 'none',
            background: 'none',
            fontSize: '0.95rem',
            fontWeight: 700,
            cursor: 'pointer',
            color: activeTab === 'queue' ? 'var(--primary)' : 'var(--text-muted)',
            borderBottom: activeTab === 'queue' ? '3px solid var(--primary)' : '3px solid transparent',
            marginBottom: '-5px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Users size={16} />
          Antrean Pasien ({registrationsData.filter(r => r.status === 'Menunggu' || r.status === 'Dipanggil').length})
        </button>

        <button 
          onClick={() => setActiveTab('doctors')}
          style={{
            padding: '12px 20px',
            border: 'none',
            background: 'none',
            fontSize: '0.95rem',
            fontWeight: 700,
            cursor: 'pointer',
            color: activeTab === 'doctors' ? 'var(--primary)' : 'var(--text-muted)',
            borderBottom: activeTab === 'doctors' ? '3px solid var(--primary)' : '3px solid transparent',
            marginBottom: '-5px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Calendar size={16} />
          Konfigurasi Jadwal Dokter
        </button>

        <button 
          onClick={() => setActiveTab('services')}
          style={{
            padding: '12px 20px',
            border: 'none',
            background: 'none',
            fontSize: '0.95rem',
            fontWeight: 700,
            cursor: 'pointer',
            color: activeTab === 'services' ? 'var(--primary)' : 'var(--text-muted)',
            borderBottom: activeTab === 'services' ? '3px solid var(--primary)' : '3px solid transparent',
            marginBottom: '-5px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Settings size={16} />
          Status Poli Layanan
        </button>
      </div>

      {/* TAB 1: PATIENT QUEUE LOGGER */}
      {activeTab === 'queue' && (
        <div className="animate-slide-up" style={{ display: 'grid', gap: '24px' }}>
          
          {/* Filters Area */}
          <div className="card" style={{ padding: '20px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'var(--surface)' }}>
            
            {/* Search Input */}
            <div style={{ position: 'relative', flexGrow: 1, maxWidth: '300px', minWidth: '220px' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text"
                placeholder="Cari Nama/Ticket ID/NIK..."
                className="form-control"
                value={queueSearch}
                onChange={(e) => setQueueSearch(e.target.value)}
                style={{ paddingLeft: '38px', paddingRight: '12px', height: '40px', fontSize: '0.88rem' }}
              />
            </div>

            {/* Select Poli Filter */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Filter size={14} style={{ color: 'var(--text-muted)' }} />
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Filter Poli:</span>
              </div>
              <select 
                className="form-control" 
                value={queuePoliFilter} 
                onChange={(e) => setQueuePoliFilter(e.target.value)}
                style={{ width: '150px', height: '40px', fontSize: '0.85rem', padding: '0 8px', appearance: 'auto' }}
              >
                <option value="all">Semua Poli</option>
                {clinicsData.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>

              {/* Select Status Filter */}
              <select 
                className="form-control" 
                value={queueStatusFilter} 
                onChange={(e) => setQueueStatusFilter(e.target.value)}
                style={{ width: '150px', height: '40px', fontSize: '0.85rem', padding: '0 8px', appearance: 'auto' }}
              >
                <option value="all">Semua Status</option>
                <option value="Menunggu">Menunggu</option>
                <option value="Dipanggil">Dipanggil</option>
                <option value="Selesai">Selesai</option>
                <option value="Dibatalkan">Dibatalkan</option>
              </select>
            </div>

          </div>

          {/* Queue Logs Table */}
          <div className="custom-table-container">
            {filteredRegistrations.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                Tidak ada data antrean pasien yang cocok.
              </div>
            ) : (
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>No. Antrean</th>
                    <th>Ticket ID / Nama</th>
                    <th>Poli & Dokter</th>
                    <th>Rencana Kunjungan</th>
                    <th>Jenis Pelanggan</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'center' }}>Aksi Kelola Antrean</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRegistrations.map((reg) => (
                    <tr key={reg.id} style={{ 
                      backgroundColor: reg.status === 'Dipanggil' ? 'rgba(2, 132, 199, 0.05)' : 'transparent',
                      borderLeft: reg.status === 'Dipanggil' ? '4px solid var(--info)' : 'none'
                    }}>
                      {/* Queue Number */}
                      <td style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--primary)' }}>
                        {reg.queueNumber}
                      </td>
                      
                      {/* Ticket & Name */}
                      <td>
                        <strong style={{ display: 'block', color: 'var(--text-main)' }}>{reg.name}</strong>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>ID: {reg.id} | NIK: {reg.nik}</span>
                      </td>

                      {/* Poli & Doctor */}
                      <td>
                        <span style={{ display: 'block', fontWeight: 600 }}>{getClinicName(reg.clinicId)}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{getDoctorName(reg.doctorId)}</span>
                      </td>

                      {/* Date */}
                      <td style={{ fontSize: '0.85rem' }}>
                        {new Date(reg.bookingDate).toLocaleDateString('id-ID', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </td>

                      {/* BPJS / Umum */}
                      <td>
                        <span className={`badge ${reg.bpjs ? 'badge-primary' : 'badge-info'}`}>
                          {reg.bpjs ? 'BPJS' : 'Umum'}
                        </span>
                        {reg.bpjs && <span style={{ display: 'block', fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '2px' }}>No: {reg.bpjs}</span>}
                      </td>

                      {/* Status */}
                      <td>
                        <span className={`badge ${
                          reg.status === 'Menunggu' ? 'badge-warning' : 
                          reg.status === 'Dipanggil' ? 'badge-info' : 
                          reg.status === 'Selesai' ? 'badge-success' : 'badge-danger'
                        }`}>
                          {reg.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                          {reg.status === 'Menunggu' && (
                            <button 
                              onClick={() => handleStatusChange(reg.id, 'Dipanggil')}
                              className="btn btn-ghost btn-sm"
                              style={{ color: 'var(--info)', border: '1px solid rgba(2, 132, 199, 0.3)', padding: '6px 10px', fontSize: '0.78rem' }}
                            >
                              Panggil Pasien
                            </button>
                          )}
                          
                          {reg.status === 'Dipanggil' && (
                            <button 
                              onClick={() => handleStatusChange(reg.id, 'Selesai')}
                              className="btn btn-ghost btn-sm"
                              style={{ color: 'var(--success)', border: '1px solid rgba(22, 163, 74, 0.3)', padding: '6px 10px', fontSize: '0.78rem', backgroundColor: 'var(--success-light)' }}
                            >
                              Selesai Dilayani
                            </button>
                          )}

                          {(reg.status === 'Menunggu' || reg.status === 'Dipanggil') && (
                            <button 
                              onClick={() => handleStatusChange(reg.id, 'Dibatalkan')}
                              className="btn btn-ghost btn-sm"
                              style={{ color: 'var(--danger)', border: '1px solid rgba(225, 29, 72, 0.2)', padding: '6px 10px', fontSize: '0.78rem' }}
                            >
                              Batalkan
                            </button>
                          )}

                          {/* Print details shortcut */}
                          <button 
                            onClick={() => {
                              // Simulate printing this ticket
                              const printWindow = window.open('', '_blank');
                              printWindow.document.write(`
                                <html>
                                <head><title>Cetak Antrean ${reg.queueNumber}</title></head>
                                <body style="font-family:sans-serif; text-align:center; padding: 40px;">
                                  <h2>SIPUSKESMAS</h2>
                                  <hr/>
                                  <p>Nomor Antrean Anda</p>
                                  <h1 style="font-size: 72px; margin: 10px 0;">${reg.queueNumber}</h1>
                                  <p><strong>Poli:</strong> ${getClinicName(reg.clinicId)}</p>
                                  <p><strong>Dokter:</strong> ${getDoctorName(reg.doctorId)}</p>
                                  <p><strong>Nama:</strong> ${reg.name} (ID: ${reg.id})</p>
                                  <p><strong>Tanggal Kunjungan:</strong> ${reg.bookingDate}</p>
                                  <hr/>
                                  <p style="font-size:12px;">Harap datang 15 menit lebih awal untuk verifikasi berkas.</p>
                                  <script>window.print(); window.close();</script>
                                </body>
                                </html>
                              `);
                              printWindow.document.close();
                            }}
                            className="btn btn-ghost btn-sm"
                            style={{ padding: '6px 8px' }}
                            title="Cetak Tiket Antrean"
                          >
                            <Printer size={14} />
                          </button>

                          {(reg.status === 'Selesai' || reg.status === 'Dibatalkan') && (
                            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>Tercatat</span>
                          )}
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: DOCTOR SCHEDULE CONFIGURATOR */}
      {activeTab === 'doctors' && (
        <div className="animate-slide-up" style={{ display: 'grid', gap: '24px' }}>
          <div className="card">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '8px' }}>Daftar Praktek & Jadwal Dokter</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '24px' }}>
              Atur hari-hari bertugas bagi para dokter medis di Puskesmas. Hari praktek yang dicentang di sini akan otomatis membatasi/mengizinkan booking online di form pendaftaran pasien secara real-time.
            </p>

            <div className="custom-table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Nama Dokter</th>
                    <th>Poli / Spesialisasi</th>
                    <th>Jam Praktek</th>
                    <th>Hari Bertugas</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'center' }}>Aksi Edit</th>
                  </tr>
                </thead>
                <tbody>
                  {doctorsData.map((doc) => (
                    <tr key={doc.id}>
                      <td style={{ fontWeight: 700, color: 'var(--text-main)' }}>{doc.name}</td>
                      <td>
                        <strong style={{ display: 'block' }}>{getClinicName(doc.clinicId)}</strong>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{doc.specialty}</span>
                      </td>
                      <td style={{ fontSize: '0.85rem' }}>{doc.time}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                          {doc.days.map((day, i) => (
                            <span key={i} className="badge badge-primary" style={{ fontSize: '0.7rem', textTransform: 'none', padding: '3px 8px' }}>
                              {day}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${doc.status === 'Aktif' ? 'badge-success' : 'badge-danger'}`}>
                          {doc.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <button 
                          onClick={() => openEditDoctor(doc)}
                          className="btn btn-ghost btn-sm"
                          style={{ color: 'var(--primary)', border: '1px solid rgba(var(--primary-rgb), 0.3)', padding: '6px 12px', fontSize: '0.8rem' }}
                        >
                          <Edit3 size={12} style={{ marginRight: '4px' }} />
                          Ubah Jadwal
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SERVICES STATUS TOGGLER */}
      {activeTab === 'services' && (
        <div className="animate-slide-up" style={{ display: 'grid', gap: '24px' }}>
          <div className="card">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '8px' }}>Kelola Poli Layanan & Ruangan</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '24px' }}>
              Aktifkan atau nonaktifkan poli pelayanan klinis. Poli yang diatur "Tutup" (Nonaktif) tidak akan muncul di form pendaftaran online pasien.
            </p>

            <div className="custom-table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Nama Poli</th>
                    <th>Lokasi Ruangan</th>
                    <th>Jam Operasional</th>
                    <th>Status Layanan</th>
                    <th style={{ textAlign: 'center' }}>Aksi Kelola</th>
                  </tr>
                </thead>
                <tbody>
                  {clinicsData.map((clinic) => (
                    <tr key={clinic.id}>
                      <td style={{ fontWeight: 800, color: 'var(--text-main)' }}>{clinic.name}</td>
                      <td style={{ fontSize: '0.85rem' }}>{clinic.room}</td>
                      <td style={{ fontSize: '0.85rem' }}>{clinic.hours}</td>
                      <td>
                        <span className={`badge ${clinic.isActive ? 'badge-success' : 'badge-danger'}`}>
                          {clinic.isActive ? 'BUKA' : 'TUTUP / NONAKTIF'}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <button 
                          onClick={() => openEditClinic(clinic)}
                          className="btn btn-ghost btn-sm"
                          style={{ color: 'var(--primary)', border: '1px solid rgba(var(--primary-rgb), 0.3)', padding: '6px 12px', fontSize: '0.8rem' }}
                        >
                          <Settings size={12} style={{ marginRight: '4px' }} />
                          Ubah Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* POPUP MODAL: EDIT DOCTOR DAYS */}
      {editingDoctor && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '500px' }}>
            <button className="modal-close" onClick={() => setEditingDoctor(null)}><X size={18} /></button>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '16px', borderBottom: '1px solid var(--surface-border)', paddingBottom: '12px' }}>
              Ubah Jadwal Bertugas Dokter
            </h3>
            
            <p style={{ fontSize: '0.9rem', marginBottom: '16px' }}>
              Dokter: <strong>{editingDoctor.name}</strong> ({editingDoctor.specialty})
            </p>

            <div style={{ marginBottom: '24px' }}>
              <label className="form-label" style={{ marginBottom: '10px', display: 'block' }}>Centang Hari Praktek:</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'].map((day) => {
                  const isChecked = editDays.includes(day);
                  return (
                    <label 
                      key={day} 
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 14px',
                        border: `1.5px solid ${isChecked ? 'var(--primary)' : 'var(--surface-border)'}`,
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        backgroundColor: isChecked ? 'var(--primary-light)' : 'transparent',
                        transition: 'all var(--transition-fast)'
                      }}
                    >
                      <input 
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleEditDay(day)}
                        style={{ cursor: 'pointer', accentColor: 'var(--primary)' }}
                      />
                      {day}
                    </label>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button onClick={() => setEditingDoctor(null)} className="btn btn-outline btn-sm">Batal</button>
              <button onClick={handleSaveDoctorDays} className="btn btn-secondary btn-sm" style={{ backgroundColor: 'var(--secondary)' }}>
                <Save size={14} /> Simpan Jadwal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POPUP MODAL: EDIT CLINIC STATUS */}
      {editingClinic && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '500px' }}>
            <button className="modal-close" onClick={() => setEditingClinic(null)}><X size={18} /></button>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '16px', borderBottom: '1px solid var(--surface-border)', paddingBottom: '12px' }}>
              Ubah Pengaturan Poli
            </h3>

            <div style={{ display: 'grid', gap: '20px', marginBottom: '24px' }}>
              <div>
                Poli Layanan: <strong>{editingClinic.name}</strong> ({editingClinic.room})
              </div>

              {/* Edit operational hours */}
              <div className="form-group">
                <label className="form-label" htmlFor="editHours">Jam Operasional / Jam Buka</label>
                <input 
                  id="editHours"
                  type="text"
                  className="form-control"
                  value={editHours}
                  onChange={(e) => setEditHours(e.target.value)}
                />
              </div>

              {/* Toggle isActive status */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'block', marginBottom: '8px' }}>Status Operasional Poli</label>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600 }}>
                    <input 
                      type="radio" 
                      name="isActiveRadio" 
                      checked={editIsActive === true} 
                      onChange={() => setEditIsActive(true)}
                      style={{ accentColor: 'var(--success)' }}
                    />
                    <span style={{ color: 'var(--success)' }}>Aktif / Buka Layanan</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600 }}>
                    <input 
                      type="radio" 
                      name="isActiveRadio" 
                      checked={editIsActive === false} 
                      onChange={() => setEditIsActive(false)}
                      style={{ accentColor: 'var(--danger)' }}
                    />
                    <span style={{ color: 'var(--danger)' }}>Nonaktif / Tutup Poli</span>
                  </label>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button onClick={() => setEditingClinic(null)} className="btn btn-outline btn-sm">Batal</button>
              <button onClick={handleSaveClinic} className="btn btn-secondary btn-sm" style={{ backgroundColor: 'var(--secondary)' }}>
                <Save size={14} /> Simpan Pengaturan
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
