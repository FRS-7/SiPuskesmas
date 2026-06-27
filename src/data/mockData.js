// src/data/mockData.js

// Default Clinic/Poli List
export const defaultClinics = [
  {
    id: "poli-umum",
    name: "Poli Umum",
    description: "Pelayanan pemeriksaan kesehatan umum, konsultasi medis, pencegahan penyakit, dan rujukan tingkat pertama.",
    icon: "Stethoscope",
    room: "Gedung A, Ruang 101",
    hours: "Senin - Sabtu (07:30 - 13:00)",
    isActive: true
  },
  {
    id: "poli-gigi",
    name: "Poli Gigi & Mulut",
    description: "Pelayanan kesehatan gigi dan mulut termasuk tambal, cabut, pembersihan karang gigi, dan edukasi kebersihan mulut.",
    icon: "Activity",
    room: "Gedung A, Ruang 104",
    hours: "Senin - Jumat (08:00 - 12:00)",
    isActive: true
  },
  {
    id: "poli-kia",
    name: "Poli KIA & KB",
    description: "Pelayanan kesehatan ibu hamil, ibu menyusui, bayi, balita, imunisasi dasar, serta konsultasi Keluarga Berencana.",
    icon: "HeartPulse",
    room: "Gedung B, Ruang 201",
    hours: "Senin - Kamis (08:00 - 12:30)",
    isActive: true
  },
  {
    id: "poli-anak",
    name: "Poli Spesialis Anak",
    description: "Pemeriksaan tumbuh kembang anak secara komprehensif, imunisasi khusus, dan penanganan penyakit pada anak.",
    icon: "Baby",
    room: "Gedung B, Ruang 203",
    hours: "Selasa, Kamis & Sabtu (08:00 - 11:30)",
    isActive: true
  },
  {
    id: "poli-mata",
    name: "Poli Mata",
    description: "Pemeriksaan ketajaman penglihatan, skrining katarak, konsultasi mata merah/iritasi, dan resep kacamata.",
    icon: "Eye",
    room: "Gedung C, Ruang 102",
    hours: "Senin, Rabu & Jumat (08:30 - 12:00)",
    isActive: true
  }
];

// Default Doctors List
export const defaultDoctors = [
  {
    id: "dr-1",
    name: "dr. Tirta Mandira Hudhi",
    clinicId: "poli-umum",
    gender: "Laki-laki",
    days: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
    time: "07:30 - 13:00",
    status: "Aktif",
    specialty: "Dokter Umum"
  },
  {
    id: "dr-2",
    name: "dr. Gia Pratama",
    clinicId: "poli-umum",
    gender: "Laki-laki",
    days: ["Senin", "Rabu", "Jumat", "Sabtu"],
    time: "08:00 - 13:00",
    status: "Aktif",
    specialty: "Dokter Umum"
  },
  {
    id: "dr-3",
    name: "drg. Putri Rahma",
    clinicId: "poli-gigi",
    gender: "Perempuan",
    days: ["Senin", "Selasa", "Kamis"],
    time: "08:00 - 12:00",
    status: "Aktif",
    specialty: "Dokter Gigi"
  },
  {
    id: "dr-4",
    name: "drg. Oktri Manessa",
    clinicId: "poli-gigi",
    gender: "Perempuan",
    days: ["Rabu", "Jumat"],
    time: "08:00 - 12:00",
    status: "Aktif",
    specialty: "Dokter Gigi"
  },
  {
    id: "dr-5",
    name: "Bidan Novel",
    clinicId: "poli-kia",
    gender: "Perempuan",
    days: ["Senin", "Selasa", "Rabu", "Kamis"],
    time: "08:00 - 12:30",
    status: "Aktif",
    specialty: "Bidan Spesialis KB"
  },
  {
    id: "dr-6",
    name: "dr. Mesty Ariotedjo, Sp.A",
    clinicId: "poli-anak",
    gender: "Perempuan",
    days: ["Selasa", "Kamis"],
    time: "08:00 - 11:30",
    status: "Aktif",
    specialty: "Spesialis Anak"
  },
  {
    id: "dr-7",
    name: "dr. Ferdiriva Hamzah, Sp.M",
    clinicId: "poli-mata",
    gender: "Laki-laki",
    days: ["Rabu", "Jumat"],
    time: "08:30 - 12:00",
    status: "Aktif",
    specialty: "Spesialis Mata"
  }
];

