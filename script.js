// ===== DATA STRUKTUR UNTUK NAVIGASI DAN KONTEN =====

// Array untuk menu navigasi di header
const navItems = [
  // Tombol menu Beranda
  { name: "Beranda", href: "#beranda" },
  // Tombol menu Tentang Kami
  { name: "Tentang", href: "#tentang" },
  // Tombol menu Produk
  { name: "Produk", href: "#produk" },
  // Tombol menu Layanan
  { name: "Layanan", href: "#layanan" },
  // Tombol menu Pembayaran
  { name: "Pembayaran", href: "#pembayaran" },
  // Tombol menu Testimoni
  { name: "Testimoni", href: "#testimoni" },
  // Tombol menu Kontak
  { name: "Kontak", href: "#kontak" },
];

// Array statistik untuk section hero (banner atas)
const heroStats = [
  // Stat 1: 100+ pelanggan puas (icon bintang, gradient blue-cyan)
  { icon: "star", value: 100, suffix: "+", label: "Pelanggan Puas", color: "from-blue-500 to-cyan-500" },
  // Stat 2: 5 tahun pengalaman (icon kilat, gradient purple-pink)
  { icon: "zap", value: 5, suffix: " Tahun", label: "Pengalaman", color: "from-purple-500 to-pink-500" },
  // Stat 3: Support 24/7 (icon sparkle, gradient orange-red)
  { icon: "sparkles", value: "24/7", suffix: "", label: "Support", color: "from-orange-500 to-red-500" },
];

// Array kartu-kartu di hero section yang showcase produk unggulan
const heroCards = [
  // Kartu 1: Komputer & Laptop (gradient blue-cyan, animasi delay 0ms)
  { icon: "monitor", title: "Komputer & Laptop", desc: "Jual & service", color: "from-blue-500 to-cyan-500", delay: 0 },
  // Kartu 2: CCTV (gradient purple-pink, animasi delay 100ms)
  { icon: "camera", title: "CCTV", desc: "Instalasi & maintenance", color: "from-purple-500 to-pink-500", delay: 100 },
  // Kartu 3: Jaringan WiFi (gradient cyan-teal, animasi delay 200ms)
  { icon: "wifi", title: "Jaringan WiFi", desc: "Setup & optimasi", color: "from-cyan-500 to-teal-500", delay: 200 },
  // Kartu 4 (featured): Gratis Konsultasi (gradient orange-red, animasi delay 300ms, marked sebagai featured)
  { icon: "sparkles", title: "Gratis Konsultasi", desc: "Untuk kebutuhan IT", color: "from-orange-500 to-red-500", delay: 300, featured: true },
];

// Array fitur-fitur untuk section "Tentang Kami"
const aboutFeatures = [
  // Fitur 1: Teknisi Berpengalaman (icon users, gradient blue-cyan)
  { icon: "users", title: "Teknisi Berpengalaman", description: "Tim profesional dengan sertifikasi dan pengalaman lebih dari 5 tahun", color: "from-blue-500 to-cyan-500" },
  // Fitur 2: Garansi Pekerjaan (icon shield, gradient purple-pink)
  { icon: "shield", title: "Garansi Pekerjaan", description: "Semua pekerjaan service dan instalasi dilengkapi dengan garansi resmi", color: "from-purple-500 to-pink-500" },
  // Fitur 3: Respon Cepat 24 Jam (icon zap, gradient orange-red)
  { icon: "zap", title: "Respon Cepat", description: "Layanan konsultasi dan penanganan masalah dengan respon maksimal 24 jam", color: "from-orange-500 to-red-500" },
  // Fitur 4: Harga Kompetitif (icon award, gradient green-teal)
  { icon: "award", title: "Harga Kompetitif", description: "Kualitas terbaik dengan harga yang terjangkau dan transparan", color: "from-green-500 to-teal-500" },
];

// Array produk yang dijual (untuk section Produk)
const products = [
  // Produk 1: Komputer PC
  {
    // Icon untuk PC desktop
    icon: "monitor",
    // Nama produk
    name: "Komputer PC",
    // Deskripsi lengkap produk
    description: "Desktop PC rakitan dan branded untuk kebutuhan kantor, gaming, dan desain grafis",
    // Fitur-fitur unggulan
    features: ["Intel & AMD", "Custom build", "Garansi resmi"],
    // Warna gradient untuk card
    color: "from-blue-500 to-cyan-500",
    // Flag: produk ini tidak populer (tidak ada badge "POPULAR")
    popular: false,
  },
  // Produk 2: Laptop
  {
    // Icon untuk laptop
    icon: "laptop",
    // Nama produk
    name: "Laptop",
    // Deskripsi lengkap
    description: "Berbagai merek laptop untuk pelajar, profesional, dan gaming dengan harga terbaik",
    // Fitur-fitur unggulan
    features: ["Asus, Lenovo, HP", "Original & bergaransi", "Cicilan 0%"],
    // Warna gradient
    color: "from-purple-500 to-pink-500",
    // Flag: produk POPULER (ada badge "POPULAR")
    popular: true,
  },
  // Produk 3: CCTV
  {
    // Icon untuk CCTV
    icon: "camera",
    // Nama produk
    name: "CCTV",
    // Deskripsi lengkap
    description: "Paket CCTV lengkap untuk rumah, toko, dan kantor dengan kualitas HD hingga 4K",
    // Fitur-fitur unggulan
    features: ["2MP - 8MP", "Cloud storage", "Mobile viewing"],
    // Warna gradient
    color: "from-orange-500 to-red-500",
    // Flag: tidak populer
    popular: false,
  },
  // Produk 4: Printer
  {
    // Icon untuk printer
    icon: "printer",
    // Nama produk
    name: "Printer",
    // Deskripsi lengkap
    description: "Printer inkjet, laser, dan all-in-one dari berbagai brand ternama",
    // Fitur-fitur unggulan
    features: ["Canon, Epson, HP", "Print, scan, copy", "Infus & cartridge"],
    // Warna gradient
    color: "from-green-500 to-teal-500",
    // Flag: tidak populer
    popular: false,
  },
  // Produk 5: Spareparts
  {
    // Icon untuk hardrive/spareparts
    icon: "hard-drive",
    // Nama produk
    name: "Spareparts",
    // Deskripsi lengkap
    description: "Suku cadang komputer lengkap: RAM, SSD, HDD, VGA, motherboard, processor, dll",
    // Fitur-fitur unggulan
    features: ["Original", "Harga grosir", "Stok lengkap"],
    // Warna gradient
    color: "from-cyan-500 to-blue-500",
    // Flag: tidak populer
    popular: false,
  },
  // Produk 6: Jaringan WiFi
  {
    // Icon untuk wifi
    // Icon untuk wifi
    icon: "wifi",
    // Nama produk
    name: "Jaringan WiFi",
    // Deskripsi lengkap
    description: "Perangkat jaringan: router, access point, switch, kabel UTP untuk rumah dan kantor",
    // Fitur-fitur unggulan
    features: ["TP-Link, Ubiquiti", "Indoor & outdoor", "High speed"],
    // Warna gradient
    color: "from-indigo-500 to-purple-500",
    // Flag: tidak populer
    popular: false,
  },
];

// Array layanan jasa yang ditawarkan (untuk section Layanan)
const services = [
  // Layanan 1: Service Laptop
  {
    // Icon untuk laptop
    icon: "laptop",
    // Nama layanan
    name: "Service Laptop",
    // Deskripsi detail layanan
    description: "Perbaikan laptop mati total, layar rusak, keyboard error, overheat, install ulang OS, upgrade hardware",
    // Harga estimasi
    price: "Mulai dari Rp 50.000",
    // Warna gradient untuk card
    color: "from-blue-500 to-cyan-500",
  },
  // Layanan 2: Service Komputer
  {
    // Icon untuk monitor/PC
    icon: "monitor",
    // Nama layanan
    name: "Service Komputer",
    // Deskripsi detail layanan
    description: "Service PC mati, upgrade, install software, cleaning hardware, ganti komponen rusak",
    // Harga estimasi
    price: "Mulai dari Rp 50.000",
    // Warna gradient
    color: "from-purple-500 to-pink-500",
  },
  // Layanan 3: Service Printer
  {
    // Icon untuk printer
    icon: "printer",
    // Nama layanan
    name: "Service Printer",
    // Deskripsi detail
    description: "Perbaikan printer error, head cleaning, ganti catridge, install driver, paper jam",
    // Harga estimasi
    price: "Mulai dari Rp 75.000",
    // Warna gradient
    color: "from-green-500 to-teal-500",
  },
  // Layanan 4: Service CCTV
  {
    // Icon untuk camera/CCTV
    icon: "camera",
    // Nama layanan
    name: "Service CCTV",
    // Deskripsi detail
    description: "Perbaikan CCTV offline, gambar buram, setting ulang DVR/NVR, penambahan kamera",
    // Harga estimasi
    price: "Mulai dari Rp 100.000",
    // Warna gradient
    color: "from-orange-500 to-red-500",
  },
  // Layanan 5: Service Jaringan
  {
    // Icon untuk wifi
    icon: "wifi",
    // Nama layanan
    name: "Service Jaringan",
    // Deskripsi detail
    description: "Troubleshooting jaringan lambat, setting router, konfigurasi network, perbaikan kabel",
    // Harga estimasi
    price: "Mulai dari Rp 75.000",
    // Warna gradient
    color: "from-cyan-500 to-blue-500",
  },
  // Layanan 6: Pemasangan CCTV
  {
    // Icon untuk video/CCTV
    icon: "video",
    // Nama layanan
    name: "Pemasangan CCTV",
    // Deskripsi detail
    description: "Instalasi CCTV lengkap termasuk kamera, DVR/NVR, kabel, konfigurasi, dan training",
    // Harga: paket
    price: "Paket mulai Rp 2.500.000",
    // Warna gradient
    color: "from-pink-500 to-rose-500",
  },
  // Layanan 7: Pemasangan WiFi
  {
    // Icon untuk settings/WiFi
    icon: "settings",
    // Nama layanan
    name: "Pemasangan WiFi",
    // Deskripsi detail
    description: "Instalasi jaringan WiFi untuk rumah, kantor, atau area luas dengan coverage optimal",
    // Harga: paket
    price: "Paket mulai Rp 1.500.000",
    // Warna gradient
    color: "from-indigo-500 to-purple-500",
  },
  // Layanan 8: Maintenance IT
  {
    // Icon untuk wrench/tools
    icon: "wrench",
    // Nama layanan
    name: "Maintenance IT",
    // Deskripsi detail
    description: "Perawatan rutin sistem komputer, CCTV, dan jaringan untuk performa optimal",
    // Harga: berlangganan
    price: "Paket berlangganan",
    // Warna gradient
    color: "from-yellow-500 to-orange-500",
  },
];

// Array layanan tambahan (untuk section Layanan)
const serviceExtras = [
  // Extra 1: Gratis Konsultasi
  { icon: "sparkles", title: "Gratis Konsultasi", desc: "Konsultasikan masalah IT Anda secara gratis sebelum service", color: "from-blue-500 to-cyan-500" },
  // Extra 2: Garansi Service hingga 30 hari
  { icon: "shield", title: "Garansi Service", desc: "Semua pekerjaan service dilindungi garansi hingga 30 hari", color: "from-purple-500 to-pink-500" },
  // Extra 3: Layanan Panggilan ke lokasi
  { icon: "zap", title: "Layanan Panggilan", desc: "Tersedia layanan service ke lokasi untuk area tertentu", color: "from-orange-500 to-red-500" },
];

// Array informasi kontak untuk footer
const contactInfo = [
  // Kontak 1: Alamat toko fisik
  { icon: "map-pin", title: "Alamat Toko", desc: "LC, Jl. Baladewa No.8, Umabukal\nKec. Bangli, Kab. Bangli, Bali 80613", color: "from-blue-500 to-cyan-500" },
  // Kontak 2: Nomor telepon dan WhatsApp (2 CS)
  { icon: "phone", title: "Telepon & WhatsApp", desc: "+62 857-3825-5858\n+62 823-4006-0858", color: "from-purple-500 to-pink-500" },
  // Kontak 3: Email support
  { icon: "mail", title: "Email", desc: "info@soulmatekomputer.com\nsupport@soulmatekomputer.com", color: "from-orange-500 to-red-500" },
  // Kontak 4: Jam operasional toko
  { icon: "clock", title: "Jam Operasional", desc: "Setiap Hari (Senin - Minggu)\n07.30 - 21.00 WITA", color: "from-green-500 to-teal-500" },
];

