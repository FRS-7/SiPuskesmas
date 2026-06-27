// src/pages/Register.jsx
import React, { useState, useEffect } from 'react';
import { 
  UserCheck, ClipboardList, CheckCircle2, AlertCircle, 
  Printer, ArrowLeft, ArrowRight, RefreshCw, Calendar, 
  User, CreditCard, MapPin, Phone, UserCheck2, QrCode
} from 'lucide-react';
import { addRegistration } from '../data/mockData';

export default function Register({ 
  setCurrentPage, 
  selectedClinicId, 
  setSelectedClinicId,
  clinicsData, 
  doctorsData, 
  onRefreshData 
}) {
  
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  
  // Form State
  const [formData, setFormData] = useState({
    clinicId: selectedClinicId || '',
    doctorId: '',
    bookingDate: '',
    name: '',
    nik: '',
    dob: '',
    gender: 'Laki-laki',
    address: '',
    phone: '',
    bpjs: ''
  });

  // State for success ticket
  const [ticket, setTicket] = useState(null);

  // Sync prop selectedClinicId to formData
  useEffect(() => {
    if (selectedClinicId) {
      setFormData(prev => ({ 
        ...prev, 
        clinicId: selectedClinicId,
        doctorId: '' // reset doctor when clinic changes
      }));
    }
  }, [selectedClinicId]);

  // Handle clinic change to filter doctors
  const handleClinicChange = (e) => {
    const val = e.target.value;
    setSelectedClinicId(val);
    setFormData(prev => ({
      ...prev,
      clinicId: val,
      doctorId: '' // reset doctor
    }));
  };

  // Get doctors for selected clinic
  const activeDoctors = doctorsData.filter(
    d => d.clinicId === formData.clinicId && d.status === 'Aktif'
  );

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  // Day name translation for booking date validation
  const getDayName = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return days[date.getDay()];
  };

  // Validation for Step 1 (Clinic, Doctor, Date)
  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.clinicId) newErrors.clinicId = 'Poli tujuan wajib dipilih.';
    if (!formData.doctorId) newErrors.doctorId = 'Dokter pilihan wajib dipilih.';
    if (!formData.bookingDate) {
      newErrors.bookingDate = 'Tanggal kunjungan wajib ditentukan.';
    } else {
      const today = new Date();
      today.setHours(0,0,0,0);
      const chosen = new Date(formData.bookingDate);
      chosen.setHours(0,0,0,0);
      
      if (chosen < today) {
        newErrors.bookingDate = 'Tanggal kunjungan tidak boleh di masa lalu.';
      } else if (chosen.getDay() === 0) {
        newErrors.bookingDate = 'Puskesmas tutup pada hari Minggu. Silakan pilih hari lain.';
      } else {
        // Verify if selected doctor practices on this day
        const selectedDoc = doctorsData.find(d => d.id === formData.doctorId);
        if (selectedDoc) {
          const dayName = getDayName(formData.bookingDate);
          if (!selectedDoc.days.includes(dayName)) {
            newErrors.bookingDate = `${selectedDoc.name} tidak praktek pada hari ${dayName}. Praktek beliau: ${selectedDoc.days.join(', ')}.`;
          }
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validation for Step 2 (Personal Info)
  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Nama lengkap wajib diisi.';
    
    // NIK validation (16 digits)
    const nikPattern = /^\d{16}$/;
    if (!formData.nik.trim()) {
      newErrors.nik = 'NIK (Nomor Induk Kependudukan) wajib diisi.';
    } else if (!nikPattern.test(formData.nik.trim())) {
      newErrors.nik = 'NIK harus berupa 16 digit angka.';
    }

    if (!formData.dob) newErrors.dob = 'Tanggal lahir wajib diisi.';
    if (!formData.address.trim()) newErrors.address = 'Alamat lengkap wajib diisi.';
    
    // Phone validation
    const phonePattern = /^08\d{8,11}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Nomor HP aktif wajib diisi.';
    } else if (!phonePattern.test(formData.phone.trim())) {
      newErrors.phone = 'Format nomor HP tidak valid (dimulai 08..., minimal 10 digit).';
    }

    // BPJS validation (optional, but 13 digits if filled)
    if (formData.bpjs.trim()) {
      const bpjsPattern = /^\d{13}$/;
      if (!bpjsPattern.test(formData.bpjs.trim())) {
        newErrors.bpjs = 'Nomor kartu BPJS harus berupa 13 digit angka.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep2()) {
      // Create registration object
      const registrationResult = addRegistration({
        clinicId: formData.clinicId,
        doctorId: formData.doctorId,
        bookingDate: formData.bookingDate,
        name: formData.name.trim(),
        nik: formData.nik.trim(),
        dob: formData.dob,
        gender: formData.gender,
        address: formData.address.trim(),
        phone: formData.phone.trim(),
        bpjs: formData.bpjs.trim()
      });
      
      // Save created ticket
      setTicket(registrationResult);
      setStep(3);
      onRefreshData(); // refresh global states
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const resetForm = () => {
    setFormData({
      clinicId: '',
      doctorId: '',
      bookingDate: '',
      name: '',
      nik: '',
      dob: '',
      gender: 'Laki-laki',
      address: '',
      phone: '',
      bpjs: ''
    });
    setSelectedClinicId('');
    setTicket(null);
    setStep(1);
  };

  // Helpers to fetch related names
  const getClinicName = (id) => {
    const c = clinicsData.find(item => item.id === id);
    return c ? c.name : '';
  };

  const getDoctorName = (id) => {
    const d = doctorsData.find(item => item.id === id);
    return d ? d.name : '';
  };

  const getClinicRoom = (id) => {
    const c = clinicsData.find(item => item.id === id);
    return c ? c.room : '';
  };

  return (
    <div className="container" style={{ padding: '40px 24px 60px', maxWidth: '800px' }}>
      
      {/* Hide regular layouts on print */}
      <style>{`
        @media print {
          body * { visibility: hidden; background: none; }
          .printable-ticket, .printable-ticket * { visibility: visible; }
          .printable-ticket {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
          }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Steps Indicator (Not shown in Step 3 / ticket view) */}
      {!ticket && (
        <div className="steps-container no-print">
          <div className={`step-indicator ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            1
          </div>
          <div style={{ flexGrow: 1, height: '2px', backgroundColor: step > 1 ? 'var(--secondary)' : 'var(--surface-border)', zIndex: 1 }} />
          <div className={`step-indicator ${step >= 2 ? 'active' : ''}`}>
            2
          </div>
        </div>
      )}

      {/* Page Header (Not shown in ticket view) */}
      {!ticket && (
        <div style={{ textAlign: 'center', marginBottom: '32px' }} className="no-print">
          <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>
            Pendaftaran Antrean Online
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '6px' }}>
            {step === 1 ? 'Langkah 1: Pilih Klinik, Dokter & Jadwal Periksa' : 'Langkah 2: Lengkapi Data Diri Pasien'}
          </p>
        </div>
      )}

      {/* FORM STEP 1 */}
      {!ticket && step === 1 && (
        <div className="card no-print animate-slide-up">
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={20} style={{ color: 'var(--primary)' }} />
            Tujuan Pemeriksaan
          </h3>

          <div style={{ display: 'grid', gap: '20px' }}>
            
            {/* Choose Clinic */}
            <div className="form-group">
              <label className="form-label" htmlFor="clinicId">Pilih Poli Layanan <span style={{ color: 'var(--danger)' }}>*</span></label>
              <select 
                id="clinicId"
                name="clinicId"
                className="form-control"
                value={formData.clinicId}
                onChange={handleClinicChange}
                style={{ appearance: 'auto' }}
              >
                <option value="">-- Pilih Poli --</option>
                {clinicsData.filter(c => c.isActive).map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.room})</option>
                ))}
              </select>
              {errors.clinicId && <p style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertCircle size={12}/>{errors.clinicId}</p>}
            </div>

            {/* Choose Doctor */}
            <div className="form-group">
              <label className="form-label" htmlFor="doctorId">Pilih Dokter Spesialis <span style={{ color: 'var(--danger)' }}>*</span></label>
              <select 
                id="doctorId"
                name="doctorId"
                className="form-control"
                value={formData.doctorId}
                onChange={handleChange}
                disabled={!formData.clinicId}
                style={{ appearance: 'auto' }}
              >
                <option value="">-- Pilih Dokter --</option>
                {activeDoctors.map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                ))}
              </select>
              {errors.doctorId && <p style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertCircle size={12}/>{errors.doctorId}</p>}
              {!formData.clinicId && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>*Silakan pilih Poli tujuan terlebih dahulu.</p>}
            </div>

            {/* Choose Date */}
            <div className="form-group">
              <label className="form-label" htmlFor="bookingDate">Tanggal Rencana Kunjungan <span style={{ color: 'var(--danger)' }}>*</span></label>
              <input 
                id="bookingDate"
                type="date"
                name="bookingDate"
                className="form-control"
                value={formData.bookingDate}
                onChange={handleChange}
                disabled={!formData.doctorId}
                min={new Date().toISOString().split('T')[0]}
              />
              {errors.bookingDate && <p style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertCircle size={12}/>{errors.bookingDate}</p>}
              {formData.doctorId && (
                <div style={{
                  fontSize: '0.8rem',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid rgba(var(--primary-rgb), 0.1)',
                  marginTop: '8px'
                }}>
                  <strong>Jadwal Praktek Dokter terpilih:</strong> <br />
                  {doctorsData.find(d => d.id === formData.doctorId)?.days.join(', ')} ({doctorsData.find(d => d.id === formData.doctorId)?.time})
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
              <button 
                onClick={nextStep}
                className="btn btn-primary"
                style={{ padding: '12px 28px' }}
              >
                Lanjutkan
                <ArrowRight size={16} />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* FORM STEP 2 */}
      {!ticket && step === 2 && (
        <form onSubmit={handleSubmit} className="card no-print animate-slide-up">
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={20} style={{ color: 'var(--primary)' }} />
            Data Diri Pasien
          </h3>

          <div style={{ display: 'grid', gap: '20px' }}>
            
            {/* NIK */}
            <div className="form-group">
              <label className="form-label" htmlFor="nik">Nomor Induk Kependudukan (NIK) <span style={{ color: 'var(--danger)' }}>*</span></label>
              <input 
                id="nik"
                type="text"
                name="nik"
                placeholder="16 Digit Nomor KTP Pasien"
                className="form-control"
                maxLength={16}
                value={formData.nik}
                onChange={handleChange}
              />
              {errors.nik && <p style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertCircle size={12}/>{errors.nik}</p>}
            </div>

            {/* Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="name">Nama Lengkap Pasien <span style={{ color: 'var(--danger)' }}>*</span></label>
              <input 
                id="name"
                type="text"
                name="name"
                placeholder="Sesuai KTP/Kartu Keluarga"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <p style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertCircle size={12}/>{errors.name}</p>}
            </div>

            <div className="form-row">
              {/* DOB */}
              <div className="form-group">
                <label className="form-label" htmlFor="dob">Tanggal Lahir <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input 
                  id="dob"
                  type="date"
                  name="dob"
                  className="form-control"
                  value={formData.dob}
                  onChange={handleChange}
                />
                {errors.dob && <p style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertCircle size={12}/>{errors.dob}</p>}
              </div>

              {/* Gender */}
              <div className="form-group">
                <label className="form-label" htmlFor="gender">Jenis Kelamin <span style={{ color: 'var(--danger)' }}>*</span></label>
                <select 
                  id="gender"
                  name="gender"
                  className="form-control"
                  value={formData.gender}
                  onChange={handleChange}
                  style={{ appearance: 'auto' }}
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
            </div>

            {/* Address */}
            <div className="form-group">
              <label className="form-label" htmlFor="address">Alamat Lengkap <span style={{ color: 'var(--danger)' }}>*</span></label>
              <textarea 
                id="address"
                name="address"
                placeholder="Nama Jalan, No. Rumah, RT/RW, Kelurahan, Kecamatan"
                className="form-control"
                rows={3}
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && <p style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertCircle size={12}/>{errors.address}</p>}
            </div>

            <div className="form-row">
              {/* Phone */}
              <div className="form-group">
                <label className="form-label" htmlFor="phone">Nomor HP Aktif <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input 
                  id="phone"
                  type="text"
                  name="phone"
                  placeholder="Contoh: 081234567890"
                  className="form-control"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && <p style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertCircle size={12}/>{errors.phone}</p>}
              </div>

              {/* BPJS Number (Optional) */}
              <div className="form-group">
                <label className="form-label" htmlFor="bpjs">Nomor BPJS Kesehatan <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Opsional)</span></label>
                <input 
                  id="bpjs"
                  type="text"
                  name="bpjs"
                  placeholder="13 Digit No Kartu BPJS (Jika ada)"
                  className="form-control"
                  maxLength={13}
                  value={formData.bpjs}
                  onChange={handleChange}
                />
                {errors.bpjs && <p style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertCircle size={12}/>{errors.bpjs}</p>}
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
              <button 
                type="button"
                onClick={prevStep}
                className="btn btn-outline"
                style={{ padding: '12px 24px' }}
              >
                <ArrowLeft size={16} />
                Sebelumnya
              </button>
              <button 
                type="submit"
                className="btn btn-secondary"
                style={{ padding: '12px 28px', backgroundColor: 'var(--secondary)' }}
              >
                Kirim Pendaftaran
                <UserCheck size={16} />
              </button>
            </div>

          </div>
        </form>
      )}

      {/* VIRTUAL TICKET / SUCCESS SCREEN (STEP 3) */}
      {ticket && (
        <div className="animate-scale-in printable-ticket" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* Success Banner */}
          <div className="no-print" style={{ textAlign: 'center', padding: '16px', backgroundColor: 'var(--success-light)', border: '1px solid rgba(22, 163, 74, 0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <CheckCircle2 size={24} style={{ color: 'var(--success)' }} />
            <span style={{ color: 'var(--success)', fontWeight: 700 }}>Pendaftaran Online Sukses! Tiket Antrean Berhasil Dibuat.</span>
          </div>

          {/* Ticket Body Card */}
          <div className="ticket-wrapper">
            
            {/* Ticket Header */}
            <div className="ticket-top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>
                  SiPuskesmas
                </h2>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Bandung • (022) 7654-321 • Terakreditasi Paripurna
                </p>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  Dicetak pada: {new Date(ticket.createdAt).toLocaleString('id-ID')}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="badge badge-success" style={{ fontSize: '0.8rem' }}>
                  {ticket.bpjs ? 'Kategori BPJS' : 'Kategori UMUM'}
                </span>
                <p style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>
                  ID: {ticket.id}
                </p>
              </div>
            </div>

            {/* Queue Highlight */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              backgroundColor: 'var(--background)',
              borderRadius: '12px',
              border: '1.5px solid var(--surface-border)',
              margin: '16px 0',
              textAlign: 'center'
            }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Nomor Antrean Anda
              </p>
              <h1 style={{ fontSize: '4.5rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--primary)', margin: '8px 0', lineHeight: 1 }}>
                {ticket.queueNumber}
              </h1>
              <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '4px' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Klinik / Poli:</span>
                  <p style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-main)' }}>{getClinicName(ticket.clinicId)} ({getClinicRoom(ticket.clinicId)})</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Dokter:</span>
                  <p style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-main)' }}>{getDoctorName(ticket.doctorId)}</p>
                </div>
              </div>
            </div>

            {/* Ticket Details */}
            <div className="ticket-bottom" style={{ display: 'grid', gridTemplateColumns: '1fr', mdTemplateColumns: '1.2fr 0.8fr', gap: '24px' }} className="ticket-detail-grid">
              
              {/* Patient Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Detail Kunjungan & Pasien
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '100px 10px 1fr', gap: '8px 4px', fontSize: '0.88rem' }}>
                  <span>Nama Pasien</span><span>:</span><strong style={{ color: 'var(--text-main)' }}>{ticket.name}</strong>
                  <span>NIK</span><span>:</span><span>{ticket.nik}</span>
                  <span>Jenis Kelamin</span><span>:</span><span>{ticket.gender}</span>
                  <span>No. HP</span><span>:</span><span>{ticket.phone}</span>
                  {ticket.bpjs && (
                    <><span>No. BPJS</span><span>:</span><span style={{ fontWeight: 600, color: 'var(--secondary)' }}>{ticket.bpjs}</span></>
                  )}
                  <span>Tanggal Periksa</span><span>:</span><strong style={{ color: 'var(--primary)' }}>{new Date(ticket.bookingDate).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong>
                </div>
              </div>

              {/* QR and Verification */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                borderLeft: '1px solid var(--surface-border)',
                paddingLeft: '24px'
              }} className="qr-panel-responsive">
                <div style={{
                  border: '1.5px solid var(--surface-border)',
                  padding: '12px',
                  borderRadius: '12px',
                  backgroundColor: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
                }}>
                  {/* Virtual QR Code styling using styled CSS */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' }}>
                    <QrCode size={100} style={{ color: '#000' }} />
                  </div>
                </div>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '10px', maxWidth: '180px' }}>
                  Tunjukkan QR Code ini di loket verifikasi sesampainya di Puskesmas.
                </p>
              </div>

            </div>

            {/* Instruction Warning */}
            <div style={{
              marginTop: '32px',
              padding: '12px 16px',
              borderRadius: '8px',
              backgroundColor: 'var(--warning-light)',
              border: '1px solid rgba(217, 119, 6, 0.2)',
              fontSize: '0.8rem',
              color: 'var(--warning)',
              lineHeight: 1.5
            }}>
              <strong>Pemberitahuan Penting:</strong> Pasien diharapkan hadir **15 menit** sebelum jam pelayanan dokter dimulai. Bawalah fotokopi KTP/KK serta Kartu BPJS asli (apabila mendaftar dengan BPJS). Antrean akan otomatis batal jika tidak hadir di loket pada hari kunjungan.
            </div>

          </div>

          {/* Prints Action buttons */}
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }} className="no-print">
            <button 
              onClick={resetForm}
              className="btn btn-outline"
              style={{ minWidth: '160px' }}
            >
              <RefreshCw size={16} />
              Daftar Pasien Baru
            </button>
            <button 
              onClick={handlePrint}
              className="btn btn-secondary"
              style={{ minWidth: '160px', backgroundColor: 'var(--secondary)' }}
            >
              <Printer size={16} />
              Cetak Tiket (Print)
            </button>
          </div>

        </div>
      )}

      {/* Inline styling helper for ticket responsive details */}
      <style>{`
        @media (min-width: 768px) {
          .ticket-detail-grid {
            grid-template-columns: 1.2fr 0.8fr !important;
          }
          .qr-panel-responsive {
            border-left: 1px solid var(--surface-border) !important;
            border-top: none !important;
            padding-left: 24px !important;
            padding-top: 0 !important;
          }
        }
        @media (max-width: 767px) {
          .ticket-detail-grid {
            grid-template-columns: 1fr !important;
          }
          .qr-panel-responsive {
            border-left: none !important;
            border-top: 1px solid var(--surface-border) !important;
            padding-left: 0 !important;
            padding-top: 24px !important;
            margin-top: 12px;
          }
        }
      `}</style>

    </div>
  );
}