// Default Registrations (Prepopulated for realism)
export const defaultRegistrations = [
  {
    id: "REG-260617001",
    queueNumber: "A-001",
    name: "Andi Wijaya",
    nik: "3273011204900003",
    dob: "1990-04-12",
    gender: "Laki-laki",
    address: "Jl. Diponegoro No. 12, Bandung",
    phone: "081234567890",
    bpjs: "0001234567890",
    clinicId: "poli-umum",
    doctorId: "dr-1",
    bookingDate: "2026-06-17",
    createdAt: "2026-06-17T08:00:00Z",
    status: "Selesai"
  },
  {
    id: "REG-260617002",
    queueNumber: "A-002",
    name: "Siti Rahmawati",
    nik: "3273015508920001",
    dob: "1992-08-15",
    gender: "Perempuan",
    address: "Jl. Pasteur Gg. H. Samsudin No. 4, Bandung",
    phone: "087789123456",
    bpjs: "",
    clinicId: "poli-umum",
    doctorId: "dr-1",
    bookingDate: "2026-06-17",
    createdAt: "2026-06-17T08:15:00Z",
    status: "Dipanggil"
  },
  {
    id: "REG-260617003",
    queueNumber: "G-001",
    name: "Budi Setiawan",
    nik: "3273022201850005",
    dob: "1985-01-22",
    gender: "Laki-laki",
    address: "Jl. Buah Batu No. 182, Bandung",
    phone: "082198765432",
    bpjs: "0009876543210",
    clinicId: "poli-gigi",
    doctorId: "dr-3",
    bookingDate: "2026-06-17",
    createdAt: "2026-06-17T08:30:00Z",
    status: "Menunggu"
  },
  {
    id: "REG-260617004",
    queueNumber: "K-001",
    name: "Dewi Lestari",
    nik: "3273034403980002",
    dob: "1998-03-04",
    gender: "Perempuan",
    address: "Jl. Dago Elos No. 90, Bandung",
    phone: "085345678901",
    bpjs: "",
    clinicId: "poli-kia",
    doctorId: "dr-5",
    bookingDate: "2026-06-17",
    createdAt: "2026-06-17T09:00:00Z",
    status: "Menunggu"
  }
];

// LOCAL STORAGE STORAGE KEY
const STORAGE_KEY = "sipuskesmas_data_v2";

// Helper to initialize and retrieve database
export const getStoredData = () => {
  if (typeof window === "undefined") return { clinics: defaultClinics, doctors: defaultDoctors, registrations: defaultRegistrations };
  
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const initialData = {
      clinics: defaultClinics,
      doctors: defaultDoctors,
      registrations: defaultRegistrations
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
  }
  
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error("Failed parsing stored data, resetting", error);
    const initialData = {
      clinics: defaultClinics,
      doctors: defaultDoctors,
      registrations: defaultRegistrations
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
  }
};

// Helper to save database
export const saveStoredData = (data) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
};

// Helper to register a new patient online
export const addRegistration = (patientData) => {
  const currentDb = getStoredData();
  
  // 1. Generate ID (REG-YYMMDDXXX)
  const today = new Date();
  const yy = String(today.getFullYear()).slice(-2);
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const dateStr = `${yy}${mm}${dd}`;
  
  // Count registrations for today to generate incremental code
  const todayRegs = currentDb.registrations.filter(r => r.id.startsWith(`REG-${dateStr}`));
  const nextNumber = String(todayRegs.length + 1).padStart(3, '0');
  const regId = `REG-${dateStr}${nextNumber}`;
  
  // 2. Generate Queue Number (Clinic Prefixes: Umum=A, Gigi=G, KIA=K, Anak=N, Mata=M)
  let prefix = "A";
  if (patientData.clinicId === "poli-gigi") prefix = "G";
  if (patientData.clinicId === "poli-kia") prefix = "K";
  if (patientData.clinicId === "poli-anak") prefix = "N";
  if (patientData.clinicId === "poli-mata") prefix = "M";
  
  // Count how many patients are registered for the selected clinic on the selected date
  const clinicDateRegs = currentDb.registrations.filter(
    r => r.clinicId === patientData.clinicId && r.bookingDate === patientData.bookingDate
  );
  const queueSeq = String(clinicDateRegs.length + 1).padStart(3, '0');
  const queueNumber = `${prefix}-${queueSeq}`;
  
  // 3. Construct new registration object
  const newReg = {
    id: regId,
    queueNumber,
    ...patientData,
    createdAt: new Date().toISOString(),
    status: "Menunggu"
  };
  
  // 4. Update and save
  currentDb.registrations.unshift(newReg); // Put newer registrations at the top
  saveStoredData(currentDb);
  
  return newReg;
};

// Helper to update registration status
export const updateRegistrationStatus = (id, newStatus) => {
  const currentDb = getStoredData();
  const index = currentDb.registrations.findIndex(r => r.id === id);
  if (index !== -1) {
    currentDb.registrations[index].status = newStatus;
    saveStoredData(currentDb);
    return currentDb.registrations[index];
  }
  return null;
};

// Helper to update doctor schedule days
export const updateDoctorSchedule = (doctorId, newDays) => {
  const currentDb = getStoredData();
  const index = currentDb.doctors.findIndex(d => d.id === doctorId);
  if (index !== -1) {
    currentDb.doctors[index].days = newDays;
    saveStoredData(currentDb);
    return currentDb.doctors[index];
  }
  return null;
};

// Helper to update clinic details
export const updateClinicDetails = (clinicId, updatedFields) => {
  const currentDb = getStoredData();
  const index = currentDb.clinics.findIndex(c => c.id === clinicId);
  if (index !== -1) {
    currentDb.clinics[index] = { ...currentDb.clinics[index], ...updatedFields };
    saveStoredData(currentDb);
    return currentDb.clinics[index];
  }
  return null;
};