// Array nomor WhatsApp untuk kontak
const whatsappNumbers = [
  // CS 1: Customer Service pertama
  { number: "6285738255858", label: "+62 857-3825-5858", name: "CS 1" },
  // CS 2: Customer Service kedua
  { number: "6282340060858", label: "+62 823-4006-0858", name: "CS 2" },
];

// Array link cepat di footer (navigasi)
const footerQuick = [
  // Link ke Beranda
  { name: "Beranda", href: "#beranda" },
  // Link ke Tentang
  { name: "Tentang", href: "#tentang" },
  // Link ke Produk
  { name: "Produk", href: "#produk" },
  // Link ke Layanan
  { name: "Layanan", href: "#layanan" },
];

// Array link layanan di footer
const footerServices = [
  // Link Service Laptop
  { name: "Service Laptop", href: "#layanan" },
  // Link Service Komputer
  { name: "Service Komputer", href: "#layanan" },
  // Link Pemasangan CCTV
  { name: "Pemasangan CCTV", href: "#layanan" },
  // Link Instalasi WiFi
  { name: "Instalasi WiFi", href: "#layanan" },
];

// Array kontak di footer
const footerContacts = [
  // Kontak: Alamat toko
  { icon: "map-pin", text: "LC, Jl. Baladewa No.8, Umabukal\nKec. Bangli, Kab. Bangli\nBali 80613" },
  // Kontak: Nomor telepon
  { icon: "phone", text: "+62 857-3825-5858\n+62 823-4006-0858" },
  // Kontak: Email
  { icon: "mail", text: "info@soulmatekomputer.com" },
];

// ===== KONFIGURASI SUPABASE & API =====

// URL database Supabase (dari window object di HTML atau default value)
const SUPABASE_URL = window.SUPABASE_URL || "https://siemethyyndxakgdteya.supabase.co";
// API key Supabase untuk akses anonymous (dari HTML atau default)
const SUPABASE_ANON_KEY =
  window.SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNpZW1ldGh5eW5keGFrZ2R0ZXlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYzMDg2MzYsImV4cCI6MjA4MTg4NDYzNn0.xUiw1r6SPk8fYOe6uRD4PfPkMGSi3dTCFPhXXsHlSUI";
// Nama tabel di Supabase untuk menyimpan testimoni
const SUPABASE_TABLE_TESTIMONIALS = "testimonials";
// Nama bucket storage Supabase untuk menyimpan foto testimoni
const SUPABASE_BUCKET_TESTIMONIALS = "gambar";
// Ukuran maksimal file gambar = 5 MB (5242880 bytes)
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
// Label untuk ditampilkan ke user
const MAX_IMAGE_SIZE_LABEL = "5MB";

// Buat client Supabase jika semua konfigurasi tersedia
const supabaseClient =
  // Jika SUPABASE_URL dan SUPABASE_ANON_KEY ada & library supabase sudah loaded
  SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase?.createClient
    // Buat client Supabase dengan kredensial
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    // Jika tidak, set null
    : null;
// Flag true/false: apakah Supabase siap digunakan
const isSupabaseReady = Boolean(supabaseClient);

// Base URL untuk API backend opsional (kosong jika hanya pakai Supabase)
const API_BASE_URL = window.API_BASE_URL || "";
// Object untuk menyimpan endpoint API
const API_ENDPOINTS = {
  // Endpoint untuk fetch semua testimoni
  testimonials: API_BASE_URL ? `${API_BASE_URL}/testimonials` : "",
  // Endpoint untuk fetch testimoni terbaru
  testimonialsLatest: API_BASE_URL ? `${API_BASE_URL}/testimonials/latest` : "",
};

// Key untuk localStorage: tempat cache testimoni di browser user
const TESTIMONIAL_STORAGE_KEY = "soulmate-testimonials";
// Array global untuk menyimpan data testimoni dari database
let testimonials = [];
// Variabel global untuk total jumlah testimoni di database
let testimonialTotal = 0;

// ===== FUNGSI UTILITY =====

// Fungsi untuk fetch API dengan timeout dan error handling
async function apiFetch(url, options = {}) {
  // AbortController: untuk membatalkan request jika timeout
  const controller = new AbortController();
  // Set timeout 5 detik (atau custom timeout dari options)
  const timeout = setTimeout(() => controller.abort(), options.timeout ?? 5000);
  try {
    // Fetch URL dengan CORS dan header JSON
    const response = await fetch(url, {
      // Mode CORS: allow cross-origin requests
      mode: "cors",
      // Header default untuk request
      headers: {
        // Terima JSON response
        Accept: "application/json",
        // Send JSON content
        "Content-Type": "application/json",
        // Merge dengan custom headers dari options
        ...(options.headers || {}),
      },
      // Set abort signal untuk timeout
      signal: controller.signal,
      // Spread options lainnya
      ...options,
    });
    // Parse JSON response, atau return empty object jika gagal parse
    const payload = await response.json().catch(() => ({}));
    // Jika status bukan 2xx (OK), throw error
    if (!response.ok) {
      // Ambil message error dari response atau default message
      const message = payload?.message || "Permintaan API gagal";
      // Throw error dengan message
      throw new Error(message);
    }
    // Return data property jika ada, atau payload langsung
    return payload?.data ?? payload;
  } catch (error) {
    // Catch semua error (timeout, network, parse error, etc)
    // Jika timeout (AbortError)
    if (error.name === "AbortError") {
      // Log warning ke console
      console.warn(`API timeout on ${url}`);
      // Return null jika timeout
      return null;
    }
    // Log error ke console untuk debugging
    console.error(`API error on ${url}`, error);
    // Return null jika error
    return null;
  } finally {
    // Always cleanup: clear timeout untuk prevent memory leak
    clearTimeout(timeout);
  }
}

// Fungsi utility: format bytes ke MB atau KB readable
function formatFileSize(bytes) {
  // Jika ukuran >= 1MB
  if (bytes >= 1024 * 1024) {
    // Return dalam format MB dengan 1 desimal
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  // Return dalam KB, minimum 1 KB
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

// Fungsi untuk load testimoni dari database (Supabase atau API backend)
async function loadDynamicData() {
  // Clear cache testimoni lama dari localStorage
  clearStoredTestimonials();
  // Reset array testimoni
  testimonials = [];
  // Reset counter testimoni
  testimonialTotal = 0;

  // Tentukan source data: prioritas Supabase, fallback ke API backend
  let latest = isSupabaseReady 
    // Jika Supabase ready, fetch dari Supabase
    ? await fetchTestimonialsFromSupabase() 
    // Jika tidak, fetch dari API backend
    : await fetchTestimonialsFromApi();
  
  // Jika Supabase fetch gagal tapi Supabase ready, fallback ke API
  if (!latest && isSupabaseReady) {
    // Fallback ke API backend
    latest = await fetchTestimonialsFromApi();
  }
  
  // Jika ada data hasil fetch
  if (latest?.items?.length) {
    // Normalize setiap item (convert format jika perlu)
    testimonials = latest.items.map(normalizeTestimonial);
    // Set total dari response atau hitung dari array length
    testimonialTotal = latest.total ?? testimonials.length;
    // Cache ke localStorage untuk offline access
    saveTestimonialsToStorage(testimonials);
  }
}

// Fungsi untuk fetch testimoni dari Supabase database
async function fetchTestimonialsFromSupabase() {
  // Jika client tidak tersedia, return null
  if (!supabaseClient) return null;
  try {
    // Query Supabase database
    const { data, error, count } = await supabaseClient
      // Dari tabel "testimonials"
      .from(SUPABASE_TABLE_TESTIMONIALS)
      // Select kolom-kolom ini, count total dengan mode exact
      .select("id,name,role,message,photo,rating,is_active,created_at", { count: "exact" })
      // Filter: hanya yang is_active = true (testimoni aktif)
      .eq("is_active", true)
      // Sort by created_at descending (testimoni terbaru duluan)
      .order("created_at", { ascending: false })
      // Limit 5 record saja
      .limit(5);
    // Jika ada error Supabase, throw
    if (error) throw error;
    // Convert data ke array (safety check)
    const items = Array.isArray(data) ? data : [];
    // Return object dengan items dan total count
    return { items, total: typeof count === "number" ? count : items.length };
  } catch (error) {
    // Log error ke console
    console.error("Supabase fetch failed", error);
    // Return null jika fetch gagal
    return null;
  }
}

// Fungsi untuk fetch testimoni dari API backend
async function fetchTestimonialsFromApi() {
  // Jika endpoint tidak tersedia, return null
  if (!API_ENDPOINTS.testimonials) return null;
  // Fetch dari API dengan query params: limit 5, sort by created_at desc
  const data = await apiFetch(`${API_ENDPOINTS.testimonials}?limit=5&orderBy=created_at&sortBy=desc`);
  // Jika fetch gagal, return null
  if (!data) return null;
  // Extract items array (bisa di data.data atau langsung di data)
  const items = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
  // Extract total (dari data.total atau hitung dari items length)
  const total = typeof data?.total === "number" ? data.total : items.length;
  // Return object dengan items dan total
  return { items, total };
}

// Fungsi untuk upload foto testimoni ke Supabase Storage
async function uploadTestimonialImage(file) {
  // Validation: Supabase harus tersedia
  if (!supabaseClient) throw new Error("Supabase client belum tersedia");
  // Jika file null, return null (upload optional)
  if (!file) return null;
  // Jika file terlalu besar
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    // Throw error dengan pesan custom (show max size dan actual file size)
    throw new Error(`Ukuran file maksimal ${MAX_IMAGE_SIZE_LABEL}. File Anda ${formatFileSize(file.size)}.`);
  }
  // Ekstrak extension dari nama file (fallback "jpg" jika tidak ada)
  const ext = (file.name && file.name.split(".").pop()) || "jpg";
  // Generate unique path untuk prevent filename collision
  // Format: testimonials/timestamp-random.ext
  const path = `testimonials/${Date.now()}-${Math.random().toString(16).slice(2)}.${ext}`;
  // Upload ke Supabase storage
  const { error: uploadError } = await supabaseClient.storage
    // Ke bucket "gambar"
    .from(SUPABASE_BUCKET_TESTIMONIALS)
    // Upload dengan options
    .upload(path, file, {
      // Cache browser selama 1 jam (3600 detik)
      cacheControl: "3600",
      // Jangan overwrite jika file sudah ada
      upsert: false,
      // Set MIME type dari file atau default
      contentType: file.type || "application/octet-stream"
    });
  // Jika upload error, throw
  if (uploadError) throw uploadError;
  // Get public URL dari file yang baru di-upload
  const { data: publicData } = supabaseClient.storage.from(SUPABASE_BUCKET_TESTIMONIALS).getPublicUrl(path);
  // Return public URL atau null jika gagal
  return publicData?.publicUrl || null;
}

// Fungsi untuk submit/simpan testimoni ke Supabase atau API backend
async function submitTestimonial(payload) {
  // Variable untuk menyimpan error dari Supabase (jika ada)
  let supabaseError = null;
  // Jika Supabase client tersedia
  if (supabaseClient) {
    try {
      // Variable untuk menyimpan URL foto testimoni
      let photoUrl = null;
      // Jika payload.image adalah File object (upload dari form)
      if (payload.image instanceof File) {
        // Upload foto ke Supabase storage
        photoUrl = await uploadTestimonialImage(payload.image);
      } 
      // Jika payload.image sudah berupa string URL
      else if (typeof payload.image === "string") {
        // Gunakan langsung sebagai photoUrl
        photoUrl = payload.image;
      } 
      // Atau ambil dari payload.image_url
      else if (payload.image_url) {
        // Gunakan image_url
        photoUrl = payload.image_url;
      }

      // Insert data testimoni ke tabel Supabase
      const { data, error } = await supabaseClient
        // Ke tabel "testimonials"
        .from(SUPABASE_TABLE_TESTIMONIALS)
        // Insert array dengan 1 object testimoni
        .insert([
          {
            // Nama pengirim testimoni
            name: payload.name || "",
            // Role/profesi pengirim
            role: payload.role || "",
            // Isi pesan testimoni
            message: payload.message || "",
            // Rating: validasi dan konversi ke number, default 5
            rating: Number.isFinite(Number(payload.rating)) ? Number(payload.rating) : 5,
            // URL foto profil
            photo: photoUrl,
            // Flag: testimoni aktif ditampilkan
            is_active: true,
          },
        ])
        // Select data yang baru di-insert
        .select()
        // Return 1 record saja (single())
        .single();
      // Jika ada error Supabase, throw
      if (error) throw error;
      // Return data yang berhasil di-insert
      return data;
    } catch (error) {
      // Log error ke console
      console.error("Supabase insert failed", error);
      // Simpan error untuk fallback nanti
      supabaseError = error;
      // Ambil error message dan konversi ke lowercase
      const message = (error?.message || "").toLowerCase();
      // Cek apakah error karena file terlalu besar
      const isSizeIssue = message.includes("maximum allowed size") || message.includes("max object size");
      // Cek apakah error karena RLS (Row-Level Security) policy
      const isRlsIssue = message.includes("row-level security") || error?.code === "42501";
      // Jika error karena ukuran file
      if (isSizeIssue) {
        // Throw error dengan pesan custom
        throw new Error(`Ukuran file melebihi batas bucket. Pastikan file tidak lebih dari ${MAX_IMAGE_SIZE_LABEL}.`);
      }
      // Jika error BUKAN karena RLS, langsung throw
      if (!isRlsIssue) {
        // Throw error dengan message dari Supabase
        throw new Error(error.message || "Gagal menyimpan testimoni ke Supabase");
      }
      // Jika error RLS, log warning dan fallback ke API
      console.warn("Supabase blocked by RLS, falling back to API");
    }
  }

  // FALLBACK: Coba submit ke API backend
  try {
    // Buat FormData untuk upload dengan file (tidak bisa JSON jika ada file)
    const formData = new FormData();
    // Append name
    formData.append("name", payload.name || "");
    // Append role
    formData.append("role", payload.role || "");
    // Append message
    formData.append("message", payload.message || "");
    // Append rating sebagai string
    formData.append("rating", Number.isFinite(Number(payload.rating)) ? String(payload.rating) : "5");
    // Jika ada file image, append ke FormData
    if (payload.image instanceof File) {
      // Append file dengan nama field "image"
      formData.append("image", payload.image);
    }

    // Fetch POST ke API endpoint testimonials
    const response = await fetch(API_ENDPOINTS.testimonials, {
      // HTTP method: POST
      method: "POST",
      // CORS mode
      mode: "cors",
      // Header
      headers: {
        // Terima JSON response
        Accept: "application/json",
      },
      // Body: FormData dengan file
      body: formData,
    });
    // Parse response JSON atau return empty object
    const result = await response.json().catch(() => ({}));
    // Jika status tidak OK
    if (!response.ok) {
      // Cek apakah ada validation error dari API
      const validationMessage = result?.errors ? Object.values(result.errors || {}).flat()?.[0] : null;
      // Ambil message dari validation atau fallback ke result.message
      const message = validationMessage || result?.message || "Gagal menyimpan testimoni";
      // Throw error
      throw new Error(message);
    }
    // Return data dari response atau response langsung
    return result?.data ?? result;
  } catch (error) {
    // Log error ke console
    console.error("Submit testimonial failed", error);
    // Jika ada error dari Supabase sebelumnya
    if (supabaseError) {
      // Throw error dari Supabase
      throw new Error(supabaseError.message || error.message || "Gagal menyimpan testimoni");
    }
    // Throw error dari API
    throw error;
  }
}

// Fungsi untuk normalize/standardisasi format data testimoni
function normalizeTestimonial(item) {
  // Jika item null, return null
  if (!item) return null;
  // Ambil created_at atau date dari item
  const createdAtInput = item.created_at || item.date;
  // Convert ke Date object
  const createdAt = createdAtInput ? new Date(createdAtInput) : new Date();
  // Jika invalid date, gunakan current timestamp, else gunakan timestamp
  const createdAtValue = Number.isNaN(createdAt.getTime()) ? Date.now() : createdAt.getTime();
  // Cari image URL dari berbagai kemungkinan field name
  const rawImage = item.image_url || item.imageUrl || item.photo || item.image || item.image_path || item.imagePath;
  // Process image URL: jika sudah full URL, gunakan langsung, else tambah /
  const imageUrl = rawImage 
    ? (rawImage.startsWith("http") 
        ? rawImage 
        : `${rawImage.startsWith("/") ? "" : "/"}${rawImage}`) 
    : null;
  // Return object dengan field standardized
  return {
    // ID: dari item atau generate dari timestamp
    id: item.id ?? item.uuid ?? `${Date.now()}`,
    // Nama: dari item atau default "Pelanggan"
    name: item.name || "Pelanggan",
    // Role: dari item.role atau email atau default
    role: item.role || item.email || "Pelanggan Soulmate",
    // Message: dari item atau empty string
    message: item.message || "",
    // Rating: validasi ke number atau default 5
    rating: Number.isFinite(Number(item.rating)) ? Number(item.rating) : 5,
    // Timestamp created
    created_at: createdAtValue,
    // Formatted date string (readable)
    date: formatDate(createdAt),
    // Image URL (sudah processed)
    image_url: imageUrl,
  };
}

// Fungsi untuk format date ke format readable (Bahasa Indonesia)
function formatDate(dateInput) {
  // Jika dateInput tidak ada/null
  if (!dateInput) {
    // Return tanggal hari ini dalam format Indonesia
    return new Date().toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" });
  }
  // Convert dateInput ke Date object
  const date = new Date(dateInput);
  // Jika hasil konversi invalid (NaN)
  if (Number.isNaN(date.getTime())) {
    // Return tanggal hari ini
    return new Date().toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" });
  }
  // Format date ke string Indonesia: "1 Januari 2025"
  return date.toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" });
}

// Fungsi untuk load testimoni yang disimpan di localStorage (cache offline)
function loadStoredTestimonials() {
  try {
    // Ambil data dari localStorage dengan key TESTIMONIAL_STORAGE_KEY
    const saved = localStorage.getItem(TESTIMONIAL_STORAGE_KEY);
    // Parse JSON string atau default empty array
    const parsed = saved ? JSON.parse(saved) : [];
    // Jika hasil parse adalah array
    if (Array.isArray(parsed)) {
      // Normalize setiap item dan filter out null values
      return parsed.map(normalizeTestimonial).filter(Boolean);
    }
  } catch (error) {
    // Log error ke console (misal JSON parse error)
    console.error("Cannot load stored testimonials", error);
  }
  return [];
}

// Fungsi untuk clear/hapus testimoni dari localStorage
function clearStoredTestimonials() {
  try {
    // Hapus item dari localStorage dengan key TESTIMONIAL_STORAGE_KEY
    localStorage.removeItem(TESTIMONIAL_STORAGE_KEY);
  } catch (error) {
    // Log error ke console
    console.error("Cannot clear stored testimonials", error);
  }
}

// Fungsi untuk save testimoni ke localStorage (cache offline)
function saveTestimonialsToStorage(items) {
  try {
    // Save array items ke localStorage sebagai JSON string
    localStorage.setItem(TESTIMONIAL_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    // Log error ke console
    console.error("Cannot save testimonials to storage", error);
  }
}

// ===== EVENT LISTENER SAAT DOM SIAP =====

// Event listener: trigger ketika HTML selesai di-load (sebelum CSS/image)
document.addEventListener("DOMContentLoaded", async () => {
  // Ambil element container page
  const page = document.getElementById("page");
  // Jika page tidak ditemukan, return
  if (!page) return;
  // Render layout utama ke dalam element page
  page.innerHTML = buildLayout();
  // Load data dinamis dari database (testimoni)
  await loadDynamicData();
  // Populate navigasi menu
  populateNav();
  // Populate hero section dengan statistics & cards
  populateHero();
  // Populate about section dengan features
  populateAbout();
  // Populate products section
  populateProducts();
  // Populate services section
  populateServices();
  // Populate contact section dengan info kontak
  populateContact();
  // Initialize testimoni section & form handler
  initTestimonials();
  // Populate footer
  populateFooter();
  // Initialize floating WhatsApp button
  initFloatingWhatsApp();
  // Loader dihapus: langsung tampilkan halaman
  // Initialize animations (slide-up, fade-in, dll)
  initAnimations();
  // Initialize smooth scroll untuk anchor links
  initSmoothScroll();
  // Initialize section highlight saat scroll
  initSectionHighlight();
  // Refresh icons dari Lucide Icons library
  refreshIcons();
});

// ===== FUNGSI BUILD LAYOUT UTAMA =====

// Fungsi untuk build HTML layout utama website
function buildLayout() {
  // Return template string dengan struktur HTML lengkap
  return `
    <!-- Navigation Bar: fixed di atas, semi-transparent dengan blur effect -->
    <nav id="navbar" class="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Navbar container: flex untuk logo & menu -->
        <div class="flex justify-between items-center h-20">
          <!-- Logo & brand name: kiri navbar -->
          <div class="flex items-center gap-3 group cursor-pointer hover:scale-105 transition-transform duration-300">
            <!-- Icon box dengan gradient -->
            <div class="relative">
              <!-- Glow effect di belakang icon -->
              <div class="absolute inset-0 bg-blue-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <!-- Icon monitor untuk Soulmate Komputer -->
              <div class="relative bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 p-2 rounded-xl group-hover:rotate-6 transition-transform duration-300">
                <!-- Icon dari Lucide: monitor -->
                <i data-lucide="monitor" class="w-6 h-6 text-white"></i>
              </div>
            </div>
            <!-- Brand text -->
            <div>
              <!-- Brand name: "Soulmate Komputer" -->
              <span class="text-gray-900 block leading-tight">Soulmate Komputer</span>
              <!-- Tagline: "IT Solutions" -->
              <span class="text-blue-600 text-xs flex items-center gap-1">
                <!-- Icon sparkle -->
                <i data-lucide="sparkles" class="w-3 h-3"></i>
                <!-- Tagline text -->
                IT Solutions
              </span>
            </div>
          </div>
          <!-- Desktop navigation menu: di tengah, hidden di mobile -->
          <div id="desktop-nav" class="hidden md:flex items-center gap-8"></div>
          <!-- Mobile menu toggle button: hanya tampil di mobile -->
          <button id="mobile-toggle" class="md:hidden text-gray-700 hover:text-blue-600 transition-colors" aria-label="Toggle menu">
            <!-- Icon menu (hamburger) -->
            <i data-lucide="menu" class="w-6 h-6"></i>
          </button>
        </div>
        <!-- Mobile navigation menu: hidden by default, shown saat toggle -->
        <div id="mobile-menu" class="md:hidden py-4 border-t border-gray-200 hidden"></div>
      </div>
    </nav>

    <!-- Main content area -->
    <main>
      <!-- Hero section: banner atas dengan statistics -->
      ${heroSection()}
      <!-- About section: fitur perusahaan -->
      ${aboutSection()}
      <!-- Products section: daftar produk -->
      ${productsSection()}
      <!-- Services section: daftar layanan jasa -->
      ${servicesSection()}
      <!-- Payment section: ketentuan pembayaran -->
      ${paymentSection()}
      <!-- Testimonials section: testimoni pelanggan -->
      ${testimonialsSection()}
      <!-- Contact section: info kontak -->
      ${contactSection()}
    </main>

    <!-- Footer: informasi toko di bawah -->
    ${footerSection()}
    <!-- Floating WhatsApp button: tombol chat di bawah kanan -->
    ${floatingWASection()}
  `;
}

function heroSection() {
  return `
    <section id="beranda" class="pt-20 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50">
        <div class="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div class="absolute top-40 right-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div class="absolute -bottom-20 left-1/2 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div class="space-y-6 relative z-10">
            <div class="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-2.5 rounded-full shadow-lg shadow-blue-200 animate-bounce-slow">
              <i data-lucide="sparkles" class="w-4 h-4 animate-spin-slow"></i>
              <span>Sahabat Terbaik Solusi IT Anda</span>
            </div>
            <h1 class="text-gray-900 leading-tight animate-slide-up">
              Solusi
              <span class="relative inline-block">
                <span class="relative z-10 bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent animate-gradient">
                  Komputer, CCTV
                </span>
                <span class="absolute -bottom-2 left-0 w-full h-3 bg-gradient-to-r from-blue-200 via-cyan-200 to-purple-200 -skew-y-1 opacity-60 animate-pulse"></span>
              </span>
              &amp; Jaringan dalam Satu Tempat
            </h1>
            <p class="text-gray-600 text-lg leading-relaxed animate-fade-in animation-delay-300">
              Menyediakan penjualan produk IT berkualitas dan layanan service profesional untuk komputer, laptop, CCTV, printer, dan jaringan internet. Teknisi berpengalaman dengan garansi pekerjaan.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 animate-fade-in animation-delay-500">
              <a data-scroll="#produk" class="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white px-8 py-4 rounded-xl overflow-hidden shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 transition-all duration-300 hover:scale-105 cursor-pointer">
                <span class="relative z-10 flex items-center gap-2">
                  Lihat Produk
                  <i data-lucide="arrow-right" class="w-5 h-5 group-hover:translate-x-1 transition-transform"></i>
                </span>
                <div class="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
              <a data-scroll="#kontak" class="group inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl border-2 border-blue-600 hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer">
                Hubungi Kami
                <i data-lucide="zap" class="w-5 h-5 group-hover:rotate-12 group-hover:scale-110 transition-transform"></i>
              </a>
            </div>
            <div id="hero-stats" class="grid grid-cols-3 gap-6 pt-8"></div>
          </div>
          <div class="relative">
            <div id="hero-services" class="grid grid-cols-2 gap-6"></div>
            <div class="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 blur-2xl animate-float"></div>
            <div class="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-20 blur-2xl animate-float animation-delay-1000"></div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function aboutSection() {
  return `
    <section id="tentang" class="py-16 md:py-24 bg-white relative overflow-hidden">
      <div class="absolute top-0 left-0 w-full h-full opacity-30">
        <div class="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full blur-3xl animate-float"></div>
        <div class="absolute bottom-10 left-10 w-64 h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl animate-float animation-delay-1000"></div>
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 px-5 py-2.5 rounded-full mb-4 border border-blue-200 hover:scale-105 transition-transform duration-300 cursor-pointer">
            <i data-lucide="trending-up" class="w-4 h-4 animate-bounce-slow"></i>
            <span>Tentang Kami</span>
          </div>
          <h2 class="text-gray-900 mb-4">
            Mengapa Memilih <span class="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">Soulmate Komputer?</span>
          </h2>
          <p class="text-gray-600 max-w-2xl mx-auto text-lg">
            Kami adalah partner terpercaya untuk semua kebutuhan IT Anda. Dengan pengalaman bertahun-tahun, kami memberikan solusi terbaik untuk komputer, CCTV, dan jaringan.
          </p>
        </div>
        <div id="about-features" class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"></div>
        <div class="relative group">
          <div class="absolute inset-0 bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-pulse"></div>
          <div class="relative bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl overflow-hidden hover:scale-105 transition-transform duration-500">
            <div class="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float"></div>
            <div class="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float animation-delay-1000"></div>
            <div class="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 class="text-white mb-4 flex items-center gap-2">
                  <i data-lucide="shield" class="w-8 h-8 animate-wiggle"></i>
                  Komitmen Kami
                </h3>
                <p class="text-blue-100 mb-6 leading-relaxed">
                  Soulmate Komputer berkomitmen memberikan pelayanan terbaik dengan menjunjung tinggi kepuasan pelanggan, kualitas kerja, dan kejujuran dalam setiap transaksi.
                </p>
                <ul class="space-y-3">
                  ${["Produk original bergaransi resmi", "Suku cadang berkualitas tinggi", "Harga transparan tanpa biaya tersembunyi"]
                    .map(
                      (item) => `
                        <li class="flex items-center gap-3 group/item transform transition-all duration-300 hover:translate-x-2">
                          <div class="w-6 h-6 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center group-hover/item:bg-white/40 group-hover/item:scale-110 transition-all duration-300">
                            <i data-lucide="check-circle" class="w-4 h-4 text-white"></i>
                          </div>
                          <span class="text-blue-50">${item}</span>
                        </li>
                      `
                    )
                    .join("")}
                </ul>
              </div>
              <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div class="flex items-center gap-3 mb-4">
                  <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <i data-lucide="zap" class="w-6 h-6 text-white"></i>
                  </div>
                  <div class="text-white/90">Jam Operasional</div>
                </div>
                <div class="space-y-3">
                  <div class="flex justify-between items-center p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors duration-300">
                    <span class="text-white">Setiap Hari</span>
                    <span class="text-cyan-200">07.30 - 21.00</span>
                  </div>
                  <div class="text-center p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors duration-300">
                    <span class="text-cyan-200">Senin - Minggu</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function productsSection() {
  return `
    <section id="produk" class="py-16 md:py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 relative overflow-hidden">
      <div class="absolute inset-0 opacity-30">
        <div class="absolute top-20 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div class="absolute top-40 right-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div class="absolute -bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-5 py-2.5 rounded-full mb-4 border border-blue-200 hover:scale-105 transition-transform duration-300 cursor-pointer">
            <i data-lucide="sparkles" class="w-4 h-4 animate-spin-slow"></i>
            <span>Produk Kami</span>
          </div>
          <h2 class="text-gray-900 mb-4">Produk Berkualitas dengan <span class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Harga Terbaik</span></h2>
          <p class="text-gray-600 max-w-2xl mx-auto text-lg">Kami menyediakan berbagai produk IT original dengan garansi resmi dan harga yang kompetitif</p>
        </div>
        <div id="product-grid" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8"></div>
        <div class="mt-16 relative group">
          <div class="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-pulse"></div>
          <div class="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 md:p-12 text-center shadow-2xl overflow-hidden hover:scale-105 transition-transform duration-500">
            <div class="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float"></div>
            <div class="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float animation-delay-1000"></div>
            <div class="relative">
              <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-4 hover:bg-white/30 transition-colors duration-300">
                <i data-lucide="sparkles" class="w-4 h-4 animate-spin-slow"></i>
                <span>Konsultasi Gratis</span>
              </div>
              <h3 class="text-white mb-4">Butuh Produk Custom atau Konsultasi?</h3>
              <p class="text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">Kami siap membantu Anda menemukan produk yang sesuai dengan kebutuhan dan budget. Konsultasi gratis!</p>
              <a data-scroll="#kontak" class="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-blue-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:scale-110 group/btn cursor-pointer">
                <span>Konsultasi Sekarang</span>
                <i data-lucide="arrow-right" class="w-5 h-5 group-hover/btn:translate-x-2 transition-transform"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function servicesSection() {
  return `
    <section id="layanan" class="py-16 md:py-24 bg-white relative overflow-hidden">
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full blur-3xl animate-float"></div>
        <div class="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl animate-float animation-delay-1000"></div>
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-5 py-2.5 rounded-full mb-4 border border-blue-200 hover:scale-105 transition-transform duration-300 cursor-pointer">
            <i data-lucide="wrench" class="w-4 h-4 animate-wiggle"></i>
            <span>Layanan Kami</span>
          </div>
          <h2 class="text-gray-900 mb-4">Layanan <span class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Service &amp; Instalasi</span> Profesional</h2>
          <p class="text-gray-600 max-w-2xl mx-auto text-lg">Teknisi berpengalaman siap membantu mengatasi berbagai masalah IT Anda dengan cepat dan tepat</p>
        </div>
        <div id="service-grid" class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"></div>
        <div id="service-extras" class="grid md:grid-cols-3 gap-8"></div>
      </div>
    </section>
  `;
}

function paymentSection() {
  return `
    <section id="pembayaran" class="py-16 md:py-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div class="absolute top-10 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div class="absolute bottom-10 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div class="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-5 py-2.5 rounded-full mb-4 border border-blue-200">
            <i data-lucide="credit-card" class="w-4 h-4"></i>
            <span>Ketentuan Pembayaran</span>
          </div>
          <h2 class="text-gray-900 mb-4">Sistem Pembayaran yang <span class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Transparan &amp; Aman</span></h2>
          <p class="text-gray-600 max-w-2xl mx-auto text-lg">Kami menerapkan sistem pembayaran yang jelas dan menguntungkan pelanggan</p>
        </div>
        <div class="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          <div class="group relative">
            <div class="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div class="relative bg-white rounded-3xl p-8 shadow-2xl border-2 border-blue-100 hover:border-blue-200 transition-all duration-300 hover:-translate-y-1">
              <div class="absolute top-0 right-0 w-32 h-32 opacity-5">
                <i data-lucide="shopping-cart" class="w-full h-full text-blue-600"></i>
              </div>
              <div class="relative w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <i data-lucide="shopping-cart" class="w-8 h-8 text-white"></i>
              </div>
              <h3 class="text-gray-900 mb-4">Produk &amp; Paket Jasa</h3>
              <div class="relative mb-6 overflow-hidden rounded-2xl">
                <div class="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 opacity-10"></div>
                <div class="relative bg-gradient-to-br from-blue-50 to-cyan-50 p-6 border-2 border-blue-200">
                  <div class="flex items-center gap-2 text-blue-700 mb-2">
                    <i data-lucide="wallet" class="w-5 h-5"></i>
                    <span>Down Payment (DP)</span>
                  </div>
                  <div class="text-gray-900">50% dari total harga</div>
                </div>
              </div>
              <ul class="space-y-3 mb-6">
                ${[
                  "Berlaku untuk pembelian produk komputer, laptop, CCTV, printer, dll",
                  "Berlaku untuk paket instalasi CCTV & WiFi",
                  "DP dibayarkan saat order dikonfirmasi",
                  "Pelunasan saat barang/pekerjaan selesai",
                ]
                  .map(
                    (item) => `
                      <li class="flex items-start gap-3 group/item">
                        <div class="w-6 h-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transform group-hover/item:scale-110 transition-transform"><i data-lucide="check-circle" class="w-4 h-4 text-white"></i></div>
                        <span class="text-gray-700 leading-relaxed">${item}</span>
                      </li>
                    `
                  )
                  .join("")}
              </ul>
              <div class="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-5 border border-blue-100">
                <div class="text-blue-700 mb-2 flex items-center gap-2">
                  <i data-lucide="sparkles" class="w-4 h-4"></i>
                  <span>Contoh:</span>
                </div>
                <p class="text-gray-700 leading-relaxed">Paket CCTV Rp 5.000.000<br><span class="text-blue-600">DP: Rp 2.500.000</span><br>Pelunasan: Rp 2.500.000</p>
              </div>
            </div>
          </div>
          <div class="group relative">
            <div class="absolute inset-0 bg-gradient-to-br from-green-500 to-teal-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div class="relative bg-white rounded-3xl p-8 shadow-2xl border-2 border-green-100 hover:border-green-200 transition-all duration-300 hover:-translate-y-1">
              <div class="absolute top-0 right-0 w-32 h-32 opacity-5">
                <i data-lucide="wrench" class="w-full h-full text-green-600"></i>
              </div>
              <div class="relative w-16 h-16 bg-gradient-to-br from-green-600 to-teal-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <i data-lucide="wrench" class="w-8 h-8 text-white"></i>
              </div>
              <h3 class="text-gray-900 mb-4">Jasa Murni (Service/Instalasi)</h3>
              <div class="relative mb-6 overflow-hidden rounded-2xl">
                <div class="absolute inset-0 bg-gradient-to-br from-green-500 to-teal-500 opacity-10"></div>
                <div class="relative bg-gradient-to-br from-green-50 to-teal-50 p-6 border-2 border-green-200">
                  <div class="flex items-center gap-2 text-green-700 mb-2">
                    <i data-lucide="check-circle" class="w-5 h-5"></i>
                    <span>Down Payment (DP)</span>
                  </div>
                  <div class="text-gray-900">0% - Tanpa DP</div>
                </div>
              </div>
              <ul class="space-y-3 mb-6">
                ${[
                  "Berlaku untuk service laptop, komputer, printer, CCTV, jaringan",
                  "Pembayaran dilakukan setelah pekerjaan selesai",
                  "Tidak ada biaya tersembunyi",
                  "Gratis konsultasi dan diagnosa awal",
                ]
                  .map(
                    (item) => `
                      <li class="flex items-start gap-3 group/item">
                        <div class="w-6 h-6 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transform group-hover/item:scale-110 transition-transform"><i data-lucide="check-circle" class="w-4 h-4 text-white"></i></div>
                        <span class="text-gray-700 leading-relaxed">${item}</span>
                      </li>
                    `
                  )
                  .join("")}
              </ul>
              <div class="bg-gradient-to-br from-gray-50 to-green-50 rounded-2xl p-5 border border-green-100">
                <div class="text-green-700 mb-2 flex items-center gap-2">
                  <i data-lucide="sparkles" class="w-4 h-4"></i>
                  <span>Contoh:</span>
                </div>
                <p class="text-gray-700 leading-relaxed">Service laptop error<br><span class="text-green-600">Diagnosa: Gratis</span><br>Bayar setelah laptop selesai &amp; normal</p>
              </div>
            </div>
          </div>
        </div>
        <div class="relative group max-w-5xl mx-auto">
          <div class="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
          <div class="relative bg-white rounded-3xl p-8 shadow-2xl overflow-hidden">
            <div class="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl opacity-30"></div>
            <div class="relative flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <i data-lucide="credit-card" class="w-6 h-6 text-white"></i>
              </div>
              <h3 class="text-gray-900">Metode Pembayaran</h3>
            </div>
            <div class="relative grid md:grid-cols-2 gap-6">
              ${[
                { title: "Transfer Bank", desc: "BCA, BNI", color: "from-blue-500 to-cyan-500" },
                { title: "Tunai", desc: "Bayar di tempat", color: "from-green-500 to-teal-500" },
              ]
                .map(
                  (method) => `
                    <div class="group/card relative">
                      <div class="absolute inset-0 bg-gradient-to-br ${method.color} rounded-2xl blur-lg opacity-0 group-hover/card:opacity-30 transition-opacity"></div>
                      <div class="relative text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 hover:border-transparent hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                        <div class="w-12 h-12 bg-gradient-to-br ${method.color} rounded-xl mx-auto mb-3 flex items-center justify-center transform group-hover/card:scale-110 transition-transform">
                          <i data-lucide="credit-card" class="w-6 h-6 text-white"></i>
                        </div>
                        <div class="text-gray-900 mb-2">${method.title}</div>
                        <p class="text-gray-600">${method.desc}</p>
                      </div>
                    </div>
                  `
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function testimonialsSection() {
  return `
    <section id="testimoni" class="py-16 md:py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 relative overflow-hidden">
      <div class="absolute inset-0 opacity-30">
        <div class="absolute top-20 right-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div class="absolute bottom-20 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>
      <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-5 py-2.5 rounded-full mb-4 border border-blue-200">
            <i data-lucide="star" class="w-4 h-4"></i>
            <span>Testimoni</span>
          </div>
          <h2 class="text-gray-900 mb-4">Bagikan <span class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Pengalaman Anda</span></h2>
          <p class="text-gray-600 max-w-2xl mx-auto text-lg">Kepuasan pelanggan adalah prioritas utama kami. Bagikan pengalaman Anda menggunakan produk atau layanan kami!</p>
        </div>
        <div id="testimonial-success" class="hidden mb-8 bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-4 rounded-2xl shadow-lg flex items-center gap-3">
          <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <i data-lucide="thumbs-up" class="w-5 h-5"></i>
          </div>
          <div>
            <div class="font-semibold">Terima Kasih!</div>
            <div class="text-sm opacity-90">Testimoni Anda berhasil ditambahkan dan ditampilkan di bawah</div>
          </div>
        </div>
        <div id="testimonial-error" class="hidden mb-8 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl shadow-lg flex items-center gap-3">
          <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <i data-lucide="alert-circle" class="w-5 h-5"></i>
          </div>
          <div>
            <div class="font-semibold">Gagal menyimpan testimoni</div>
            <div id="testimonial-error-text" class="text-sm opacity-90">Silakan coba lagi beberapa saat.</div>
          </div>
        </div>
        <div class="relative group mb-16">
          <div class="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
          <div class="relative bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 overflow-hidden">
            <div class="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl opacity-30"></div>
            <div class="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-30"></div>
            <div class="relative">
              <div class="flex items-center gap-3 mb-8">
                <div class="w-14 h-14 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <i data-lucide="message-circle" class="w-7 h-7 text-white"></i>
                </div>
                <div>
                  <h3 class="text-gray-900">Kirim Testimoni Anda</h3>
                  <p class="text-gray-600">Bantu pelanggan lain dengan berbagi pengalaman Anda</p>
                </div>
              </div>
              <form id="testimonial-form" class="space-y-6">
                <div>
                  <label class="block text-gray-700 mb-3">Rating *</label>
                  <div id="rating-stars" class="flex gap-2"></div>
                  <p id="rating-helper" class="text-gray-500 mt-2"></p>
                </div>
                <div class="grid md:grid-cols-2 gap-6">
                  <div>
                    <label for="testimonial-name" class="block text-gray-700 mb-2">Nama Lengkap *</label>
                    <input id="testimonial-name" type="text" required class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition-all bg-white" placeholder="Nama Anda" />
                  </div>
                  <div>
                    <label for="testimonial-role" class="block text-gray-700 mb-2">Profesi / Status *</label>
                    <input id="testimonial-role" type="text" required class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition-all bg-white" placeholder="Contoh: Pengusaha, Mahasiswa, dll" />
                  </div>
                </div>
                <div>
                  <label for="testimonial-message" class="block text-gray-700 mb-2">Testimoni Anda *</label>
                  <textarea id="testimonial-message" required rows="6" class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition-all resize-none bg-white" placeholder="Ceritakan pengalaman Anda menggunakan produk atau layanan kami..."></textarea>
                </div>
                <div>
                  <label for="testimonial-image" class="block text-gray-700 mb-2">Foto Anda (opsional)</label>
                  <input id="testimonial-image" type="file" accept="image/*" class="w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-blue-600 file:via-purple-600 file:to-pink-600 file:text-white hover:file:opacity-90 cursor-pointer" />
                  <p class="text-gray-500 text-sm mt-2">Format jpg/png, ukuran maksimal 5MB. Gunakan foto terbaik Anda.</p>
                  <p id="testimonial-image-info" class="text-gray-600 text-sm mt-2 hidden"></p>
                </div>
                <button type="submit" class="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:-translate-y-1 group/btn">
                  <i data-lucide="send" class="w-5 h-5 group-hover/btn:translate-x-1 transition-transform"></i>
                  <span>Kirim Testimoni</span>
                </button>
                <p class="text-gray-600 text-center">* Wajib diisi</p>
              </form>
            </div>
          </div>
        </div>
        <div id="testimonial-list" class="space-y-6 mb-16"></div>
        <div id="testimonial-stats" class="grid md:grid-cols-3 gap-6"></div>
      </div>
    </section>
  `;
}

function contactSection() {
  return `
    <section id="kontak" class="py-16 md:py-24 bg-white relative overflow-hidden">
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-10 left-10 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full blur-3xl"></div>
        <div class="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl"></div>
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-5 py-2.5 rounded-full mb-4 border border-blue-200">
            <i data-lucide="message-circle" class="w-4 h-4"></i>
            <span>Hubungi Kami</span>
          </div>
          <h2 class="text-gray-900 mb-4">Konsultasi Gratis untuk <span class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Solusi IT Anda</span></h2>
          <p class="text-gray-600 max-w-2xl mx-auto text-lg">Punya pertanyaan atau butuh konsultasi? Tim kami siap membantu Anda menemukan solusi terbaik</p>
        </div>
        <div class="grid md:grid-cols-2 gap-12">
          <div>
            <h3 class="text-gray-900 mb-6">Informasi Kontak</h3>
            <div id="contact-info" class="space-y-6"></div>
          </div>
          <div class="group relative">
            <div class="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
            <div class="relative bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 border border-gray-200">
              <div class="flex items-center gap-2 mb-6">
                <i data-lucide="sparkles" class="w-6 h-6 text-blue-600"></i>
                <h3 class="text-gray-900">Kirim Pesan</h3>
              </div>
              <form id="contact-form" class="space-y-6">
                <div>
                  <label for="contact-name" class="block text-gray-700 mb-2">Nama Lengkap *</label>
                  <input id="contact-name" type="text" required class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all bg-white" placeholder="Masukkan nama Anda" />
                </div>
                <div>
                  <label for="contact-whatsapp" class="block text-gray-700 mb-2">Nomor WhatsApp *</label>
                  <input id="contact-whatsapp" type="tel" required class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all bg-white" placeholder="08123456789" />
                </div>
                <div>
                  <label for="contact-email" class="block text-gray-700 mb-2">Email</label>
                  <input id="contact-email" type="email" class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all bg-white" placeholder="email@example.com" />
                </div>
                <div>
                  <label for="contact-message" class="block text-gray-700 mb-2">Pesan *</label>
                  <textarea id="contact-message" rows="5" required class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none bg-white" placeholder="Tuliskan pertanyaan atau kebutuhan Anda..."></textarea>
                </div>
                <button type="submit" class="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-6 py-4 rounded-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:-translate-y-0.5 group/btn">
                  <i data-lucide="message-circle" class="w-5 h-5 group-hover/btn:scale-110 transition-transform"></i>
                  <span>Kirim via WhatsApp</span>
                </button>
                <p class="text-gray-600 text-center">* Wajib diisi</p>
              </form>
            </div>
          </div>
        </div>
        <div class="mt-16 group relative">
          <div class="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
          <div class="relative rounded-3xl overflow-hidden border-2 border-gray-200 shadow-2xl">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.0276951234567!2d115.35427!3d-8.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd21d5c8888888%3A0x8888888888888888!2sLC%2C%20Jl.%20Baladewa%20No.8%2C%20Umabukal%2C%20Kec.%20Bangli%2C%20Kabupaten%20Bangli%2C%20Bali%2080613!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="w-full h-96" title="Lokasi Soulmate Komputer"></iframe>
            <div class="absolute bottom-6 left-6 right-6">
              <div class="bg-white/95 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-gray-100">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <i data-lucide="map-pin" class="w-6 h-6 text-white"></i>
                  </div>
                  <div class="flex-1">
                    <h4 class="text-gray-900 mb-1">Soulmate Komputer</h4>
                    <p class="text-gray-600 leading-relaxed">LC, Jl. Baladewa No.8, Umabukal<br>Kec. Bangli, Kab. Bangli, Bali 80613</p>
                    <a href="https://maps.app.goo.gl/cVNU6KwsxLy8bXNd8" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 mt-3 text-blue-600 hover:text-blue-700 transition-colors group/link">
                      <span>Buka di Google Maps</span>
                      <svg class="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function footerSection() {
  return `
    <footer class="relative bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div class="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div class="flex items-center gap-3 mb-6 group">
              <div class="relative">
                <div class="absolute inset-0 bg-blue-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div class="relative bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-500 p-2 rounded-xl shadow-xl">
                  <i data-lucide="monitor" class="w-6 h-6 text-white"></i>
                </div>
              </div>
              <div>
                <span class="text-white block leading-tight">Soulmate Komputer</span>
                <span class="text-blue-300 text-xs flex items-center gap-1">
                  <i data-lucide="sparkles" class="w-3 h-3"></i>
                  IT Solutions
                </span>
              </div>
            </div>
            <p class="text-gray-400 mb-6 leading-relaxed">Sahabat terbaik solusi IT Anda. Menyediakan produk dan layanan komputer, CCTV, dan jaringan terpercaya.</p>
            <div class="flex gap-4">
              ${["facebook", "instagram", "twitter"]
                .map(
                  (name) => `
                    <a href="#" class="group w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-500 transition-all duration-300 border border-white/10 hover:border-transparent hover:scale-110" aria-label="${name}">
                      <i data-lucide="${name}" class="w-5 h-5 group-hover:scale-110 transition-transform"></i>
                    </a>
                  `
                )
                .join("")}
            </div>
          </div>
          <div>
            <h3 class="text-white mb-6 flex items-center gap-2"><div class="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>Link Cepat</h3>
            <ul class="space-y-3" id="footer-quick-links"></ul>
          </div>
          <div>
            <h3 class="text-white mb-6 flex items-center gap-2"><div class="w-1 h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>Layanan</h3>
            <ul class="space-y-3" id="footer-services"></ul>
          </div>
          <div>
            <h3 class="text-white mb-6 flex items-center gap-2"><div class="w-1 h-6 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>Kontak</h3>
            <ul class="space-y-4" id="footer-contact"></ul>
          </div>
        </div>
        <div class="pt-8 border-t border-white/10">
          <div class="flex flex-col md:flex-row justify-between items-center gap-4">
            <p class="text-gray-400">(c) 2024 Soulmate Komputer. All rights reserved.</p>
            <div class="flex gap-6">
              ${["Privacy Policy", "Terms of Service"]
                .map(
                  (item) => `
                    <a href="#" class="text-gray-400 hover:text-white transition-colors duration-200 relative group">
                      ${item}
                      <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                    </a>
                  `
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function floatingWASection() {
  return `
    <div class="fixed bottom-6 right-6 z-50 group" id="floating-wa">
      <div class="absolute bottom-20 right-0 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none" id="floating-wa-tooltip">
        <span class="text-sm">Butuh bantuan? Chat kami!</span>
        <div class="absolute -bottom-1 right-4 w-2 h-2 bg-gray-900 transform rotate-45"></div>
      </div>
      <button id="floating-wa-toggle" class="relative w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300 hover:shadow-green-500/50 group-hover:rotate-12 animate-bounce-slow">
        <span class="absolute inset-0 rounded-full bg-green-500 opacity-75 animate-ping"></span>
        <i data-lucide="message-circle" class="w-8 h-8 text-white relative z-10"></i>
        <span class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs animate-pulse">1</span>
      </button>
      <div id="floating-wa-card" class="hidden absolute bottom-20 right-0 bg-white rounded-2xl shadow-2xl p-4 w-72 border border-gray-100">
        <div class="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
              <i data-lucide="message-circle" class="w-6 h-6 text-white"></i>
            </div>
            <div>
              <h4 class="text-gray-900">Soulmate Komputer</h4>
              <div class="flex items-center gap-1.5">
                <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span class="text-gray-600 text-sm">Online</span>
              </div>
            </div>
          </div>
          <button id="floating-wa-close" class="text-gray-400 hover:text-gray-600 transition-colors" aria-label="Tutup">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>
        <div class="mb-4">
          <div class="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl rounded-tl-none p-4 border border-blue-100">
            <p class="text-gray-700 text-sm leading-relaxed">
              Halo! Ada yang bisa kami bantu?
              <br><br>Pilih salah satu nomor WhatsApp kami di bawah untuk chat langsung!
            </p>
          </div>
          <span class="text-gray-400 text-xs mt-1 block">Baru saja</span>
        </div>
        <div id="floating-wa-buttons" class="space-y-2 mb-4"></div>
        <div class="pt-3 border-t border-gray-100">
          <p class="text-gray-500 text-xs mb-2">Atau hubungi via telepon:</p>
          <div id="floating-wa-calls" class="space-y-2"></div>
        </div>
      </div>
    </div>
  `;
}

function populateNav() {
  const desktop = document.getElementById("desktop-nav");
  const mobile = document.getElementById("mobile-menu");
  const toggle = document.getElementById("mobile-toggle");

  if (desktop) {
    desktop.innerHTML =
      navItems
        .map(
          (item) => `
          <a href="${item.href}" data-scroll="${item.href}" class="transition-all duration-300 relative group text-gray-700 hover:text-blue-600">
            ${item.name}
            <span class="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300 w-0 group-hover:w-full"></span>
          </a>
        `
        )
        .join("") +
      `
        <a data-scroll="#kontak" class="relative bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white px-6 py-2.5 rounded-xl overflow-hidden group hover:scale-105 hover:shadow-xl hover:shadow-blue-200 transition-all duration-300 cursor-pointer">
          <span class="relative z-10">Chat WhatsApp</span>
          <div class="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </a>
      `;
  }

  if (mobile) {
    mobile.innerHTML =
      navItems
        .map(
          (item) => `
            <a href="${item.href}" data-scroll="${item.href}" class="block py-3 text-gray-700 hover:text-blue-600 transition-colors">
              ${item.name}
            </a>
          `
        )
        .join("") +
      `
        <a data-scroll="#kontak" class="block mt-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-xl text-center cursor-pointer">
          Chat WhatsApp
        </a>
      `;
  }

  if (toggle && mobile) {
    toggle.addEventListener("click", () => {
      mobile.classList.toggle("hidden");
      toggle.innerHTML = mobile.classList.contains("hidden")
        ? `<i data-lucide="menu" class="w-6 h-6"></i>`
        : `<i data-lucide="x" class="w-6 h-6"></i>`;
      refreshIcons();
    });
  }

  window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;
    if (window.scrollY > 10) {
      navbar.classList.add("bg-white/90", "shadow-lg", "shadow-blue-100/50");
    } else {
      navbar.classList.remove("bg-white/90", "shadow-lg", "shadow-blue-100/50");
    }
  });
}

function populateHero() {
  const statWrap = document.getElementById("hero-stats");
  const cardWrap = document.getElementById("hero-services");

  if (statWrap) {
    statWrap.innerHTML = heroStats
      .map(
        (stat, idx) => `
          <div data-animate class="relative group transform transition-all duration-500 opacity-0 translate-y-6" style="transition-delay:${idx * 100}ms">
            <div class="absolute inset-0 bg-gradient-to-br ${stat.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
            <div class="relative bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-gray-100 group-hover:border-blue-200 transition-all group-hover:scale-110 group-hover:-translate-y-1 duration-300">
              <i data-lucide="${stat.icon}" class="w-6 h-6 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-2 group-hover:scale-125 transition-transform"></i>
              <div class="text-blue-600">
                <span data-counter-target="${stat.value}" data-counter-suffix="${stat.suffix || ""}">0</span>
              </div>
              <div class="text-gray-600">${stat.label}</div>
            </div>
          </div>
        `
      )
      .join("");
  }

  if (cardWrap) {
    cardWrap.innerHTML = heroCards
      .map(
        (item, idx) => `
          <div data-animate class="group relative ${idx === 1 || idx === 3 ? "mt-8" : ""} opacity-0 translate-y-6" style="animation-delay:${item.delay}ms">
            <div class="absolute inset-0 bg-gradient-to-br ${item.color} rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition-all duration-300"></div>
            <div class="relative bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer ${item.featured ? "ring-2 ring-orange-400 ring-offset-2" : ""}">
              <div class="w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                <i data-lucide="${item.icon}" class="w-8 h-8 text-white"></i>
              </div>
              <h3 class="text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">${item.title}</h3>
              <p class="text-gray-600">${item.desc}</p>
              ${
                item.featured
                  ? `<div class="absolute -top-3 -right-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-3 py-1 rounded-full shadow-lg animate-pulse">HOT!</div>`
                  : ""
              }
            </div>
          </div>
        `
      )
      .join("");
  }
}

function populateAbout() {
  const wrap = document.getElementById("about-features");
  if (!wrap) return;
  wrap.innerHTML = aboutFeatures
    .map(
      (feature, index) => `
        <div data-animate class="group relative transform transition-all duration-700 opacity-0 translate-y-6" style="transition-delay:${index * 100}ms">
          <div class="absolute inset-0 bg-gradient-to-br ${feature.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition-all duration-500"></div>
          <div class="relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-105 border border-gray-100 hover:border-transparent cursor-pointer">
            <div class="w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg">
              <i data-lucide="${feature.icon}" class="w-8 h-8 text-white"></i>
            </div>
            <h3 class="text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">${feature.title}</h3>
            <p class="text-gray-600 leading-relaxed">${feature.description}</p>
            <div class="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl ${feature.color} opacity-10 rounded-tl-full transform scale-0 group-hover:scale-100 transition-transform duration-500"></div>
          </div>
        </div>
      `
    )
    .join("");
}

function populateProducts() {
  const wrap = document.getElementById("product-grid");
  if (!wrap) return;
  wrap.innerHTML = products
    .map(
      (product, index) => `
        <div data-animate class="group relative transform transition-all duration-700 opacity-0 translate-y-6" style="transition-delay:${index * 100}ms">
          ${product.popular ? `<div class="absolute -top-4 -right-4 z-10 animate-bounce-slow"><div class="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-1"><i data-lucide="star" class="w-4 h-4"></i><span>Popular</span></div></div>` : ""}
          <div class="absolute inset-0 bg-gradient-to-br ${product.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-50 transition-all duration-500"></div>
          <div class="relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-105 border ${product.popular ? "border-orange-200 ring-2 ring-orange-400" : "border-gray-100"} overflow-hidden cursor-pointer">
            <div class="relative mb-6">
              <div class="absolute inset-0 bg-gradient-to-br ${product.color} rounded-2xl blur-md opacity-50 group-hover:opacity-70 transition-opacity"></div>
              <div class="relative w-20 h-20 bg-gradient-to-br ${product.color} rounded-2xl flex items-center justify-center transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-xl">
                <i data-lucide="${product.icon}" class="w-10 h-10 text-white"></i>
              </div>
            </div>
            <h3 class="text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">${product.name}</h3>
            <p class="text-gray-600 mb-6 leading-relaxed">${product.description}</p>
            <ul class="space-y-3 mb-8">
              ${product.features
                .map(
                  (feature, idx) => `
                    <li class="flex items-center gap-3 text-gray-700 transform group-hover:translate-x-1 transition-transform duration-300" style="transition-delay:${idx * 50}ms">
                      <div class="w-2 h-2 bg-gradient-to-r ${product.color} rounded-full shadow-sm group-hover:scale-150 transition-transform"></div>
                      <span>${feature}</span>
                    </li>
                  `
                )
                .join("")}
            </ul>
            <a data-scroll="#kontak" class="inline-flex items-center gap-2 text-transparent bg-gradient-to-r ${product.color} bg-clip-text hover:gap-3 transition-all duration-300 group/link cursor-pointer">
              <span>Hubungi untuk Harga</span>
              <i data-lucide="arrow-right" class="w-4 h-4 text-blue-600 group-hover/link:translate-x-1 transition-transform"></i>
            </a>
            <div class="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${product.color} opacity-10 rounded-bl-full transform scale-0 group-hover:scale-100 transition-transform duration-500"></div>
          </div>
        </div>
      `
    )
    .join("");
}

function populateServices() {
  const wrap = document.getElementById("service-grid");
  const extraWrap = document.getElementById("service-extras");

  if (wrap) {
    wrap.innerHTML = services
      .map(
        (service, index) => `
          <div data-animate class="group relative transform transition-all duration-700 opacity-0 translate-y-6" style="transition-delay:${index * 80}ms">
            <div class="absolute inset-0 bg-gradient-to-br ${service.color} rounded-2xl blur-lg transition-all duration-500 opacity-0 group-hover:opacity-40 group-hover:scale-110"></div>
            <div class="relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100 hover:border-transparent overflow-hidden cursor-pointer">
              <div class="absolute top-0 right-0 w-24 h-24 opacity-5 transition-all duration-500">
                <i data-lucide="${service.icon}" class="w-full h-full text-gray-900"></i>
              </div>
              <div class="relative w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-4 transform transition-all duration-500 shadow-lg group-hover:scale-125 group-hover:rotate-12">
                <i data-lucide="${service.icon}" class="w-7 h-7 text-white"></i>
              </div>
              <h3 class="text-gray-900 mb-2 relative z-10 transition-colors duration-300 group-hover:text-blue-600">${service.name}</h3>
              <p class="text-gray-600 mb-4 leading-relaxed relative z-10">${service.description}</p>
              <div class="pt-4 border-t border-gray-200 relative z-10 transition-all duration-300 group-hover:border-blue-200">
                <div class="text-transparent bg-gradient-to-r ${service.color} bg-clip-text transform transition-all duration-300 group-hover:scale-110">
                  ${service.price}
                </div>
              </div>
              <div class="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr ${service.color} opacity-10 rounded-tr-full transform transition-all duration-500 scale-0 group-hover:scale-100"></div>
            </div>
          </div>
        `
      )
      .join("");
  }

  if (extraWrap) {
    extraWrap.innerHTML = serviceExtras
      .map(
        (feature, idx) => `
          <div data-animate class="group relative transform transition-all duration-700 opacity-0 translate-y-6" style="transition-delay:${(services.length + idx) * 80}ms">
            <div class="absolute inset-0 bg-gradient-to-br ${feature.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
            <div class="relative text-center bg-white p-8 rounded-3xl border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
              <div class="w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 transform group-hover:scale-125 group-hover:-rotate-6 transition-all duration-500 shadow-lg">
                <i data-lucide="${feature.icon}" class="w-8 h-8 text-white"></i>
              </div>
              <h3 class="text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">${feature.title}</h3>
              <p class="text-gray-600 leading-relaxed">${feature.desc}</p>
            </div>
          </div>
        `
      )
      .join("");
  }
}

function populateContact() {
  const wrap = document.getElementById("contact-info");
  if (wrap) {
    wrap.innerHTML = contactInfo
      .map(
        (item) => `
          <div class="flex items-start gap-4 group">
            <div class="w-14 h-14 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
              <i data-lucide="${item.icon}" class="w-7 h-7 text-white"></i>
            </div>
            <div>
              <div class="text-gray-900 mb-1">${item.title}</div>
              <p class="text-gray-600 whitespace-pre-line leading-relaxed">${item.desc}</p>
            </div>
          </div>
        `
      )
      .join("");
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name")?.value || "";
      const email = document.getElementById("contact-email")?.value || "";
      const message = document.getElementById("contact-message")?.value || "";
      const waNumber = whatsappNumbers[1].number;
      const waMessage = `Halo Soulmate Komputer,%0A%0ANama: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0APesan: ${encodeURIComponent(message)}`;
      const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;
      window.open(waUrl, "_blank");
    });
  }
}

function populateFooter() {
  const quick = document.getElementById("footer-quick-links");
  const serviceList = document.getElementById("footer-services");
  const contactList = document.getElementById("footer-contact");

  if (quick) {
    quick.innerHTML = footerQuick
      .map(
        (link) => `
          <li>
            <a href="${link.href}" data-scroll="${link.href}" class="text-gray-400 hover:text-white transition-colors duration-200 inline-flex items-center gap-2 group">
              <div class="w-1.5 h-1.5 bg-blue-400 rounded-full group-hover:w-2 group-hover:h-2 transition-all"></div>
              ${link.name}
            </a>
          </li>
        `
      )
      .join("");
  }

  if (serviceList) {
    serviceList.innerHTML = footerServices
      .map(
        (service) => `
          <li>
            <a href="${service.href}" data-scroll="${service.href}" class="text-gray-400 hover:text-white transition-colors duration-200 inline-flex items-center gap-2 group">
              <div class="w-1.5 h-1.5 bg-purple-400 rounded-full group-hover:w-2 group-hover:h-2 transition-all"></div>
              ${service.name}
            </a>
          </li>
        `
      )
      .join("");
  }

  if (contactList) {
    contactList.innerHTML = footerContacts
      .map(
        (item) => `
          <li class="flex items-start gap-3 group">
            <div class="w-8 h-8 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-gradient-to-br group-hover:from-blue-500 group-hover:to-purple-500 transition-all duration-300">
              <i data-lucide="${item.icon}" class="w-4 h-4 text-blue-300 group-hover:text-white transition-colors"></i>
            </div>
            <span class="text-gray-400 whitespace-pre-line leading-relaxed group-hover:text-gray-300 transition-colors">${item.text}</span>
          </li>
        `
      )
      .join("");
  }
}

function initFloatingWhatsApp() {
  const toggle = document.getElementById("floating-wa-toggle");
  const card = document.getElementById("floating-wa-card");
  const close = document.getElementById("floating-wa-close");
  const buttons = document.getElementById("floating-wa-buttons");
  const calls = document.getElementById("floating-wa-calls");

  if (buttons) {
    buttons.innerHTML = whatsappNumbers
      .map(
        (wa) => `
          <button data-wa="${wa.number}" class="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 px-4 rounded-xl flex items-center justify-between gap-2 hover:shadow-xl hover:scale-105 transition-all duration-300 group/btn">
            <div class="flex items-center gap-3">
              <i data-lucide="message-circle" class="w-5 h-5 group-hover/btn:scale-110 transition-transform"></i>
              <div class="text-left">
                <div class="text-sm opacity-90">${wa.name}</div>
                <div class="text-xs opacity-75">${wa.label}</div>
              </div>
            </div>
            <span class="text-xl">→</span>
          </button>
        `
      )
      .join("");
  }

  if (calls) {
    calls.innerHTML = whatsappNumbers
      .map(
        (wa) => `
          <a href="tel:+${wa.number}" class="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors text-sm group/link">
            <div class="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center group-hover/link:bg-blue-100 transition-colors">
              📞
            </div>
            <span>${wa.label}</span>
          </a>
        `
      )
      .join("");
  }

  if (toggle && card) {
    toggle.addEventListener("click", () => {
      card.classList.toggle("hidden");
      refreshIcons();
    });
  }

  if (close && card) {
    close.addEventListener("click", () => card.classList.add("hidden"));
  }

  if (buttons) {
    buttons.addEventListener("click", (e) => {
      const target = e.target.closest("[data-wa]");
      if (!target) return;
      const number = target.getAttribute("data-wa");
      const message = "Halo Soulmate Komputer, saya ingin bertanya tentang produk/layanan Anda.";
      window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank");
    });
  }
}

function initAnimations() {
  const animated = document.querySelectorAll("[data-animate]");
  animated.forEach((el) => {
    el.classList.add("opacity-0", "translate-y-6", "transition-all", "duration-700");
  });
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("opacity-0", "translate-y-6");
          entry.target.classList.add("opacity-100", "translate-y-0");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  animated.forEach((el) => observer.observe(el));

  const counters = document.querySelectorAll("[data-counter-target]");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.counting) return;
        el.dataset.counting = "true";
        const target = Number(el.getAttribute("data-counter-target") || "0");
        const suffix = el.getAttribute("data-counter-suffix") || "";
        animateCounter(el, target, suffix);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((el) => counterObserver.observe(el));
}

function animateCounter(element, end, suffix) {
  const duration = 2000;
  const start = 0;
  let startTime = null;
  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = `${value}${suffix}`;
    if (progress < 1) window.requestAnimationFrame(step);
  }
  window.requestAnimationFrame(step);
}

function initSmoothScroll() {
  document.body.addEventListener("click", (e) => {
    const target = e.target.closest("[data-scroll]");
    if (!target) return;
    e.preventDefault();
    const href = target.getAttribute("data-scroll");
    const element = href ? document.querySelector(href) : null;
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      const mobileMenu = document.getElementById("mobile-menu");
      if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
        mobileMenu.classList.add("hidden");
      }
    }
  });
}

function initSectionHighlight() {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll("[data-scroll]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          links.forEach((link) => {
            if (link.getAttribute("data-scroll") === id) {
              link.classList.add("text-blue-600", "scale-110");
            } else {
              link.classList.remove("text-blue-600", "scale-110");
            }
          });
        }
      });
    },
    { threshold: 0.45 }
  );
  sections.forEach((section) => observer.observe(section));
}

function initTestimonials() {
  // ===== INITIALIZE TESTIMONIALS FORM & DISPLAY =====

  // Ambil element form testimoni
  const form = document.getElementById("testimonial-form");
  // Ambil element untuk success message
  const success = document.getElementById("testimonial-success");
  // Ambil element untuk error box
  const errorBox = document.getElementById("testimonial-error");
  // Ambil element untuk error message detail
  const errorText = document.getElementById("testimonial-error-text");
  // Ambil element untuk daftar testimoni
  const list = document.getElementById("testimonial-list");
  // Ambil element untuk statistik testimoni
  const stats = document.getElementById("testimonial-stats");
  // Ambil element untuk rating stars
  const ratingStars = document.getElementById("rating-stars");
  // Ambil element untuk rating helper text
  const ratingHelper = document.getElementById("rating-helper");
  // Ambil element untuk image input
  const imageInput = document.getElementById("testimonial-image");
  // Ambil element untuk image info (nama & size file)
  const imageInfo = document.getElementById("testimonial-image-info");
  // Ambil button submit dari form
  const submitButton = form?.querySelector("button[type='submit']");

  // Variable untuk menyimpan rating user (default 5)
  let rating = 5;

  // Render rating stars UI
  renderStars();
  // Render daftar testimoni dari data
  renderTestimonials();
  // Render statistik testimoni
  renderStats();

  // Fungsi untuk render 5 bintang rating UI
  function renderStars() {
    // Jika element tidak ditemukan, return
    if (!ratingStars) return;
    // Generate 5 button bintang dengan data-star attribute
    ratingStars.innerHTML = [1, 2, 3, 4, 5]
      .map(
        (star) => `
          <!-- Button bintang dengan data-star attribute untuk tracking rating -->
          <button type="button" data-star="${star}" class="group transition-transform hover:scale-125 active:scale-110">
            <!-- SVG star icon: filled jika <= rating, outline jika > rating -->
            <svg class="w-10 h-10 ${star <= rating ? "text-yellow-400" : "text-gray-300"}" viewBox="0 0 24 24" fill="${star <= rating ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.5">
              <!-- SVG path untuk star shape -->
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
            </svg>
          </button>
        `
      )
      .join("");
    // Update rating helper text
    updateRatingHelper();
  }

  // Event listener: klik bintang untuk set rating
  ratingStars?.addEventListener("click", (e) => {
    // Ambil button yang di-klik (dengan data-star attribute)
    const target = e.target.closest("[data-star]");
    // Jika tidak ada button, return
    if (!target) return;
    // Set rating ke nilai data-star dari button yang di-klik
    rating = Number(target.getAttribute("data-star"));
    // Re-render bintang dengan rating baru
    renderStars();
  });

  // Fungsi untuk update rating helper text berdasarkan rating value
  function updateRatingHelper() {
    // Jika element tidak ditemukan, return
    if (!ratingHelper) return;
    // Object mapping rating ke message
    const messages = {
      5: "Luar biasa!",      // Rating 5
      4: "Sangat baik!",     // Rating 4
      3: "Baik",             // Rating 3
      2: "Cukup",            // Rating 2
      1: "Perlu perbaikan",  // Rating 1
    };
    // Set text ke message sesuai rating
    ratingHelper.textContent = messages[rating] || "";
  }

  // Event listener: change event saat file image dipilih
  imageInput?.addEventListener("change", () => {
    // Jika tidak ada file dipilih
    if (!imageInput.files?.length) {
      // Hide image info element
      imageInfo?.classList.add("hidden");
      // Remove red color class
      imageInfo?.classList.remove("text-red-600");
      // Clear text
      if (imageInfo) imageInfo.textContent = "";
      return;
    }
    // Ambil file pertama dari input
    const file = imageInput.files[0];
    // Jika file size > MAX_IMAGE_SIZE_BYTES (5MB)
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      // Buat warning message dengan formatted file size
      const warning = `Ukuran file maksimal ${MAX_IMAGE_SIZE_LABEL}. File Anda ${formatFileSize(file.size)}.`;
      // Jika imageInfo ada
      if (imageInfo) {
        // Set warning text
        imageInfo.textContent = warning;
        // Show element
        imageInfo.classList.remove("hidden");
        // Add red color
        imageInfo.classList.add("text-red-600");
      }
      // Clear file input
      imageInput.value = "";
      // Hide alerts
      hideAlerts();
      // Show error message
      showError(warning);
      return;
    }
    // Jika file valid
    if (imageInfo) {
      // Set text dengan nama file dan size (dalam KB)
      imageInfo.textContent = `${file.name} (${Math.round(file.size / 1024)} KB)`;
      // Show element
      imageInfo.classList.remove("hidden", "text-red-600");
    }
  });

  // Event listener: submit form testimoni
  form?.addEventListener("submit", async (e) => {
    // Prevent default form submission
    e.preventDefault();
    // Hide alert boxes (success & error)
    hideAlerts();
    // Jika ada submit button
    if (submitButton) {
      // Disable button untuk prevent double-submit
      submitButton.disabled = true;
      // Set aria-busy untuk accessibility
      submitButton.setAttribute("aria-busy", "true");
      // Add visual disabled styles
      submitButton.classList.add("opacity-70", "cursor-not-allowed");
    }

    // Ambil value dari form fields
    // Nama pengirim testimoni
    const name = document.getElementById("testimonial-name")?.value || "";
    // Role/profesi pengirim
    const role = document.getElementById("testimonial-role")?.value || "";
    // Isi pesan testimoni
    const message = document.getElementById("testimonial-message")?.value || "";
    // File image dari input (optional)
    const imageFile = imageInput?.files?.[0];

    try {
      // Validasi: check apakah file size > maximum
      if (imageFile && imageFile.size > MAX_IMAGE_SIZE_BYTES) {
        // Throw error dengan detail ukuran maksimal & actual
        throw new Error(`Ukuran file maksimal ${MAX_IMAGE_SIZE_LABEL}. File Anda ${formatFileSize(imageFile.size)}.`);
      }
      // Submit testimoni ke database (Supabase atau API)
      const saved = await submitTestimonial({ name, role, message, rating, image: imageFile });
      // Normalize data yang disimpan
      const finalTestimonial = normalizeTestimonial({ ...(saved || {}), role: role || saved?.email });
      // Fallback: jika ada error, buat testimonial object dari form data
      const testimonialToStore = finalTestimonial || normalizeTestimonial({ name, role, message, rating, created_at: new Date().toISOString() });
      // Prepend testimoni baru ke array (paling atas)
      testimonials = [testimonialToStore, ...testimonials];
      // Update total count
      testimonialTotal = Math.max(testimonialTotal + 1, testimonials.length);
      // Save ke localStorage
      saveTestimonialsToStorage(testimonials);
      // Re-render UI
      renderTestimonials();
      // Re-render statistik
      renderStats();
      // Reset form
      form.reset();
      // Reset rating ke default 5
      rating = 5;
      // Re-render bintang
      renderStars();
      // Clear image info
      imageInfo?.classList.add("hidden");
      if (imageInfo) imageInfo.textContent = "";
      // Show success message
      showSuccess();
      // Scroll ke testimonial list dengan delay
      setTimeout(() => {
        const listEl = document.getElementById("testimonials-list");
        // Smooth scroll ke list (nearest: scroll hanya jika perlu)
        listEl?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 300);
    } catch (err) {
      // Catch error dari submit atau validation
      // Ambil error message atau fallback
      const messageText = err?.message || "Tidak bisa terhubung ke server. Silakan coba lagi.";
      // Show error message
      showError(messageText);
    } finally {
      // Always re-enable button
      if (submitButton) {
        // Enable button
        submitButton.disabled = false;
        // Remove aria-busy
        submitButton.removeAttribute("aria-busy");
        // Remove disabled styles
        submitButton.classList.remove("opacity-70", "cursor-not-allowed");
      }
    }
  });

  // Fungsi untuk render daftar testimoni di UI
  function renderTestimonials() {
    // Jika element list tidak ditemukan, return
    if (!list) return;
    // Jika array testimonials kosong (belum ada data)
    if (!testimonials.length) {
      // Render empty state message
      list.innerHTML = `
        <!-- Empty state card: tampil saat belum ada testimoni -->
        <div class="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-600 shadow-sm">
          <!-- Empty state message -->
          <p>Belum ada testimoni. Jadilah yang pertama memberikan ulasan!</p>
        </div>
      `;
      // Return early (tidak render testimoni list)
      return;
    }
    // Ambil 5 testimoni terbaru dengan sorting by created_at descending
    const latest = [...testimonials]
      // Spread operator: buat copy array
      .sort((a, b) => (b.created_at || 0) - (a.created_at || 0))
      // Sort descending (terbaru duluan): b.created_at - a.created_at
      .slice(0, 5);
      // Ambil 5 elemen pertama saja
    // Hitung total testimoni dari database atau dari array length
    const total = testimonialTotal || testimonials.length;
    // Generate text untuk tampilan total testimoni
    const totalText = total > 5 
      // Jika total > 5: tampilkan "Menampilkan 5 terbaru dari X"
      ? `Menampilkan 5 terbaru dari ${total} testimoni` 
      // Jika <= 5: tampilkan "X testimoni dari pelanggan yang puas"
      : `${total} testimoni dari pelanggan yang puas`;
    // Render template HTML untuk testimoni list
    list.innerHTML = `
      <!-- Header section dengan judul & keterangan -->
      <div class="text-center mb-10">
        <!-- Judul section -->
        <h3 class="text-gray-900 mb-2">Apa Kata Pelanggan Kami</h3>
        <!-- Text keterangan: total testimoni atau "menampilkan 5 terbaru" -->
        <p class="text-gray-600">${totalText}</p>
      </div>
      <!-- Container untuk list testimoni dengan gap spacing -->
      <div class="space-y-6" id="testimonials-list">
        <!-- Map setiap testimoni menjadi HTML card -->
        ${latest
          .map(
            (testimonial, idx) => `
              <!-- Card wrapper dengan hover effect -->
              <div class="group relative transition-transform duration-300">
                <!-- Blur glow effect di belakang card (hidden by default, show on hover) -->
                <div class="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                <!-- Actual testimoni card dengan shadow dan border -->
                <div class="relative bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
                  <!-- Quote icon di top-right corner (decorative, semi-transparent) -->
                  <div class="absolute top-6 right-6 opacity-10">
                    <!-- Lucide quote icon -->
                    <i data-lucide="quote" class="w-16 h-16 text-purple-600"></i>
                  </div>
                  <!-- Profile section: avatar + name + role + rating -->
                  <div class="flex items-start gap-4 mb-4">
                    <!-- Avatar image atau default icon -->
                    ${
                      // Jika testimonial memiliki image_url
                      testimonial.image_url
                        // Render actual image
                        ? `
                          <!-- Avatar image container dengan rounded corners -->
                          <div class="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white shadow-lg flex-shrink-0 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 bg-gray-100">
                            <!-- Actual image: lazy loading, cover object-fit -->
                            <img src="${testimonial.image_url}" alt="Foto ${testimonial.name || "Pelanggan"}" class="w-full h-full object-cover" loading="lazy" />
                          </div>
                        `
                        // Render default user icon avatar
                        : `
                          <!-- Default avatar: gradient background dengan user icon -->
                          <div class="w-14 h-14 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                            <!-- Lucide user icon (white) -->
                            <i data-lucide="user" class="w-7 h-7 text-white"></i>
                          </div>
                        `
                    }
                    <!-- Profile info: nama + role + rating -->
                    <div class="flex-1">
                      <!-- Nama pengirim testimoni -->
                      <h4 class="text-gray-900 mb-1">${testimonial.name || "Pelanggan"}</h4>
                      <!-- Role/profesi pengirim -->
                      <p class="text-gray-600 mb-2">${testimonial.role || "Pelanggan Soulmate"}</p>
                      <!-- Rating stars + numeric value -->
                      <div class="flex items-center gap-1">
                        <!-- Generate 5 star icons: filled jika <= rating, outline jika > rating -->
                        ${[1, 2, 3, 4, 5]
                          .map(
                            (star) => `
                              <!-- SVG star icon: filled atau outline sesuai rating -->
                              <svg class="w-4 h-4 ${star <= testimonial.rating ? "text-yellow-400" : "text-gray-300"}" viewBox="0 0 24 24" fill="${star <= testimonial.rating ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.2">
                                <!-- SVG path untuk star shape -->
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                              </svg>
                            `
                          )
                          // Join array menjadi string HTML (tanpa separator)
                          .join("")}
                        <!-- Rating text: "X/5" -->
                        <span class="text-gray-500 text-sm ml-2">(${testimonial.rating}/5)</span>
                      </div>
                    </div>
                    <!-- Tanggal testimoni (di top-right) -->
                    <div class="text-gray-400 text-sm">${testimonial.date || ""}</div>
                  </div>
                  <!-- Testimoni message (quoted text) -->
                  <div class="relative">
                    <!-- Isi pesan testimoni dalam format italic quoted -->
                    <p class="text-gray-700 leading-relaxed italic">"${testimonial.message}"</p>
                  </div>
                </div>
              </div>
            `
          )
          // Join array templates menjadi string HTML
          .join("")}
      </div>
    `;
    // Refresh Lucide Icons untuk render [data-lucide] elements
    refreshIcons();
  }

  // Fungsi untuk render statistik testimoni
  function renderStats() {
    // Jika element tidak ditemukan, return
    if (!stats) return;
    // Hitung total testimoni
    const totalCount = testimonialTotal || testimonials.length || 0;
    // Array statistik items
    const statItems = [
      // Stat 1: Rating rata-rata
      { icon: "star", value: "4.9/5.0", label: "Rating Pelanggan", color: "from-blue-500 to-cyan-500" },
      // Stat 2: Total testimoni
      { icon: "message-circle", value: totalCount > 0 ? `${totalCount}+` : "Belum ada data", label: "Testimoni Positif", color: "from-purple-500 to-pink-500" },
      // Stat 3: Tingkat kepuasan
      { icon: "sparkles", value: "98%", label: "Tingkat Kepuasan", color: "from-orange-500 to-red-500" },
    ];
    // Render setiap stat item
    stats.innerHTML = statItems
      .map(
        (stat) => `
          <!-- Stat card dengan gradient background -->
          <div class="group relative">
            <!-- Blur glow effect di belakang card -->
            <div class="absolute inset-0 bg-gradient-to-br ${stat.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity"></div>
            <!-- Actual stat card -->
            <div class="relative text-center bg-white p-6 rounded-2xl border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-300">
              <!-- Icon dengan gradient background -->
              <div class="inline-flex w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl items-center justify-center mx-auto mb-3 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <!-- Lucide icon dari stat.icon -->
                <i data-lucide="${stat.icon}" class="w-7 h-7 text-white"></i>
              </div>
              <!-- Value dengan gradient text -->
              <div class="text-transparent bg-gradient-to-r ${stat.color} bg-clip-text mb-2">
                ${stat.value}
              </div>
              <!-- Label -->
              <div class="text-gray-600">${stat.label}</div>
            </div>
          </div>
        `
      )
      .join("");
  }

  // Fungsi untuk hide alert boxes (success & error)
  function hideAlerts() {
    // Hide success alert
    success?.classList.add("hidden");
    // Hide error alert
    errorBox?.classList.add("hidden");
  }

  // Fungsi untuk show success message
  function showSuccess() {
    // Jika success element ada
    if (success) {
      // Show dengan remove "hidden" class
      success.classList.remove("hidden");
      // Auto-hide setelah 5 detik (5000ms)
      setTimeout(() => success.classList.add("hidden"), 5000);
    }
  }

  // Fungsi untuk show error message
  function showError(message) {
    // Set error message text
    if (errorText) errorText.textContent = message;
    // Jika errorBox ada
    if (errorBox) {
      // Show dengan remove "hidden" class
      errorBox.classList.remove("hidden");
      // Auto-hide setelah 6 detik (6000ms)
      setTimeout(() => errorBox.classList.add("hidden"), 6000);
    }
  }
}

// Fungsi untuk refresh Lucide Icons (render icon HTML ke SVG)
function refreshIcons() {
  // Check apakah library Lucide Icons sudah loaded
  if (window.lucide?.createIcons) {
    // Call Lucide createIcons() untuk render semua [data-lucide] elements
    window.lucide.createIcons();
  }
}
