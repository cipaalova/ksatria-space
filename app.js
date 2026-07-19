/**
 * ksatria.space - JavaScript Logic & Slide Database
 * IMK / HCI Interactive Slide Deck
 */

// Global App State
const state = {
    currentSlide: 1,
    totalSlides: 30,
    isPlaying: false,
    autoplayTimer: null,
    autoplayDuration: 8000 // 8 seconds per slide
};

// Slide Database (30 Slides)
const slidesData = [
    // GROUP A: ONBOARDING & AUTHENTICATION
    {
        id: 1,
        title: "Welcome & Landing Portal",
        category: "Onboarding & Auth",
        mockupType: "desktop",
        description: "Halaman pembuka (Splash Screen) aplikasi ksatria.space yang menampilkan identitas brand, logo, serta slogan kolaboratif.",
        userFlow: "Pengguna mengetik ksatria.space di browser. Halaman ini menyambut pengguna dengan visual dinamis dan mengarahkan mereka untuk masuk ke ekosistem portal.",
        hci: [
            { title: "Aesthetic and Minimalist Design", desc: "Tampilan bersih dengan kombinasi warna kontras premium (Royal Blue dan Cyber Violet) untuk kenyamanan visual." },
            { title: "Recognition rather than Recall", desc: "Logo topi wisuda yang intuitif mewakili pendidikan, memicu asosiasi langsung tentang fungsi aplikasi akademis." }
        ],
        mockupHtml: `
            <div class="mock-splash">
                <div class="mock-splash-logo"><i class="fa-solid fa-graduation-cap"></i></div>
                <h1>ksatria<span>.space</span></h1>
                <p>Platform Integrasi LMS Edlink & Kolaborasi Teams Kampus Masa Kini.</p>
                <button class="mock-splash-btn" onclick="nextSlide()">Mulai Jelajah <i class="fa-solid fa-arrow-right"></i></button>
            </div>
        `
    },
    {
        id: 2,
        title: "Single Sign-On (SSO) Campus Login",
        category: "Onboarding & Auth",
        mockupType: "desktop",
        description: "Formulir masuk terpadu menggunakan akun Single Sign-On (SSO) resmi Institut Teknologi PLN yang dilengkapi dengan pemilihan dinamis jenjang dan program studi.",
        userFlow: "Pengguna memilih Jenjang Studi, lalu memilih Jurusan yang disaring secara dinamis, memasukkan NIM/NIDN, dan kata sandi.",
        hci: [
            { title: "Flexibility and Efficiency of Use", desc: "Dropdown jurusan beradaptasi otomatis dengan jenjang studi pilihan pengguna untuk efisiensi input." },
            { title: "Match between System and Real World", desc: "Pengelompokan jenjang (S1, D3, S2) dan daftar jurusan mengikuti struktur administrasi akademik riil IT PLN." }
        ],
        mockupHtml: `
            <div class="mock-form-layout">
                <div class="mock-form-card" style="padding: 16px; max-width: 380px;">
                    <div class="mock-form-logo" style="margin-bottom: 12px;">
                        <i class="fa-solid fa-graduation-cap"></i>
                        <span>ksatria.space</span>
                    </div>
                    <h2 style="font-size: 1rem; margin-bottom: 2px;">Masuk Kampus</h2>
                    <p style="font-size: 0.7rem; margin-bottom: 10px;">Silakan gunakan akun SSO resmi Institut Teknologi PLN Anda.</p>
                    <div class="mock-form-group" style="background-color: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.2); padding: 6px; border-radius: 6px; display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
                        <div style="width: 24px; height: 24px; background-color: #f59e0b; color: #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem;"><i class="fa-solid fa-bolt"></i></div>
                        <div style="text-align: left;">
                            <div style="font-size: 0.7rem; font-weight: 700; color: var(--text-color);">Institut Teknologi PLN</div>
                        </div>
                    </div>
                    <div class="mock-form-group" style="margin-bottom: 8px;">
                        <label style="margin-bottom: 3px;">Pilih Jenjang Studi</label>
                        <select class="mock-input" id="login-jenjang" style="padding-left: 10px; height: 32px;" onchange="updateJurusanOptions()">
                            <option value="s1">Program S1</option>
                            <option value="d3">Program D3</option>
                            <option value="s2">Program S2 (Pascasarjana)</option>
                        </select>
                    </div>
                    <div class="mock-form-group" style="margin-bottom: 8px;">
                        <label style="margin-bottom: 3px;">Pilih Jurusan / Program Studi</label>
                        <select class="mock-input" id="login-jurusan" style="padding-left: 10px; height: 32px;">
                            <!-- Populated dynamically -->
                        </select>
                    </div>
                    <div class="mock-form-group" style="margin-bottom: 8px;">
                        <label style="margin-bottom: 3px;">NIM / NIDN</label>
                        <div class="mock-input-wrapper">
                            <i class="fa-solid fa-user" style="font-size: 0.7rem;"></i>
                            <input type="text" class="mock-input" id="login-nim" style="height: 32px;" placeholder="Masukkan NIM/NIP..." value="092111833001">
                        </div>
                    </div>
                    <div class="mock-form-group" style="margin-bottom: 12px;">
                        <label style="margin-bottom: 3px;">Kata Sandi SSO</label>
                        <div class="mock-input-wrapper">
                            <i class="fa-solid fa-lock" style="font-size: 0.7rem;"></i>
                            <input type="password" class="mock-input" style="height: 32px;" placeholder="**********" value="ksatriaspace123">
                        </div>
                    </div>
                    <button class="mock-btn-primary" style="margin-top: 0; height: 34px;" onclick="simulateLogin()">Masuk Akun</button>
                    <div class="mock-form-footer" style="margin-top: 10px;">
                        <a href="#">Lupa Sandi?</a>
                        <span style="color: var(--text-muted)">Butuh Bantuan?</span>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 3,
        title: "Student Data Verification",
        category: "Onboarding & Auth",
        mockupType: "desktop",
        description: "Halaman konfirmasi dan validasi data akademis mahasiswa yang ditarik langsung dari database PDDikti setelah login pertama.",
        userFlow: "Sistem mencocokkan kredensial login dan meminta mahasiswa mengonfirmasi kebenaran data pribadi sebelum masuk ke dashboard.",
        hci: [
            { title: "Visibility of System Status", desc: "Menunjukkan data terverifikasi dengan tanda centang hijau yang menandakan sistem bekerja secara valid." },
            { title: "User Control and Freedom", desc: "Terdapat tombol 'Laporkan Ketidaksesuaian' jika data PDDikti tidak cocok dengan data asli." }
        ],
        mockupHtml: `
            <div class="mock-form-layout">
                <div class="mock-form-card" style="max-width: 400px;">
                    <h2>Verifikasi Data Mahasiswa</h2>
                    <p>Pastikan data akademis Anda di bawah ini sudah sesuai.</p>
                    
                    <div class="mock-verify-item">
                        <div class="mock-verify-icon"><i class="fa-solid fa-check"></i></div>
                        <div class="mock-verify-details">
                            <h4>Nayla Farah Syifa</h4>
                            <p>Nama Lengkap (Sesuai KTP/PDDikti)</p>
                        </div>
                    </div>
                    
                    <div class="mock-verify-item">
                        <div class="mock-verify-icon"><i class="fa-solid fa-id-card"></i></div>
                        <div class="mock-verify-details">
                            <h4 id="verify-nim">092111833001</h4>
                            <p>Nomor Induk Mahasiswa (NIM)</p>
                        </div>
                    </div>

                    <div class="mock-verify-item">
                        <div class="mock-verify-icon"><i class="fa-solid fa-school"></i></div>
                        <div class="mock-verify-details">
                            <h4 id="verify-jurusan">S1 Sistem Informasi</h4>
                            <p>Program Studi & Fakultas Akademik</p>
                        </div>
                    </div>

                    <div class="mock-verify-item">
                        <div class="mock-verify-icon"><i class="fa-solid fa-circle-check"></i></div>
                        <div class="mock-verify-details">
                            <h4>Institut Teknologi PLN</h4>
                            <p>Instansi Perguruan Tinggi</p>
                        </div>
                    </div>

                    <div style="display: flex; gap: 8px; margin-top: 15px;">
                        <button class="mock-btn-primary" style="margin-top: 0; background-color: var(--success);" onclick="nextSlide()">Data Sesuai</button>
                        <button class="mock-btn-primary" style="margin-top: 0; background-color: transparent; border: 1px solid var(--danger); color: var(--danger);" onclick="alert('Laporan dikirim ke helpdesk kampus')">Laporkan Salah</button>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 4,
        title: "Multi-Factor Authentication (MFA)",
        category: "Onboarding & Auth",
        mockupType: "desktop",
        description: "Langkah verifikasi keamanan tambahan dengan mengirimkan kode OTP ke WhatsApp atau email aktif mahasiswa.",
        userFlow: "Setelah data diverifikasi, pengguna diminta memasukkan 6 digit kode keamanan yang dikirimkan secara otomatis ke perangkat mereka.",
        hci: [
            { title: "Help Users Recognize, Diagnose, and Recover from Errors", desc: "Jika digit salah dimasukkan, field akan langsung berwarna merah dan memberikan pesan kesalahan yang informatif." },
            { title: "User Guidance / Feedbacks", desc: "Indikator hitung mundur (countdown) memberikan kejelasan kapan pengguna bisa meminta kode ulang." }
        ],
        mockupHtml: `
            <div class="mock-form-layout">
                <div class="mock-form-card">
                    <div style="text-align: center; margin-bottom: 15px;">
                        <i class="fa-solid fa-shield-halved" style="font-size: 2.5rem; color: var(--primary);"></i>
                    </div>
                    <h2 style="text-align: center;">Keamanan Akun (MFA)</h2>
                    <p style="text-align: center;">Masukkan 6 digit kode verifikasi OTP yang dikirimkan ke nomor WhatsApp <b>+62 812 **** 5678</b></p>
                    
                    <div class="mock-otp-container">
                        <input type="text" class="mock-otp-input" value="4" maxlength="1">
                        <input type="text" class="mock-otp-input" value="8" maxlength="1">
                        <input type="text" class="mock-otp-input" value="9" maxlength="1">
                        <input type="text" class="mock-otp-input" value="3" maxlength="1">
                        <input type="text" class="mock-otp-input" placeholder="-" maxlength="1" id="otp-5">
                        <input type="text" class="mock-otp-input" placeholder="-" maxlength="1" id="otp-6">
                    </div>
                    
                    <button class="mock-btn-primary" onclick="simulateMFA()">Verifikasi OTP</button>
                    
                    <div style="text-align: center; margin-top: 15px; font-size: 0.7rem; color: var(--text-muted);">
                        Tidak menerima kode? <span style="color: var(--primary); cursor: pointer;" onclick="alert('OTP dikirim ulang!')">Kirim Ulang (59s)</span>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 5,
        title: "Welcome Onboarding Guide",
        category: "Onboarding & Auth",
        mockupType: "desktop",
        description: "Panduan interaktif (walkthrough) perkenalan fitur utama aplikasi ksatria.space kepada pengguna baru.",
        userFlow: "Pengguna menggeser kartu informasi untuk membaca sekilas tentang penggabungan portal Edlink (LMS) dan Teams (Collaboration).",
        hci: [
            { title: "Help and Documentation", desc: "Dokumentasi onboarding yang singkat membantu meminimalkan beban kognitif pengguna saat pertama kali menggunakan aplikasi hybrid." },
            { title: "Consistency and Standards", desc: "Indikator titik (bullets) di bawah kartu adalah standar industri yang melambangkan status pergeseran slide." }
        ],
        mockupHtml: `
            <div class="mock-form-layout">
                <div class="mock-form-card" style="text-align: center;">
                    <div class="mock-onboard-card">
                        <div class="mock-onboard-art"><i class="fa-solid fa-network-wired"></i></div>
                        <h2>Platform Kuliah Hybrid</h2>
                        <p>Kini Edlink dan Microsoft Teams menyatu! Akses kelas perkuliahan, tugas akademik, diskusi grup, dan tatap muka video di satu ruang kerja.</p>
                        
                        <div class="mock-onboard-bullets">
                            <span class="mock-bullet active"></span>
                            <span class="mock-bullet"></span>
                            <span class="mock-bullet"></span>
                        </div>
                    </div>
                    <button class="mock-btn-primary" onclick="nextSlide()">Masuk ke Dashboard</button>
                </div>
            </div>
        `
    },

    // GROUP B: CORE DASHBOARD & WORKSPACE
    {
        id: 6,
        title: "Student Dashboard Overview",
        category: "Core Dashboard",
        mockupType: "desktop",
        description: "Tampilan beranda mahasiswa yang merangkum kelas aktif, jadwal perkuliahan hari ini, tugas yang mendekati tenggat waktu, dan chat grup.",
        userFlow: "Mahasiswa masuk dan langsung melihat jadwal terdekat mereka untuk hari ini serta pengumuman penting dosen.",
        hci: [
            { title: "Aesthetic and Minimalist Design", desc: "Penyusunan informasi dalam bentuk widget terpisah memudahkan mata melakukan pemindaian (scanning) informasi." },
            { title: "Flexibility and Efficiency of Use", desc: "Tautan langsung menuju kelas aktif dan tombol submit tugas dari halaman utama memangkas waktu navigasi mahasiswa." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <!-- Sidebar Mini -->
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon active"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon" onclick="goToSlide(10)"><i class="fa-solid fa-book-open"></i></div>
                    <div class="mock-nav-icon" onclick="goToSlide(17)"><i class="fa-solid fa-comments"></i><span class="badge">3</span></div>
                    <div class="mock-nav-icon" onclick="goToSlide(20)"><i class="fa-solid fa-video"></i></div>
                    <div class="mock-nav-icon" onclick="goToSlide(9)"><i class="fa-solid fa-calendar-days"></i></div>
                    <div class="mock-nav-icon" style="margin-top:auto;" onclick="goToSlide(29)"><i class="fa-solid fa-gear"></i></div>
                </div>
                <!-- Main Workspace -->
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Dashboard Mahasiswa &bull; ksatria.space</h3>
                        <div style="font-size: 0.75rem; color: var(--text-muted);"><i class="fa-solid fa-circle text-success" style="font-size: 0.5rem; color: var(--success);"></i> Nayla Farah Syifa (S1 SI)</div>
                    </div>
                    <div class="mock-app-main-body">
                        <!-- Welcome Banner -->
                        <div class="mock-welcome-banner">
                            <h2>Selamat Datang Kembali, Nayla!</h2>
                            <p>Anda memiliki 2 kelas aktif hari ini dan 1 tugas IMK yang akan berakhir besok malam.</p>
                        </div>
                        
                        <div class="mock-dashboard-grid" style="margin-top: 12px;">
                            <div class="mock-dashboard-left">
                                <!-- Widget 1: Today Classes -->
                                <div class="mock-widget">
                                    <div class="mock-widget-header">
                                        <span><i class="fa-solid fa-clock"></i> Kelas Hari Ini (Senin)</span>
                                        <a href="#" onclick="goToSlide(10)">Lihat Semua</a>
                                    </div>
                                    <div style="display: flex; flex-direction: column; gap: 8px;">
                                        <div class="mock-verify-item" style="margin-bottom: 0; background-color: var(--bg-card); cursor: pointer;" onclick="goToSlide(11)">
                                            <div class="mock-verify-icon" style="background-color: rgba(59, 130, 246, 0.1); color: var(--primary);"><i class="fa-solid fa-computer"></i></div>
                                            <div class="mock-verify-details" style="flex:1;">
                                                <h4>Interaksi Manusia & Komputer (08:00 - 10:30)</h4>
                                                <p>Dosen: Max Teja Ajie Cipta Widiyanto, S.Kom., M.Kom | Ruang: R.302 & Online</p>
                                            </div>
                                            <button class="mock-splash-btn" style="padding: 4px 10px; font-size: 0.65rem; border-radius: 4px;" onclick="goToSlide(20); event.stopPropagation();">Masuk Kelas</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="mock-dashboard-right">
                                <!-- Widget 2: Pending Tasks -->
                                <div class="mock-widget">
                                    <div class="mock-widget-header">
                                        <span><i class="fa-solid fa-triangle-exclamation"></i> Tugas Penting</span>
                                    </div>
                                    <div class="mock-verify-item" style="margin-bottom: 0; background-color: var(--bg-card); padding: 8px;" onclick="goToSlide(13)">
                                        <div class="mock-verify-details">
                                            <span class="mock-task-tag">Tenggat Besok</span>
                                            <h4 style="margin-top: 4px; font-size: 0.7rem;">Merancang Mock-up IMK</h4>
                                            <p>Mata Kuliah: IMK</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 7,
        title: "Lecturer Dashboard Overview",
        category: "Core Dashboard",
        mockupType: "desktop",
        description: "Tampilan beranda khusus dosen yang berfokus pada manajemen perkuliahan, penayangan jadwal mengajar, dan status penilaian tugas mahasiswa.",
        userFlow: "Dosen login ke ksatria.space untuk melihat tugas mahasiswa yang masuk, memulai kelas video meeting, atau memposting pengumuman baru.",
        hci: [
            { title: "Flexibility and Efficiency of Use (Role-based personalization)", desc: "Sistem memberikan antarmuka berbeda yang disesuaikan dengan kebutuhan dosen (fokus pada manajemen kelas dan grading)." },
            { title: "Visibility of System Status", desc: "Angka '12 Tugas Perlu Dinilai' memberikan feedback visual langsung mengenai pekerjaan rumah yang menumpuk." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon active"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon"><i class="fa-solid fa-chalkboard-user"></i></div>
                    <div class="mock-nav-icon"><i class="fa-solid fa-envelope"></i><span class="badge">12</span></div>
                    <div class="mock-nav-icon"><i class="fa-solid fa-chart-line"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Portal Dosen &bull; ksatria.space</h3>
                        <div style="font-size: 0.75rem; color: var(--text-muted);"><i class="fa-solid fa-circle text-success" style="color: var(--success); font-size: 0.5rem;"></i> Max Teja Ajie Cipta Widiyanto, S.Kom., M.Kom</div>
                    </div>
                    <div class="mock-app-main-body">
                        <div class="mock-welcome-banner" style="background: linear-gradient(135deg, var(--secondary), var(--primary));">
                            <h2>Selamat Pagi, Max Teja!</h2>
                            <p>Hari ini Anda memiliki kelas <b>IMK (Sistem Informasi)</b> jam 08:00 dan ada <b>12 lembar tugas mahasiswa</b> yang perlu dinilai.</p>
                        </div>
                        <div class="mock-dashboard-grid" style="margin-top: 12px; grid-template-columns: 1fr 1fr;">
                            <div class="mock-widget">
                                <div class="mock-widget-header"><span><i class="fa-solid fa-chalkboard"></i> Kelas yang Diampu Hari Ini</span></div>
                                <div class="mock-verify-item" style="background-color: var(--bg-card);">
                                    <div class="mock-verify-details" style="flex:1;">
                                        <h4>Interaksi Manusia Komputer (A)</h4>
                                        <p>Jam: 08:00 - 10:30 &bull; Mahasiswa: 42 Orang</p>
                                    </div>
                                    <button class="mock-splash-btn" style="padding: 6px 12px; font-size: 0.7rem; background-color: var(--secondary);" onclick="goToSlide(20)">Mulai Pertemuan</button>
                                </div>
                            </div>
                            <div class="mock-widget">
                                <div class="mock-widget-header"><span><i class="fa-solid fa-file-signature"></i> Pekerjaan Perlu Dinilai</span></div>
                                <div style="display: flex; flex-direction: column; gap: 8px;">
                                    <div style="display: flex; justify-content: space-between; font-size: 0.75rem; border-bottom: 1px solid var(--border-color); padding-bottom: 6px;">
                                        <span>Tugas 2: User Persona (IMK)</span>
                                        <span style="color: var(--danger); font-weight: 700;">12 Pengumpulan Baru</span>
                                    </div>
                                    <button class="mock-btn-primary" style="margin-top: 5px; height: 28px; font-size: 0.7rem;" onclick="alert('Membuka panel grading')">Buka Lembar Penilaian</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 8,
        title: "Unified Notification Center",
        category: "Core Dashboard",
        mockupType: "desktop",
        description: "Pusat pemberitahuan terintegrasi yang menyatukan log notifikasi aktivitas akademik Edlink dan aktivitas kolaborasi Teams.",
        userFlow: "Pengguna mengeklik ikon lonceng di header lalu popover notifikasi muncul memuat notifikasi chat masuk dan tugas baru.",
        hci: [
            { title: "User Control and Freedom", desc: "Tersedia tombol 'Tandai Semua Dibaca' dan setelan notifikasi untuk menyaring pemberitahuan mengganggu." },
            { title: "Aesthetic and Minimalist Design", desc: "Notifikasi dibedakan secara visual berdasarkan kategori ikon (Tugas = Buku, Chat = Pesan, Kelas = Video)." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon"><i class="fa-solid fa-book-open"></i></div>
                    <div class="mock-nav-icon"><i class="fa-solid fa-comments"></i></div>
                    <div class="mock-nav-icon"><i class="fa-solid fa-video"></i></div>
                    <div class="mock-nav-icon active"><i class="fa-solid fa-bell"></i><span class="badge">3</span></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Pusat Pemberitahuan</h3>
                        <span style="font-size:0.7rem; color: var(--primary); cursor: pointer;" onclick="alert('Semua notifikasi dibaca')">Tandai semua dibaca</span>
                    </div>
                    <div class="mock-app-main-body" style="padding: 10px;">
                        <div class="mock-verify-item" style="background-color: var(--bg-card); border-left: 4px solid var(--danger);">
                            <div class="mock-verify-icon" style="background-color: rgba(239, 68, 68, 0.1); color: var(--danger);"><i class="fa-solid fa-file-circle-exclamation"></i></div>
                            <div class="mock-verify-details" style="flex:1;">
                                <h4 style="font-size:0.75rem;">Tenggat Waktu Tugas Mendekat!</h4>
                                <p>Tugas 'Merancang Mock-up IMK' akan berakhir dalam 24 jam. Segera kumpulkan berkas Anda.</p>
                                <span style="font-size:0.6rem; color: var(--text-muted)">1 jam yang lalu &bull; Edlink LMS</span>
                            </div>
                        </div>
                        <div class="mock-verify-item" style="background-color: var(--bg-card); border-left: 4px solid var(--primary); margin-top: 8px;">
                            <div class="mock-verify-icon" style="background-color: rgba(59, 130, 246, 0.1); color: var(--primary);"><i class="fa-solid fa-comment-dots"></i></div>
                            <div class="mock-verify-details" style="flex:1;">
                                <h4 style="font-size:0.75rem;">Pesan Baru dari Tim Project IMK</h4>
                                <p>Rian: "Nayla, bagian halaman Login mockupnya sudah selesai kamu desain?"</p>
                                <span style="font-size:0.6rem; color: var(--text-muted)">3 jam yang lalu &bull; Teams Chat</span>
                            </div>
                        </div>
                        <div class="mock-verify-item" style="background-color: var(--bg-card); border-left: 4px solid var(--success); margin-top: 8px;">
                            <div class="mock-verify-icon" style="background-color: rgba(16, 185, 129, 0.1); color: var(--success);"><i class="fa-solid fa-graduation-cap"></i></div>
                            <div class="mock-verify-details" style="flex:1;">
                                <h4 style="font-size:0.75rem;">Nilai Baru Dipublikasikan</h4>
                                <p>Dosen Max Teja Ajie Cipta Widiyanto, S.Kom., M.Kom mempublikasikan nilai UTS IMK. Anda mendapatkan nilai: <b>A (92)</b>.</p>
                                <span style="font-size:0.6rem; color: var(--text-muted)">Kemarin &bull; Edlink LMS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 9,
        title: "Integrated Academic Calendar",
        category: "Core Dashboard",
        mockupType: "desktop",
        description: "Kalender terintegrasi yang menyajikan jadwal perkuliahan, batas akhir pengumpulan tugas, dan agenda pertemuan kelompok.",
        userFlow: "Pengguna melihat kalender bulanan, membedakan jadwal tatap muka/tugas melalui filter warna khusus.",
        hci: [
            { title: "Match between System and the Real World", desc: "Format grid kalender 7 kolom mewakili penanggalan standar kehidupan nyata (Minggu-Sabtu) yang sudah sangat dipahami pengguna." },
            { title: "Visual Hierarchy & Coding", desc: "Penggunaan kode warna hijau (LMS/Tugas) dan biru (Teams/Meetings) memudahkan kategorisasi mental pengguna tanpa perlu membaca detail teks." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon"><i class="fa-solid fa-book-open"></i></div>
                    <div class="mock-nav-icon"><i class="fa-solid fa-comments"></i></div>
                    <div class="mock-nav-icon"><i class="fa-solid fa-video"></i></div>
                    <div class="mock-nav-icon active"><i class="fa-solid fa-calendar-days"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Kalender Akademik &bull; Juli 2026</h3>
                        <div style="display:flex; gap: 8px; font-size:0.65rem;">
                            <span style="color:var(--success);"><i class="fa-solid fa-square"></i> Akademik (Edlink)</span>
                            <span style="color:var(--primary);"><i class="fa-solid fa-square"></i> Rapat (Teams)</span>
                        </div>
                    </div>
                    <div class="mock-app-main-body" style="padding: 10px;">
                        <div class="mock-cal-grid">
                            <span class="mock-cal-day-header">Sn</span>
                            <span class="mock-cal-day-header">Sl</span>
                            <span class="mock-cal-day-header">Rb</span>
                            <span class="mock-cal-day-header">Km</span>
                            <span class="mock-cal-day-header">Jm</span>
                            <span class="mock-cal-day-header">Sb</span>
                            <span class="mock-cal-day-header">Mg</span>

                            <!-- Row 1 -->
                            <div class="mock-cal-cell"><span class="num">17</span></div>
                            <div class="mock-cal-cell"><span class="num">18</span></div>
                            <div class="mock-cal-cell"><span class="num">19</span><span class="mock-cal-event lms" onclick="goToSlide(11)">Kelas IMK</span></div>
                            <div class="mock-cal-cell"><span class="num">20</span><span class="mock-cal-event teams" onclick="goToSlide(21)">Meet Kelompok</span></div>
                            <div class="mock-cal-cell"><span class="num">21</span></div>
                            <div class="mock-cal-cell"><span class="num">22</span></div>
                            <div class="mock-cal-cell"><span class="num">23</span></div>

                            <!-- Row 2 -->
                            <div class="mock-cal-cell active" style="border-color: var(--primary);"><span class="num" style="color:var(--primary);">24</span><span class="mock-cal-event lms" onclick="goToSlide(13)" style="background-color:rgba(239, 68, 68, 0.15); color:var(--danger); border-left-color:var(--danger);">DL: Mockup IMK</span></div>
                            <div class="mock-cal-cell"><span class="num">25</span></div>
                            <div class="mock-cal-cell"><span class="num">26</span></div>
                            <div class="mock-cal-cell"><span class="num">27</span></div>
                            <div class="mock-cal-cell"><span class="num">28</span></div>
                            <div class="mock-cal-cell"><span class="num">29</span></div>
                            <div class="mock-cal-cell"><span class="num">30</span></div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // GROUP C: LMS (EDLINK MODULES)
    {
        id: 10,
        title: "Course Directory Portal",
        category: "LMS - Edlink",
        mockupType: "desktop",
        description: "Direktori mata kuliah aktif mahasiswa yang menampilkan status progres kelulusan materi dan detail dosen pengampu.",
        userFlow: "Mahasiswa mengeklik menu Mata Kuliah di sidebar, lalu diarahkan ke daftar kartu kuliah aktif semester ini.",
        hci: [
            { title: "Consistency and Standards", desc: "Desain kartu menggunakan pola berulang (Gelar matkul, Dosen, Progress bar) mempermudah pembelajaran pola antarmuka bagi pengguna." },
            { title: "Visibility of System Status", desc: "Bilah progres (progress bar) menunjukkan sejauh mana mahasiswa telah melengkapi materi perkuliahan." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon active"><i class="fa-solid fa-book-open"></i></div>
                    <div class="mock-nav-icon" onclick="goToSlide(17)"><i class="fa-solid fa-comments"></i></div>
                    <div class="mock-nav-icon" onclick="goToSlide(20)"><i class="fa-solid fa-video"></i></div>
                    <div class="mock-nav-icon" onclick="goToSlide(9)"><i class="fa-solid fa-calendar-days"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Daftar Mata Kuliah &bull; Semester Ganjil</h3>
                    </div>
                    <div class="mock-app-main-body">
                        <div class="mock-course-grid">
                            <div class="mock-course-card" onclick="goToSlide(11)">
                                <div class="mock-course-header">
                                    <span class="mock-course-badge">Wajib</span>
                                    <span style="font-size:0.65rem; color:var(--text-muted)">3 SKS</span>
                                </div>
                                <h4 class="mock-course-title">Interaksi Manusia & Komputer</h4>
                                <p class="mock-course-lecturer">Max Teja Ajie Cipta Widiyanto, S.Kom., M.Kom</p>
                                <div class="mock-progress-container">
                                    <div class="mock-progress-info"><span>Progress Belajar</span><span>72%</span></div>
                                    <div class="mock-progress-bar-bg"><div class="mock-progress-bar-fill" style="width: 72%;"></div></div>
                                </div>
                            </div>
                            <div class="mock-course-card" onclick="alert('Membuka matkul Rekayasa Perangkat Lunak')">
                                <div class="mock-course-header">
                                    <span class="mock-course-badge" style="background-color:rgba(16, 185, 129, 0.15); color:var(--success);">Teori</span>
                                    <span style="font-size:0.65rem; color:var(--text-muted)">4 SKS</span>
                                </div>
                                <h4 class="mock-course-title">Rekayasa Perangkat Lunak</h4>
                                <p class="mock-course-lecturer">Nindya Kartika, S.Kom., M.T.</p>
                                <div class="mock-progress-container">
                                    <div class="mock-progress-info"><span>Progress Belajar</span><span>48%</span></div>
                                    <div class="mock-progress-bar-bg"><div class="mock-progress-bar-fill" style="width: 48%;"></div></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 11,
        title: "Class Feed & Timeline Stream",
        category: "LMS - Edlink",
        mockupType: "desktop",
        description: "Aliran informasi linier di dalam ruang kelas tempat dosen membagikan pengumuman, materi baru, dan memicu diskusi forum (mirip feed Edlink).",
        userFlow: "Mahasiswa masuk ke ruang kelas IMK lalu dapat memposting pertanyaan umum atau membaca postingan materi dari dosen.",
        hci: [
            { title: "Flexibility and Efficiency of Use", desc: "Tombol 'Sukai' dan kolom 'Komentar' yang langsung tersemat di bawah postingan memungkinkan interaksi cepat tanpa berpindah halaman." },
            { title: "Recognition rather than Recall", desc: "Pola linier feed menyerupai media sosial populer (Facebook/LinkedIn) sehingga pengguna langsung paham cara mengoperasikannya." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon active"><i class="fa-solid fa-book-open"></i></div>
                    <div class="mock-nav-icon" onclick="goToSlide(17)"><i class="fa-solid fa-comments"></i></div>
                    <div class="mock-nav-icon" onclick="goToSlide(20)"><i class="fa-solid fa-video"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <!-- Sub Sidebar Kelas -->
                <div class="mock-app-sub-sidebar">
                    <span class="mock-sub-title">IMK - KELAS A</span>
                    <div class="mock-sub-item active" onclick="goToSlide(11)">Aliran Aktivitas</div>
                    <div class="mock-sub-item" onclick="goToSlide(12)">Materi Kuliah</div>
                    <div class="mock-sub-item" onclick="goToSlide(13)">Tugas Kelas</div>
                    <div class="mock-sub-item" onclick="goToSlide(14)">Kuis & Ujian</div>
                    <div class="mock-sub-item" onclick="goToSlide(15)">Daftar Nilai</div>
                    <div class="mock-sub-item" onclick="goToSlide(16)">Presensi QR</div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Aliran Informasi &bull; Kelas IMK</h3>
                    </div>
                    <div class="mock-app-main-body" style="padding: 10px;">
                        <!-- Post Editor Box -->
                        <div class="mock-widget" style="padding: 10px; margin-bottom: 10px;">
                            <input type="text" class="mock-input" style="padding-left:12px; border-radius: 20px;" placeholder="Tulis sesuatu ke kelas Anda...">
                        </div>
                        
                        <!-- Feed Post 1 -->
                        <div class="mock-widget" style="padding:12px;">
                            <div class="mock-feed-item">
                                <div class="mock-feed-avatar">BS</div>
                                <div class="mock-feed-details">
                                    <div class="mock-feed-user">Max Teja Ajie Cipta Widiyanto, S.Kom., M.Kom <span style="background-color:var(--primary-glow); color:var(--primary); padding:1px 4px; border-radius:3px;">DOSEN</span></div>
                                    <div class="mock-feed-text">Selamat pagi rekan-rekan mahasiswa. Slide materi Pertemuan 7 mengenai 'Jakob Nielsen's Heuristics' sudah saya unggah di tab Materi. Silakan dipelajari untuk persiapan kuis besok pagi.</div>
                                    <div style="margin-top: 10px; font-size: 0.65rem; display:flex; gap: 12px; color:var(--text-muted);">
                                        <span style="cursor:pointer;" onclick="alert('Disukai')"><i class="fa-regular fa-thumbs-up"></i> 8 Menyukai</span>
                                        <span style="cursor:pointer;" onclick="goToSlide(12)"><i class="fa-regular fa-comments"></i> 3 Komentar</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 12,
        title: "Learning Modules & Material Repository",
        category: "LMS - Edlink",
        mockupType: "desktop",
        description: "Folder repositori materi kuliah digital terstruktur yang berisi slide PDF, video rekaman kuliah, dan link referensi eksternal.",
        userFlow: "Mahasiswa mengeklik sub-menu Materi Kuliah, lalu memilih modul pertemuan yang ingin diunduh atau dipelajari secara mandiri.",
        hci: [
            { title: "Consistency and Standards", desc: "Ikon folder berwarna kuning dan ikon PDF merah mengikuti representasi file manager standar industri (Windows Explorer / Finder)." },
            { title: "Visibility of System Status", desc: "Ikon status unduh (awan dengan tanda panah ke bawah) menunjukkan kesiapan file untuk dibaca offline." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon active"><i class="fa-solid fa-book-open"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <div class="mock-app-sub-sidebar">
                    <span class="mock-sub-title">IMK - KELAS A</span>
                    <div class="mock-sub-item" onclick="goToSlide(11)">Aliran Aktivitas</div>
                    <div class="mock-sub-item active" onclick="goToSlide(12)">Materi Kuliah</div>
                    <div class="mock-sub-item" onclick="goToSlide(13)">Tugas Kelas</div>
                    <div class="mock-sub-item" onclick="goToSlide(14)">Kuis & Ujian</div>
                    <div class="mock-sub-item" onclick="goToSlide(15)">Daftar Nilai</div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Materi & Modul Pembelajaran</h3>
                    </div>
                    <div class="mock-app-main-body" style="padding: 10px;">
                        <div class="mock-verify-item" style="background-color: var(--bg-card); cursor:pointer;" onclick="alert('Membuka folder Pertemuan 6')">
                            <i class="fa-solid fa-folder-open" style="font-size: 1.5rem; color: #f59e0b;"></i>
                            <div class="mock-verify-details" style="flex:1;">
                                <h4>Modul 6: Nielsen Heuristics (Dasar-Dasar Evaluasi Heuristik)</h4>
                                <p>Dibuat: 12 Juli 2026 &bull; Berisi 3 File</p>
                            </div>
                        </div>
                        <div class="mock-verify-item" style="background-color: var(--bg-card); margin-top:8px; cursor:pointer;" onclick="alert('Mengunduh Slide_Pertemuan6.pdf')">
                            <i class="fa-solid fa-file-pdf" style="font-size: 1.5rem; color: #ef4444;"></i>
                            <div class="mock-verify-details" style="flex:1;">
                                <h4>Slide_Pertemuan6_EvaluasiHeuristik.pdf</h4>
                                <p>File PDF &bull; Ukuran: 4.8 MB</p>
                            </div>
                            <i class="fa-solid fa-cloud-arrow-down" style="color:var(--primary); font-size:1.2rem;"></i>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 13,
        title: "Assignment Submission Portal",
        category: "LMS - Edlink",
        mockupType: "desktop",
        description: "Portal pengumpulan tugas mahasiswa yang dilengkapi indikator sisa waktu pengumpulan serta zona drop-box file.",
        userFlow: "Mahasiswa membaca instruksi tugas dosen, lalu menyeret file PDF tugas mockup mereka ke area pengunggahan dan mengeklik tombol Kirim.",
        hci: [
            { title: "Visibility of System Status", desc: "Label status 'Belum Mengumpulkan' berwarna merah kontras berganti menjadi 'Sudah Dikumpulkan' warna hijau setelah upload sukses." },
            { title: "Flexibility and Efficiency of Use", desc: "Adanya drop-zone bergaris putus-putus memungkinkan pengunggahan seret-dan-lepas (drag-and-drop) yang sangat efisien." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon active"><i class="fa-solid fa-book-open"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <div class="mock-app-sub-sidebar">
                    <span class="mock-sub-title">IMK - KELAS A</span>
                    <div class="mock-sub-item" onclick="goToSlide(11)">Aliran Aktivitas</div>
                    <div class="mock-sub-item" onclick="goToSlide(12)">Materi Kuliah</div>
                    <div class="mock-sub-item active" onclick="goToSlide(13)">Tugas Kelas</div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Detail Tugas: Merancang Mock-up IMK</h3>
                        <span class="mock-task-tag" id="task-status-badge">Belum Mengumpulkan</span>
                    </div>
                    <div class="mock-app-main-body" style="padding: 12px; gap: 8px;">
                        <div class="mock-widget">
                            <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-muted);">
                                <span>Batas Pengumpulan: Besok Jam 23:59 WIB</span>
                                <span>Nilai Maksimum: 100 Poin</span>
                            </div>
                            <p style="margin-top:8px; font-size:0.75rem; line-height:1.5;">Rancanglah mockup antarmuka aplikasi interaktif 30 slide gabungan Edlink dan Teams. Kumpulkan dalam bentuk file PDF/Link Prototipe.</p>
                        </div>
                        
                        <!-- Drag & Drop Area -->
                        <div id="drop-zone" style="border: 2px dashed var(--border-color); border-radius: var(--border-radius-md); padding: 25px; text-align:center; cursor:pointer;" onclick="simulateFileUpload()">
                            <i class="fa-solid fa-cloud-arrow-up" style="font-size: 2rem; color:var(--primary); margin-bottom: 10px;"></i>
                            <h4 style="font-size:0.75rem;" id="upload-status-text">Klik atau Seret Berkas PDF Tugas Anda di Sini</h4>
                            <p style="font-size:0.6rem; color:var(--text-muted)">Ukuran file maksimal 15 MB (Format: PDF, ZIP)</p>
                        </div>
                        <button class="mock-btn-primary" style="margin-top:5px;" onclick="submitAssignment()">Kumpulkan Tugas</button>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 14,
        title: "Online Quiz & Exam Interface",
        category: "LMS - Edlink",
        mockupType: "desktop",
        description: "Layar ujian online ksatria.space yang memuat lembar pertanyaan pilihan ganda, panel penunjuk nomor soal, dan penghitung mundur waktu pengerjaan.",
        userFlow: "Mahasiswa mengerjakan kuis berwaktu, memilih salah satu opsi, dan dapat beralih ke soal lain lewat panel navigasi kanan.",
        hci: [
            { title: "Visibility of System Status", desc: "Informasi sisa waktu berjalan (timer) diletakkan mencolok di sudut atas untuk menjaga awareness pengguna terhadap sisa waktu." },
            { title: "Flexibility and Efficiency of Use", desc: "Peta nomor soal di panel samping memungkinkan melompati soal yang dirasa sulit dan kembali lagi nanti dengan mudah." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-workspace" style="border-radius:0;">
                    <div class="mock-app-header">
                        <h3>Kuis UTS: Teori IMK & Desain Heuristik</h3>
                        <div style="color:var(--danger); font-weight:700; font-size:0.8rem;"><i class="fa-regular fa-clock"></i> Sisa Waktu: <span id="quiz-timer">44:52</span></div>
                    </div>
                    <div class="mock-app-main-body" style="padding:12px;">
                        <div class="mock-quiz-body">
                            <div>
                                <h4 style="font-size:0.8rem; margin-bottom: 12px; line-height:1.5;">Pertanyaan 3 dari 10: <br>Heuristik ke-5 Jakob Nielsen adalah 'Error Prevention'. Desain antarmuka manakah di bawah ini yang menerapkan prinsip tersebut secara ideal?</h4>
                                
                                <div class="mock-quiz-opt" onclick="selectQuizOpt(this)">
                                    <kbd>A</kbd> <span>Menampilkan pesan error dengan kode hexadesimal rumit saat sistem gagal memuat halaman.</span>
                                </div>
                                <div class="mock-quiz-opt selected" onclick="selectQuizOpt(this)">
                                    <kbd>B</kbd> <span>Menonaktifkan tombol submit sebelum pengguna melengkapi formulir pendaftaran wajib.</span>
                                </div>
                                <div class="mock-quiz-opt" onclick="selectQuizOpt(this)">
                                    <kbd>C</kbd> <span>Menghapus seluruh input pengguna jika ada salah satu kolom formulir yang tidak valid.</span>
                                </div>
                            </div>
                            <!-- Right Column: Navigation -->
                            <div class="mock-widget" style="padding:8px;">
                                <span class="mock-sub-title" style="margin-bottom:8px; display:block;">Navigasi Soal</span>
                                <div class="mock-quiz-nav">
                                    <span class="mock-quiz-num-btn done" onclick="alert('Soal 1 sudah dijawab')">1</span>
                                    <span class="mock-quiz-num-btn done" onclick="alert('Soal 2 sudah dijawab')">2</span>
                                    <span class="mock-quiz-num-btn active">3</span>
                                    <span class="mock-quiz-num-btn" onclick="alert('Membuka soal 4')">4</span>
                                    <span class="mock-quiz-num-btn" onclick="alert('Membuka soal 5')">5</span>
                                    <span class="mock-quiz-num-btn" onclick="alert('Membuka soal 6')">6</span>
                                    <span class="mock-quiz-num-btn" onclick="alert('Membuka soal 7')">7</span>
                                    <span class="mock-quiz-num-btn" onclick="alert('Membuka soal 8')">8</span>
                                </div>
                                <button class="mock-btn-primary" style="margin-top:15px; background-color: var(--success); height:28px; font-size:0.65rem;" onclick="alert('Jawaban kuis disimpan!')">Selesai Ujian</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 15,
        title: "Student Academic Record & Grades",
        category: "LMS - Edlink",
        mockupType: "desktop",
        description: "Buku nilai (Gradebook) digital terintegrasi yang mendata seluruh riwayat perolehan nilai tugas beserta akumulasi grafik perkembangan IPK mahasiswa.",
        userFlow: "Mahasiswa membuka tab Daftar Nilai untuk memeriksa umpan balik evaluasi dosen dan melihat skor akhir kelas.",
        hci: [
            { title: "Visibility of System Status", desc: "Nilai diwakili oleh huruf mutu standar (A, B+, B, dll.) yang langsung mencerminkan performa akademik tanpa kebingungan." },
            { title: "Aesthetic and Minimalist Design", desc: "Penyusunan tabel baris berwarna berselang-seling (zebra striping) membantu mereduksi kelelahan visual saat memindai angka." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon active"><i class="fa-solid fa-book-open"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <div class="mock-app-sub-sidebar">
                    <span class="mock-sub-title">IMK - KELAS A</span>
                    <div class="mock-sub-item" onclick="goToSlide(11)">Aliran Aktivitas</div>
                    <div class="mock-sub-item" onclick="goToSlide(12)">Materi Kuliah</div>
                    <div class="mock-sub-item" onclick="goToSlide(13)">Tugas Kelas</div>
                    <div class="mock-sub-item" onclick="goToSlide(14)">Kuis & Ujian</div>
                    <div class="mock-sub-item active" onclick="goToSlide(15)">Daftar Nilai</div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Buku Nilai Akademik &bull; Nayla Farah</h3>
                    </div>
                    <div class="mock-app-main-body" style="padding:10px;">
                        <table style="width:100%; border-collapse:collapse; font-size:0.75rem; text-align:left;">
                            <thead>
                                <tr style="border-bottom: 2px solid var(--border-color); color:var(--text-muted);">
                                    <th style="padding:8px 4px;">Komponen Evaluasi</th>
                                    <th>Bobot</th>
                                    <th>Nilai</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom: 1px solid var(--border-color);">
                                    <td style="padding:8px 4px; font-weight:600;">Tugas 1: Analisis Persona</td>
                                    <td>15%</td>
                                    <td style="font-weight:700; color:var(--success);">95 / 100</td>
                                    <td>Dinilai</td>
                                </tr>
                                <tr style="border-bottom: 1px solid var(--border-color);">
                                    <td style="padding:8px 4px; font-weight:600;">Tugas 2: User Flow Diagram</td>
                                    <td>15%</td>
                                    <td style="font-weight:700; color:var(--success);">90 / 100</td>
                                    <td>Dinilai</td>
                                </tr>
                                <tr style="border-bottom: 1px solid var(--border-color);">
                                    <td style="padding:8px 4px; font-weight:600;">UTS: Teori IMK</td>
                                    <td>30%</td>
                                    <td style="font-weight:700; color:var(--success);">92 / 100</td>
                                    <td>Dinilai</td>
                                </tr>
                                <tr style="border-bottom: 1px solid var(--border-color);">
                                    <td style="padding:8px 4px; font-weight:600;">Proyek Akhir Mockup (30 Slide)</td>
                                    <td>40%</td>
                                    <td style="font-weight:700; color:var(--primary);">- / 100</td>
                                    <td style="color:var(--warning);">Menunggu Pengumpulan</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 16,
        title: "Smart Attendance (QR & Geolocation)",
        category: "LMS - Edlink",
        mockupType: "mobile",
        description: "Layar presensi perkuliahan pada bingkai mobile mockup yang memanfaatkan scan QR Code dinamis kelas atau verifikasi lokasi geografis GPS mahasiswa.",
        userFlow: "Mahasiswa menekan tombol Scan di aplikasi HP mereka, memindai barcode di layar kelas dosen, lalu status hadir terekam otomatis.",
        hci: [
            { title: "Flexibility and Efficiency of Use (Mobile optimized)", desc: "Desain presensi dibuat khusus untuk frame HP agar mahasiswa bisa dengan mudah mengarahkan kamera fisik saat memindai QR Code di ruang kelas." },
            { title: "Visibility of System Status", desc: "Animasi garis pemindai (scanline) yang bergerak ke bawah dan ke atas memberi umpan balik visual bahwa kamera aktif melacak." }
        ],
        mockupHtml: `
            <div class="mock-mobile-container">
                <div class="mock-mobile-header">
                    <span><i class="fa-solid fa-chevron-left" onclick="goToSlide(6)"></i> Presensi IMK</span>
                    <i class="fa-solid fa-circle-info"></i>
                </div>
                <div class="mock-mobile-card" id="qr-card">
                    <span style="font-size:0.75rem; font-weight:700; text-align:center;">Pindai QR Kelas</span>
                    
                    <div class="mock-qr-placeholder">
                        <i class="fa-solid fa-qrcode"></i>
                        <div class="mock-qr-scanline"></div>
                    </div>
                    
                    <p style="font-size:0.65rem; text-align:center; color:var(--text-muted);">Arahkan kamera HP Anda ke QR Code yang ditampilkan oleh dosen di depan kelas.</p>
                    
                    <button class="mock-btn-primary" style="margin-top:0;" onclick="simulateQRScan()">Simulasikan Scan Berhasil</button>
                </div>
            </div>
        `
    },

    // GROUP D: TEAMS COLLABORATION
    {
        id: 17,
        title: "Chat Hub & Messaging Center",
        category: "Teams Collaboration",
        mockupType: "desktop",
        description: "Modul komunikasi pesan instan (chat) real-time antar mahasiswa secara individu maupun berkelompok.",
        userFlow: "Pengguna mengeklik daftar kontak di sebelah kiri, melihat riwayat pesan aktif, lalu membalas obrolan melalui kolom input di bawah.",
        hci: [
            { title: "Visibility of System Status", desc: "Titik bulat hijau di samping avatar rekan chat melambangkan status online mereka secara aktual." },
            { title: "Recognition rather than Recall", desc: "Format kolom obrolan dua arah (pesan masuk di kiri berwarna abu-abu, pesan keluar di kanan berwarna biru) mengikuti pola standar global aplikasi perpesanan." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon" onclick="goToSlide(10)"><i class="fa-solid fa-book-open"></i></div>
                    <div class="mock-nav-icon active"><i class="fa-solid fa-comments"></i><span class="badge" id="chat-count-badge">3</span></div>
                    <div class="mock-nav-icon" onclick="goToSlide(20)"><i class="fa-solid fa-video"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <!-- Chats List Sub Sidebar -->
                <div class="mock-app-sub-sidebar">
                    <span class="mock-sub-title">Obrolan Terkini</span>
                    <div class="mock-sub-item active">
                        <span>Tim Project IMK</span>
                        <span class="mock-task-tag" style="padding:1px 3px; font-size:0.55rem;">Group</span>
                    </div>
                    <div class="mock-sub-item" onclick="alert('Membuka chat dengan Max Teja')">
                        <span>Max Teja Ajie Cipta Widiyanto, S.Kom., M.Kom</span>
                        <i class="fa-solid fa-circle" style="color:var(--success); font-size:0.4rem;"></i>
                    </div>
                    <div class="mock-sub-item" onclick="alert('Membuka chat dengan Rian')">
                        <span>Rian Pratama</span>
                        <i class="fa-solid fa-circle" style="color:var(--text-muted); font-size:0.4rem;"></i>
                    </div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-chat-workspace">
                        <div class="mock-app-header">
                            <h3>Tim Project IMK (4 Anggota)</h3>
                        </div>
                        <div class="mock-chat-scroller" id="chat-scroller">
                            <div class="mock-chat-bubble-wrapper">
                                <div class="mock-feed-avatar" style="width:24px; height:24px; font-size:0.6rem;">RP</div>
                                <div>
                                    <div class="mock-chat-bubble">Nayla, file mockup 30 slidenya ksatria.space sudah kamu ekspor ke PDF belum?</div>
                                    <span class="mock-chat-time">Rian &bull; 09:12</span>
                                </div>
                            </div>
                            <div class="mock-chat-bubble-wrapper sent">
                                <div>
                                    <div class="mock-chat-bubble">Belum nih Rian, ini aku lagi kerjakan slide penutup AI Copilot-nya. Sebentar lagi ya!</div>
                                    <span class="mock-chat-time">Anda &bull; 09:14</span>
                                </div>
                            </div>
                        </div>
                        <div class="mock-chat-input-area">
                            <div class="mock-chat-input-wrapper">
                                <input type="text" class="mock-chat-input" id="chat-input-field" placeholder="Ketik pesan..." onkeypress="handleChatKey(event)">
                                <button class="mock-chat-input-send" onclick="sendSimulatedChat()"><i class="fa-solid fa-paper-plane"></i></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 18,
        title: "Project & Study Channels",
        category: "Teams Collaboration",
        mockupType: "desktop",
        description: "Saluran obrolan (channels) kolaboratif sub-topik mata kuliah untuk mempermudah pengerjaan tugas kelompok yang terorganisir (seperti MS Teams).",
        userFlow: "Mahasiswa mengeklik saluran 'Project Mockup' di bawah kelas IMK untuk berdiskusi khusus mengenai project kelompok tanpa mencampuri pengumuman materi umum.",
        hci: [
            { title: "Aesthetic and Minimalist Design", desc: "Struktur hirarkis berjenjang (Mata Kuliah -> Saluran Anak) memperjelas kaitan logis antar ruang obrolan." },
            { title: "User Control and Freedom", desc: "Pengguna bebas membuat saluran baru khusus di bawah mata kuliah untuk topik temporer seperti 'Persiapan UTS'." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon active"><i class="fa-solid fa-book-open"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <div class="mock-app-sub-sidebar" style="width: 180px;">
                    <span class="mock-sub-title">Saluran Belajar</span>
                    <div style="font-weight:700; font-size:0.75rem; padding: 4px 6px;"><i class="fa-solid fa-caret-down"></i> IMK (Kelas A)</div>
                    <div style="padding-left: 15px;">
                        <div class="mock-sub-item" onclick="goToSlide(11)"># Umum</div>
                        <div class="mock-sub-item active" onclick="goToSlide(18)"># Project Mockup</div>
                        <div class="mock-sub-item" onclick="alert('Saluran Diskusi Tugas 1')"># Diskusi Tugas 1</div>
                    </div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Saluran # Project Mockup</h3>
                    </div>
                    <div class="mock-app-main-body" style="padding:10px;">
                        <div class="mock-widget" style="margin-bottom:8px; border-left:3px solid var(--secondary);">
                            <span style="font-size:0.6rem; color:var(--text-muted)">Disematkan oleh Rian</span>
                            <h4 style="font-size:0.75rem; margin-top:2px;">Tautan Figma Prototipe ksatria.space: <a href="#" onclick="alert('Membuka figma...')">figma.com/file/ksatriaspace</a></h4>
                        </div>
                        <div class="mock-verify-item" style="background-color: var(--bg-card); margin-top:10px;">
                            <div class="mock-feed-avatar">SF</div>
                            <div class="mock-verify-details">
                                <h4>Syifa Farah</h4>
                                <p>Rekan-rekan, aku sudah perbarui layout dashboard dosen di Figma. Silakan ditinjau kembali ya.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 19,
        title: "Collaborative Shared File Library",
        category: "Teams Collaboration",
        mockupType: "desktop",
        description: "Pustaka berkas kolaboratif bersama (seperti SharePoint) yang memungkinkan beberapa mahasiswa mengunggah dan mengedit berkas dokumen kelompok secara berbarengan.",
        userFlow: "Pengguna membuka tab Files di ruang obrolan, mengunggah materi presentasi, dan membagikan hak sunting kepada anggota kelompok.",
        hci: [
            { title: "Help and Documentation", desc: "Adanya status file 'Terakhir diedit oleh...' memberikan konteks koordinasi yang jelas sehingga meminimalisir tabrakan suntingan." },
            { title: "Flexibility and Efficiency of Use", desc: "Tindakan cepat seperti Unduh, Ganti Nama, dan Hapus tersedia lewat tombol melayang di samping setiap nama file." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon active"><i class="fa-solid fa-book-open"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <div class="mock-app-sub-sidebar">
                    <span class="mock-sub-title">IMK - KELAS A</span>
                    <div class="mock-sub-item" onclick="goToSlide(18)"># Project Mockup</div>
                    <div class="mock-sub-item active">Pustaka Berkas</div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Pustaka Dokumen Bersama</h3>
                        <button class="mock-splash-btn" style="padding: 4px 10px; font-size:0.65rem; border-radius:4px;" onclick="alert('Mengunggah berkas baru...')"><i class="fa-solid fa-plus"></i> Unggah File</button>
                    </div>
                    <div class="mock-app-main-body" style="padding:10px;">
                        <div class="mock-verify-item" style="background-color:var(--bg-card); cursor:pointer;">
                            <i class="fa-regular fa-file-powerpoint" style="font-size:1.5rem; color:#f59e0b;"></i>
                            <div class="mock-verify-details" style="flex:1;">
                                <h4>Presentasi_Final_IMK_Kelompok3.pptx</h4>
                                <p>Terakhir diedit oleh Rian &bull; 10 menit yang lalu &bull; 8.2 MB</p>
                            </div>
                            <i class="fa-solid fa-ellipsis-vertical" style="color:var(--text-muted)"></i>
                        </div>
                        <div class="mock-verify-item" style="background-color:var(--bg-card); margin-top:8px; cursor:pointer;">
                            <i class="fa-regular fa-file-word" style="font-size:1.5rem; color:var(--primary);"></i>
                            <div class="mock-verify-details" style="flex:1;">
                                <h4>Laporan_Analisis_HCI.docx</h4>
                                <p>Terakhir diedit oleh Anda &bull; 2 jam yang lalu &bull; 1.5 MB</p>
                            </div>
                            <i class="fa-solid fa-ellipsis-vertical" style="color:var(--text-muted)"></i>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 20,
        title: "Video Conference Pre-Join Lobby",
        category: "Teams Collaboration",
        mockupType: "desktop",
        description: "Lobby persiapan sebelum memasuki panggilan tatap muka kelas online yang berfungsi menguji kesiapan kamera, mikrofon, dan efek latar belakang.",
        userFlow: "Mahasiswa mengeklik tombol gabung kelas, lalu diarahkan ke lobby untuk menghidupkan kamera atau mengaburkan latar belakang sebelum masuk.",
        hci: [
            { title: "Error Prevention", desc: "Layar pre-join bertindak sebagai pencegah kesalahan fatal pengguna (seperti masuk kelas dengan mic bocor atau kamera aktif secara tidak sengaja)." },
            { title: "User Control and Freedom", desc: "Tombol toggle mikrofon, kamera, dan tombol pengabur latar belakang (background blur) memberikan kontrol privasi penuh kepada pengguna sebelum siaran." }
        ],
        mockupHtml: `
            <div class="mock-lobby-container">
                <div class="mock-camera-viewport">
                    <div class="mock-camera-avatar" id="lobby-avatar">NF</div>
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" class="mock-camera-feed" id="lobby-camera-feed">
                    <div class="mock-camera-controls">
                        <button class="mock-camera-btn muted" id="lobby-mic-btn" onclick="toggleLobbyMic()"><i class="fa-solid fa-microphone-slash"></i></button>
                        <button class="mock-camera-btn muted" id="lobby-video-btn" onclick="toggleLobbyVideo()"><i class="fa-solid fa-video-slash"></i></button>
                    </div>
                </div>
                
                <div style="text-align:center;">
                    <h3 style="font-size:0.85rem; font-weight:700;">Kuliah IMK - Pertemuan 7</h3>
                    <p style="font-size:0.7rem; color:var(--text-muted); margin-top:2px;">Dosen Max Teja Ajie Cipta Widiyanto, S.Kom., M.Kom sudah berada di dalam panggilan ini.</p>
                </div>
                
                <div style="display:flex; gap:10px; width:100%; max-width:320px;">
                    <button class="mock-btn-primary" style="margin-top:0; background-color: var(--success);" onclick="goToSlide(21)">Gabung Sekarang</button>
                    <button class="mock-btn-primary" style="margin-top:0; background-color: transparent; border: 1px solid var(--border-color); color: var(--text-color);" onclick="toggleBackgroundBlur()">Blur Latar Belakang</button>
                </div>
            </div>
        `
    },
    {
        id: 21,
        title: "Live Video Lecture Screen",
        category: "Teams Collaboration",
        mockupType: "desktop",
        description: "Antarmuka tatap muka virtual kelas online yang menampilkan grid video peserta kuliah, panel presentasi materi dosen, dan panel obrolan meeting chat.",
        userFlow: "Mahasiswa berada di dalam kelas, melihat materi yang dipaparkan dosen, dan dapat menekan tombol raise hand untuk bertanya.",
        hci: [
            { title: "Visibility of System Status", desc: "Sorotan garis kuning pada kotak pembicara aktif (Max Teja) mempermudah melacak siapa yang sedang memaparkan materi kuliah." },
            { title: "User Control and Freedom", desc: "Tombol merah gantung diri (hangup) diletakkan terpisah untuk memudahkan pengguna memutus sambungan video secara cepat saat kelas selesai." }
        ],
        mockupHtml: `
            <div class="mock-video-meeting">
                <div class="mock-video-grid">
                    <!-- Lecturer presentation -->
                    <div class="mock-video-participant talking" style="grid-column: span 2; grid-row: span 1;">
                        <div class="mock-lecturer-video">
                            <div class="mock-lecturer-ppt">
                                <i class="fa-regular fa-file-powerpoint" style="font-size:1.5rem; color:#f59e0b; margin-bottom:5px;"></i>
                                <span>Evaluasi Heuristik - Jakob Nielsen</span>
                            </div>
                            <span class="mock-participant-name"><i class="fa-solid fa-volume-high"></i> Max Teja Ajie Cipta Widiyanto, S.Kom., M.Kom (Menyajikan...)</span>
                        </div>
                    </div>
                    <!-- Student 1 -->
                    <div class="mock-video-participant">
                        <div class="mock-video-avatar" style="background-color: var(--secondary)">RP</div>
                        <span class="mock-participant-name">Rian Pratama</span>
                    </div>
                    <!-- Student 2 (You) -->
                    <div class="mock-video-participant">
                        <div class="mock-video-avatar">NF</div>
                        <span class="mock-participant-name" id="meeting-my-name">Nayla Farah Syifa</span>
                    </div>
                </div>
                <!-- Control Bar -->
                <div class="mock-meeting-toolbar">
                    <button class="mock-meeting-btn" id="meet-mic" onclick="toggleMeetMic()"><i class="fa-solid fa-microphone"></i></button>
                    <button class="mock-meeting-btn" id="meet-video" onclick="toggleMeetVideo()"><i class="fa-solid fa-video"></i></button>
                    <button class="mock-meeting-btn" id="meet-hand" onclick="toggleMeetHand()"><i class="fa-solid fa-hand"></i></button>
                    <button class="mock-meeting-btn" onclick="alert('Membuka chat meeting...')"><i class="fa-regular fa-comment-dots"></i></button>
                    <button class="mock-meeting-btn hangup" onclick="goToSlide(20)"><i class="fa-solid fa-phone-slash"></i></button>
                </div>
            </div>
        `
    },
    {
        id: 22,
        title: "Shared Whiteboard & Dynamic Notes",
        category: "Teams Collaboration",
        mockupType: "desktop",
        description: "Kanvas papan tulis virtual bersama untuk mencoret-coret ide secara interaktif selama perkuliahan tatap muka online.",
        userFlow: "Mahasiswa dan dosen membuka fitur papan tulis, lalu menempelkan memo stiker (sticky notes) berisi gagasan atau coretan sketsa kelompok.",
        hci: [
            { title: "Flexibility and Efficiency of Use", desc: "Peralatan gambar (pen, shapes, sticky notes) dikelompokkan secara vertikal di sisi kiri, mempermudah akses cepat saat curah ide." },
            { title: "Match between System and Real World", desc: "Stiker digital memo kuning meniru persis fungsi fisik Post-It asli untuk proses brainstorming manual." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <!-- Toolbar coret-coret di kiri -->
                <div style="width:40px; background-color:var(--bg-app); border-right:1px solid var(--border-color); display:flex; flex-direction:column; align-items:center; padding:10px 0; gap:12px;">
                    <i class="fa-solid fa-pen" style="color:var(--primary); cursor:pointer;"></i>
                    <i class="fa-solid fa-eraser" style="color:var(--text-muted); cursor:pointer;"></i>
                    <i class="fa-regular fa-note-sticky" style="color:var(--warning); cursor:pointer;" onclick="addStickyNote()"></i>
                    <i class="fa-solid fa-shapes" style="color:var(--accent); cursor:pointer;"></i>
                </div>
                <div class="mock-app-workspace" style="background-color: #fafafa;">
                    <div class="mock-app-header" style="background-color:#ffffff;">
                        <h3 style="color:#0f172a;">Papan Tulis Kolaboratif &bull; Kelompok 3</h3>
                    </div>
                    <div class="mock-app-main-body" id="whiteboard-canvas" style="position:relative; background-image: radial-gradient(#cbd5e1 1px, transparent 1px); background-size: 16px 16px;">
                        
                        <!-- Sticky Note 1 -->
                        <div class="mock-widget" style="position:absolute; left:30px; top:40px; width:120px; background-color:#fef08a; border:1px solid #fde047; padding:8px; box-shadow:0 4px 6px rgba(0,0,0,0.05); color:#0f172a; border-radius:0;">
                            <span style="font-size:0.6rem; font-weight:700; display:block;">Rian:</span>
                            <span style="font-size:0.65rem;">Gunakan glassmorphism untuk card dashboard!</span>
                        </div>

                        <!-- Sticky Note 2 -->
                        <div class="mock-widget" style="position:absolute; left:180px; top:80px; width:120px; background-color:#bfdbfe; border:1px solid #93c5fd; padding:8px; box-shadow:0 4px 6px rgba(0,0,0,0.05); color:#0f172a; border-radius:0;">
                            <span style="font-size:0.6rem; font-weight:700; display:block;">Nayla:</span>
                            <span style="font-size:0.65rem;">Tambahkan menu AI Copilot di slide 30.</span>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 23,
        title: "Meeting Recording & Transcript Library",
        category: "Teams Collaboration",
        mockupType: "desktop",
        description: "Pustaka pemutar rekaman video kuliah online sebelumnya yang dilengkapi transkrip otomatis buatan kecerdasan buatan (AI).",
        userFlow: "Mahasiswa memutar ulang rekaman kuliah, membaca transkrip perkuliahan, dan mengeklik kata tertentu untuk melompat ke menit video tersebut.",
        hci: [
            { title: "Flexibility and Efficiency of Use", desc: "Fitur pencarian transkrip teks memungkinkan melompat ke bagian penjelasan dosen tanpa harus menonton seluruh video 2 jam." },
            { title: "Error Prevention", desc: "Pemain video memiliki kontrol standar (Play, Pause, Progress slider) yang mudah dikendalikan tanpa resiko salah tombol." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Rekaman Kelas: IMK Pertemuan 6 (12 Juli 2026)</h3>
                    </div>
                    <div class="mock-app-main-body" style="padding:10px;">
                        <div class="mock-dashboard-grid" style="grid-template-columns: 1.5fr 1fr;">
                            <!-- Simulated Video Player -->
                            <div style="background-color:#000000; border-radius:8px; display:flex; flex-direction:column; align-items:center; justify-content:center; position:relative; min-height: 200px;">
                                <i class="fa-solid fa-play" style="font-size:2.5rem; color:#ffffff; cursor:pointer;" onclick="alert('Memutar video...')"></i>
                                <div style="position:absolute; bottom:10px; left:10px; right:10px; display:flex; align-items:center; gap:10px; color:#ffffff;">
                                    <span style="font-size:0.65rem;">00:15 / 01:45:00</span>
                                    <div style="flex:1; height:3px; background-color:rgba(255,255,255,0.3); border-radius:2px;"><div style="width:15%; height:100%; background-color:var(--primary);"></div></div>
                                </div>
                            </div>
                            <!-- Transcript Panel -->
                            <div class="mock-widget" style="padding:10px; overflow-y:auto; max-height:220px;">
                                <span class="mock-sub-title" style="display:block; margin-bottom:8px;"><i class="fa-solid fa-align-left"></i> Transkrip AI</span>
                                <div style="display:flex; flex-direction:column; gap:8px; font-size:0.7rem;">
                                    <p><b>[00:10] Dosen:</b> Selamat pagi semua. Hari ini kita membahas 10 heuristik usabilitas dari Jakob Nielsen.</p>
                                    <p style="background-color:var(--primary-glow); padding:4px; border-radius:4px;"><b>[00:35] Dosen:</b> Heuristik pertama berkaitan dengan visibilitas status sistem, yang artinya...</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 24,
        title: "Group Planner (Kanban Board)",
        category: "Teams Collaboration",
        mockupType: "desktop",
        description: "Papan kerja kolaborasi kelompok berbasis kartu (Kanban Board) untuk mendistribusikan penugasan project di antara anggota tim.",
        userFlow: "Mahasiswa memindahkan kartu tugas dari kolom 'Sedang Dikerjakan' ke 'Selesai' sebagai bentuk koordinasi kemajuan kelompok.",
        hci: [
            { title: "Match between System and Real World", desc: "Menggunakan konsep visual papan tugas tempel kartu (seperti Trello/Planner) yang biasa digunakan dalam metodologi Agile fisik." },
            { title: "User Control and Freedom", desc: "Pengguna bisa menambahkan tugas baru, mengubah penanggung jawab, dan menentukan deadline kartu dengan kendali penuh." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-workspace" style="border-radius:0;">
                    <div class="mock-app-header">
                        <h3>Perencanaan Tugas &bull; Project Akhir IMK</h3>
                        <button class="mock-splash-btn" style="padding:4px 8px; font-size:0.65rem; border-radius:4px;" onclick="addKanbanTask()"><i class="fa-solid fa-plus"></i> Tambah Tugas</button>
                    </div>
                    <div class="mock-app-main-body" style="padding:10px;">
                        <div class="mock-kanban-board">
                            <!-- Column 1 -->
                            <div class="mock-kanban-col" id="col-todo">
                                <div class="mock-kanban-header"><span>BELUM MULAI</span><span class="mock-task-tag" style="background-color:rgba(148,163,184,0.1); color:var(--text-muted);">1</span></div>
                                <div class="mock-kanban-card" onclick="moveKanbanCard(this, 'col-progress')">
                                    <span class="mock-kanban-card-title">Menyusun Laporan PDF</span>
                                    <div class="mock-kanban-card-meta"><span>Deadline: 27 Juli</span><span style="background-color:var(--primary-glow); color:var(--primary); padding:1px 4px; border-radius:3px;">RP</span></div>
                                </div>
                            </div>
                            <!-- Column 2 -->
                            <div class="mock-kanban-col" id="col-progress">
                                <div class="mock-kanban-header"><span>DIKERJAKAN</span><span class="mock-task-tag" style="background-color:rgba(59,130,246,0.1); color:var(--primary);">1</span></div>
                                <div class="mock-kanban-card" onclick="moveKanbanCard(this, 'col-done')">
                                    <span class="mock-kanban-card-title">Mendesain Layar 20-30</span>
                                    <div class="mock-kanban-card-meta"><span>Deadline: Besok</span><span style="background-color:rgba(168,85,247,0.15); color:var(--secondary); padding:1px 4px; border-radius:3px;">Anda</span></div>
                                </div>
                            </div>
                            <!-- Column 3 -->
                            <div class="mock-kanban-col" id="col-done">
                                <div class="mock-kanban-header"><span>SELESAI</span><span class="mock-task-tag" style="background-color:rgba(16,185,129,0.1); color:var(--success);">1</span></div>
                                <div class="mock-kanban-card" style="opacity: 0.7;">
                                    <span class="mock-kanban-card-title" style="text-decoration: line-through;">Riset User Persona</span>
                                    <div class="mock-kanban-card-meta"><span>Selesai</span><span style="background-color:rgba(16,185,129,0.15); color:var(--success); padding:1px 4px; border-radius:3px;"><i class="fa-solid fa-check"></i></span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // GROUP E: ACADEMIC PORTAL & ADMINISTRATIVE
    {
        id: 25,
        title: "Digital Student ID & Badges",
        category: "Academic & Portal",
        mockupType: "mobile",
        description: "Kartu identitas mahasiswa digital terintegrasi yang memuat sistem penghargaan (gamifikasi) berupa lencana-lencana keaktifan belajar.",
        userFlow: "Mahasiswa menggeser profil mereka untuk menunjukkan Kartu Mahasiswa Elektronik ketika meminjam buku perpustakaan atau melihat raihan lencana belajar.",
        hci: [
            { title: "Match between System and Real World", desc: "Kartu digital digambarkan dengan bentuk persegi panjang melengkung bersertakan foto profil meniru kartu fisik KTM asli." },
            { title: "User Motivation & Feedback", desc: "Sistem penghargaan lencana (badges) memicu motivasi berprestasi mahasiswa melalui gamifikasi usabilitas." }
        ],
        mockupHtml: `
            <div class="mock-mobile-container" style="padding:0; background-color:#1a3a8f; border-radius:12px; overflow:hidden;">
                <!-- Header hijau -->
                <div style="background-color:#1a3a8f; padding:10px 14px 6px; color:#ffffff; text-align:center;">
                    <span style="font-size:0.65rem; font-weight:600; letter-spacing:0.5px;">Pindai QR Code untuk melakukan absensi</span>
                </div>

                <!-- Kartu putih utama -->
                <div style="background:#ffffff; margin:0 10px 8px; border-radius:14px; padding:14px; position:relative; overflow:hidden; min-height:130px;">
                    <!-- Dekorasi lingkaran blob kiri bawah (merah muda) -->
                    <div style="position:absolute; bottom:-30px; left:-30px; width:100px; height:100px; background:rgba(255,150,130,0.25); border-radius:50%;"></div>
                    <!-- Dekorasi lingkaran blob kanan atas (hijau muda) -->
                    <div style="position:absolute; top:-25px; right:-25px; width:80px; height:80px; background:rgba(100,200,130,0.2); border-radius:50%;"></div>

                    <div style="display:flex; justify-content:space-between; align-items:flex-start; position:relative; z-index:1;">
                        <!-- Kiri: Data Mahasiswa -->
                        <div style="flex:1; padding-right:10px;">
                            <p style="font-size:0.55rem; color:#666; margin-bottom:1px;">Nama:</p>
                            <h4 style="font-size:0.78rem; font-weight:900; color:#111; margin-bottom:6px; letter-spacing:0.3px;">NAYLA FARAH SYIFA</h4>

                            <p style="font-size:0.55rem; color:#666; margin-bottom:1px;">NIM:</p>
                            <h4 id="ktm-nim" style="font-size:0.78rem; font-weight:900; color:#111; margin-bottom:6px;">202531054</h4>

                            <p style="font-size:0.55rem; color:#666; margin-bottom:1px;">Program Studi</p>
                            <h4 id="ktm-jurusan" style="font-size:0.72rem; font-weight:900; color:#111; letter-spacing:0.3px;">TEKNIK INFORMATIKA</h4>
                        </div>
                        <!-- Kanan: Foto -->
                        <div style="flex-shrink:0;">
                            <img src="foto_nayla.jpg" style="width:72px; height:90px; object-fit:cover; object-position:center top; border-radius:6px; border:2px solid #e5e7eb; display:block;">
                        </div>
                    </div>

                    <!-- Nama institusi di bawah kartu -->
                    <div style="text-align:center; margin-top:12px; padding-top:8px; border-top:1px solid #f0f0f0; position:relative; z-index:1;">
                        <p style="font-size:0.6rem; color:#555; font-weight:500;">Institut Teknologi Perusahaan Listrik Negara</p>
                    </div>
                </div>

                <!-- QR Code + Status bawah -->
                <div style="background:#1a3a8f; padding:8px 14px 12px; display:flex; justify-content:space-between; align-items:center;">
                    <div style="text-align:center;">
                        <i class="fa-solid fa-qrcode" style="font-size:2.5rem; color:#ffffff; opacity:0.9;" onclick="alert('QR Code dipindai - Presensi Tercatat!')"></i>
                        <p style="font-size:0.5rem; color:rgba(255,255,255,0.7); margin-top:2px;">Tap untuk pindai</p>
                    </div>
                    <div>
                        <span style="font-size:0.55rem; background-color:rgba(255,255,255,0.2); color:#ffffff; padding:3px 8px; border-radius:10px; display:block; margin-bottom:4px;">AKTIF - GANJIL 2026</span>
                        <div style="display:flex; gap:5px; justify-content:flex-end;">
                            <span title="Rajin presensi" style="font-size:0.9rem; background:rgba(255,255,255,0.15); padding:3px 6px; border-radius:50%;"><i class="fa-solid fa-award" style="color:#fbbf24;"></i></span>
                            <span title="IPK > 3.75" style="font-size:0.9rem; background:rgba(255,255,255,0.15); padding:3px 6px; border-radius:50%;"><i class="fa-solid fa-star" style="color:#fbbf24;"></i></span>
                            <span title="Aktif di chat" style="font-size:0.9rem; background:rgba(255,255,255,0.15); padding:3px 6px; border-radius:50%;"><i class="fa-solid fa-fire" style="color:#fb923c;"></i></span>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 26,
        title: "Academic Portal (KRS Online)",
        category: "Academic & Portal",
        mockupType: "desktop",
        description: "Portal rencana studi (KRS) tempat mahasiswa mengajukan rencana perkuliahan semester baru dan berkonsultasi dengan dosen wali akademik.",
        userFlow: "Mahasiswa mencentang mata kuliah yang ingin diambil semester depan, menghitung beban SKS, lalu mengirim persetujuan ke dosen wali.",
        hci: [
            { title: "Visibility of System Status", desc: "Jumlah SKS kumulatif yang dipilih dihitung dan diperbarui secara otomatis di bagian bawah formulir (misal: 21 SKS)." },
            { title: "Error Prevention", desc: "Sistem memberikan notifikasi pemblokiran instan apabila mahasiswa mencoba mengambil SKS melebihi kuota IPS maksimal mereka." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon active"><i class="fa-solid fa-graduation-cap"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon"><i class="fa-solid fa-gear"></i></div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Rencana Studi Semester Ganjil 2026/2027</h3>
                        <span style="font-size:0.7rem; color:var(--text-muted)">Batas Kredit SKS Maks: 24 SKS</span>
                    </div>
                    <div class="mock-app-main-body" style="padding:10px;">
                        <div style="display:flex; flex-direction:column; gap:8px;">
                            <div class="mock-verify-item" style="background-color:var(--bg-card); margin-bottom:0;">
                                <input type="checkbox" checked onclick="updateKrsSks(this, 3)" style="transform:scale(1.2); cursor:pointer;">
                                <div class="mock-verify-details" style="flex:1; margin-left:10px;">
                                    <h4>Interaksi Manusia &amp; Komputer</h4>
                                    <p>Kode: TI-501 &bull; 3 SKS &bull; Semester 5</p>
                                </div>
                            </div>
                            <div class="mock-verify-item" style="background-color:var(--bg-card); margin-bottom:0;">
                                <input type="checkbox" checked onclick="updateKrsSks(this, 4)" style="transform:scale(1.2); cursor:pointer;">
                                <div class="mock-verify-details" style="flex:1; margin-left:10px;">
                                    <h4>Rekayasa Perangkat Lunak</h4>
                                    <p>Kode: TI-502 &bull; 4 SKS &bull; Semester 5</p>
                                </div>
                            </div>
                            <div class="mock-verify-item" style="background-color:var(--bg-card); margin-bottom:0;">
                                <input type="checkbox" checked onclick="updateKrsSks(this, 3)" style="transform:scale(1.2); cursor:pointer;">
                                <div class="mock-verify-details" style="flex:1; margin-left:10px;">
                                    <h4>Kecerdasan Buatan (AI)</h4>
                                    <p>Kode: TI-503 &bull; 3 SKS &bull; Semester 5</p>
                                </div>
                            </div>
                            <div class="mock-verify-item" style="background-color:var(--bg-card); margin-bottom:0;">
                                <input type="checkbox" checked onclick="updateKrsSks(this, 4)" style="transform:scale(1.2); cursor:pointer;">
                                <div class="mock-verify-details" style="flex:1; margin-left:10px;">
                                    <h4>Basis Data Lanjut</h4>
                                    <p>Kode: TI-504 &bull; 4 SKS &bull; Semester 5</p>
                                </div>
                            </div>
                            <div class="mock-verify-item" style="background-color:var(--bg-card); margin-bottom:0;">
                                <input type="checkbox" checked onclick="updateKrsSks(this, 3)" style="transform:scale(1.2); cursor:pointer;">
                                <div class="mock-verify-details" style="flex:1; margin-left:10px;">
                                    <h4>Jaringan Komputer</h4>
                                    <p>Kode: TI-505 &bull; 3 SKS &bull; Semester 5</p>
                                </div>
                            </div>
                            <div class="mock-verify-item" style="background-color:var(--bg-card); margin-bottom:0;">
                                <input type="checkbox" checked onclick="updateKrsSks(this, 4)" style="transform:scale(1.2); cursor:pointer;">
                                <div class="mock-verify-details" style="flex:1; margin-left:10px;">
                                    <h4>Statistika &amp; Probabilitas</h4>
                                    <p>Kode: TI-506 &bull; 4 SKS &bull; Semester 5</p>
                                </div>
                            </div>
                            <div class="mock-verify-item" style="background-color:var(--bg-card); margin-bottom:0;">
                                <input type="checkbox" checked onclick="updateKrsSks(this, 3)" style="transform:scale(1.2); cursor:pointer;">
                                <div class="mock-verify-details" style="flex:1; margin-left:10px;">
                                    <h4>Kewirausahaan Teknologi</h4>
                                    <p>Kode: TI-507 &bull; 3 SKS &bull; Semester 5</p>
                                </div>
                            </div>
                            
                            <div class="mock-widget" style="display:flex; justify-content:space-between; align-items:center; margin-top:10px; padding:10px;">
                                <span style="font-weight:700;">Total Terpilih: <span id="krs-sks-total" style="color:var(--success);">24</span> / 24 SKS</span>
                                <button class="mock-btn-primary" style="margin-top:0; width:auto; padding:8px 15px;" onclick="alert('KRS berhasil diajukan ke Dosen Wali!')">Ajukan KRS</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 27,
        title: "Campus News & Event Portal",
        category: "Academic & Portal",
        mockupType: "desktop",
        description: "Portal publik ksatria.space yang memuat pengumuman penting rektorat, pendaftaran program magang Merdeka Belajar (MBKM), dan info beasiswa kampus.",
        userFlow: "Pengguna melihat deretan pamflet berita terbaru universitas di beranda portal, mengklik salah satu untuk membaca artikel lengkap.",
        hci: [
            { title: "Aesthetic and Minimalist Design (Grid layout)", desc: "Penyajian informasi berbasis grid gambar dengan teks judul berukuran proporsional memberikan kenyamanan membaca berita layaknya portal media profesional." },
            { title: "Flexibility and Efficiency of Use", desc: "Terdapat tab kategori berita ('Pengumuman', 'Beasiswa', 'Kegiatan') untuk mempercepat pencarian kategori." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-workspace" style="border-radius:0;">
                    <div class="mock-app-header">
                        <h3>Warta & Berita Universitas</h3>
                        <div style="display:flex; gap:8px;">
                            <span style="background-color:var(--primary); color:#ffffff; padding:2px 8px; border-radius:10px; font-size:0.65rem; cursor:pointer;">Terbaru</span>
                            <span style="background-color:var(--border-color); color:var(--text-muted); padding:2px 8px; border-radius:10px; font-size:0.65rem; cursor:pointer;" onclick="alert('Filter Beasiswa')">Beasiswa</span>
                        </div>
                    </div>
                    <div class="mock-app-main-body" style="padding:10px;">
                        <div class="mock-dashboard-grid" style="grid-template-columns: 1fr 1fr;">
                            <div class="mock-widget" style="padding:0; overflow:hidden; display:flex; flex-direction:column; cursor:pointer;" onclick="alert('Membuka berita magang...')">
                                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400" style="width:100%; height:100px; object-fit:cover;">
                                <div style="padding:8px;">
                                    <span class="mock-task-tag" style="background-color:rgba(168,85,247,0.15); color:var(--secondary);">Pendaftaran MBKM</span>
                                    <h4 style="font-size:0.75rem; margin-top:4px; font-weight:700;">Program Magang Bersertifikat Industri 2026 Dibuka!</h4>
                                    <p style="font-size:0.65rem; color:var(--text-muted); margin-top:2px;">Batas pendaftaran berkas universitas tanggal 30 Juli 2026.</p>
                                </div>
                            </div>
                            <div class="mock-widget" style="padding:0; overflow:hidden; display:flex; flex-direction:column; cursor:pointer;" onclick="alert('Membuka berita seminar...')">
                                <img src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=400" style="width:100%; height:100px; object-fit:cover;">
                                <div style="padding:8px;">
                                    <span class="mock-task-tag" style="background-color:rgba(16,185,129,0.1); color:var(--success);">Seminar</span>
                                    <h4 style="font-size:0.75rem; margin-top:4px; font-weight:700;">Seminar Nasional IMK: Desain Antarmuka Masa Depan</h4>
                                    <p style="font-size:0.65rem; color:var(--text-muted); margin-top:2px;">Pembicara Utama: UX Designer Google & Dosen Sains Kampus.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 28,
        title: "Digital Library Integration",
        category: "Academic & Portal",
        mockupType: "desktop",
        description: "Integrasi katalog perpustakaan digital kampus yang mempermudah pencarian referensi pustaka ilmiah, jurnal, dan peminjaman buku daring.",
        userFlow: "Mahasiswa mengetik kata kunci pencarian buku 'HCI', lalu sistem menampilkan hasil pustaka digital yang bisa langsung dibaca.",
        hci: [
            { title: "Flexibility and Efficiency of Use", desc: "Kolom pencarian dengan pelengkapan otomatis (auto-suggestions) mempercepat perolehan dokumen referensi tugas." },
            { title: "Aesthetic and Minimalist Design", desc: "Thumbnail sampul buku berukuran seragam memudahkan pengenalan visual sebelum membaca judul." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-workspace" style="border-radius:0;">
                    <div class="mock-app-header">
                        <h3>Perpustakaan Digital Terpadu</h3>
                    </div>
                    <div class="mock-app-main-body" style="padding:10px;">
                        <div class="mock-input-wrapper" style="margin-bottom:10px;">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <input type="text" class="mock-input" value="Human Computer Interaction" placeholder="Cari buku, jurnal, e-book...">
                        </div>
                        <div class="mock-course-grid" style="grid-template-columns: repeat(3, 1fr);">
                            <div class="mock-widget" style="padding:8px; text-align:center; cursor:pointer;" onclick="alert('Membuka buku...')">
                                <i class="fa-solid fa-book-bookmark" style="font-size:2rem; color:var(--primary); margin-bottom:5px;"></i>
                                <h4 style="font-size:0.7rem; font-weight:700; line-height:1.2;">Designing the User Interface</h4>
                                <p style="font-size:0.6rem; color:var(--text-muted); margin-top:2px;">Ben Shneiderman &bull; 6th Ed</p>
                            </div>
                            <div class="mock-widget" style="padding:8px; text-align:center; cursor:pointer;" onclick="alert('Membaca buku...')">
                                <i class="fa-solid fa-book-bookmark" style="font-size:2rem; color:var(--secondary); margin-bottom:5px;"></i>
                                <h4 style="font-size:0.7rem; font-weight:700; line-height:1.2;">About Face: UX Design</h4>
                                <p style="font-size:0.6rem; color:var(--text-muted); margin-top:2px;">Alan Cooper &bull; 4th Ed</p>
                            </div>
                            <div class="mock-widget" style="padding:8px; text-align:center; cursor:pointer;" onclick="alert('Membaca buku...')">
                                <i class="fa-solid fa-book-bookmark" style="font-size:2rem; color:var(--accent); margin-bottom:5px;"></i>
                                <h4 style="font-size:0.7rem; font-weight:700; line-height:1.2;">Don't Make Me Think</h4>
                                <p style="font-size:0.6rem; color:var(--text-muted); margin-top:2px;">Steve Krug &bull; Rev Ed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // GROUP F: SETTINGS, ACCESSIBILITY & AI COPILOT
    {
        id: 29,
        title: "Settings & Personalization Panel",
        category: "Settings & Copilot",
        mockupType: "desktop",
        description: "Menu pengaturan kustomisasi sistem untuk kenyamanan aksesibilitas pengguna, seperti setelan ukuran font, mode kontras tinggi, dan pergantian tema visual.",
        userFlow: "Pengguna mengeklik ikon gerigi, mengatur ukuran font ke 'Besar' untuk mempermudah keterbacaan, atau beralih ke Mode Gelap.",
        hci: [
            { title: "Flexibility and Efficiency of Use (Accessibility support)", desc: "Menyediakan opsi ukuran font dinamis dan kontras tinggi sangat mendukung standar aksesibilitas bagi pengguna dengan disabilitas penglihatan." },
            { title: "User Control and Freedom", desc: "Penyediaan tombol toggle visual instan memberi kemerdekaan penuh bagi pengguna dalam mengatur preferensi tampilan layar." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon" onclick="goToSlide(10)"><i class="fa-solid fa-book-open"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon active" onclick="goToSlide(29)"><i class="fa-solid fa-gear"></i></div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-app-header">
                        <h3>Pengaturan & Aksesibilitas</h3>
                    </div>
                    <div class="mock-app-main-body" style="padding:15px; gap:12px;">
                        <div class="mock-widget">
                            <h4 style="font-size:0.8rem; font-weight:700; margin-bottom:8px;">Kustomisasi Tema</h4>
                            <div style="display:flex; gap:10px;">
                                <button class="mock-btn-primary" style="margin-top:0; height:32px; background-color:#1e293b;" onclick="setTheme('dark')"><i class="fa-solid fa-moon"></i> Mode Gelap</button>
                                <button class="mock-btn-primary" style="margin-top:0; height:32px; background-color:#f1f5f9; color:#0f172a; border:1px solid #cbd5e1;" onclick="setTheme('light')"><i class="fa-solid fa-sun"></i> Mode Terang</button>
                            </div>
                        </div>
                        <div class="mock-widget">
                            <h4 style="font-size:0.8rem; font-weight:700; margin-bottom:8px;">Aksesibilitas Pembaca</h4>
                            <div style="display:flex; flex-direction:column; gap:8px; font-size:0.75rem;">
                                <div style="display:flex; justify-content:space-between; align-items:center;">
                                    <span>Ukuran Font Teks</span>
                                    <select class="mock-input" style="width:100px; padding-left:10px;">
                                        <option>Kecil (12px)</option>
                                        <option selected>Normal (14px)</option>
                                        <option>Besar (16px)</option>
                                    </select>
                                </div>
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
                                    <span>Mode Kontras Tinggi</span>
                                    <input type="checkbox" style="transform:scale(1.2);">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: 30,
        title: "AI Assistant Chatbot (Ksatria Copilot)",
        category: "Settings & Copilot",
        mockupType: "desktop",
        description: "Fitur asisten kecerdasan buatan (Chatbot AI) bawaan ksatria.space yang membantu meringkas dokumen kuliah, mencarikan jadwal, atau menyusun draf surel ke dosen.",
        userFlow: "Mahasiswa menanyakan jadwal kuliah hari ini lewat obrolan suara/teks, lalu AI memproses data kalender dan menjawab secara instan.",
        hci: [
            { title: "Help and Documentation (Interactive support)", desc: "Asisten AI memberikan bantuan instan real-time berbasis bahasa alami manusia, menurunkan beban kognitif pencarian manual di menu-menu rumit." },
            { title: "Flexibility and Efficiency of Use", desc: "Pertanyaan kompleks seperti 'Kapan deadline terdekat?' terjawab instan tanpa membuka modul LMS satu per satu." }
        ],
        mockupHtml: `
            <div class="mock-app-layout">
                <div class="mock-app-sidebar">
                    <div class="mock-nav-icon" onclick="goToSlide(6)"><i class="fa-solid fa-house"></i></div>
                    <div class="mock-nav-icon" onclick="goToSlide(10)"><i class="fa-solid fa-book-open"></i></div>
                    <div style="margin-top:auto;" class="mock-nav-icon active"><i class="fa-solid fa-robot"></i></div>
                </div>
                <div class="mock-app-workspace">
                    <div class="mock-chat-workspace">
                        <div class="mock-app-header">
                            <div style="display:flex; align-items:center; gap:8px;">
                                <i class="fa-solid fa-robot" style="color:var(--primary); font-size:1.1rem;"></i>
                                <h3 style="font-size:0.85rem; font-weight:700;">Ksatria Copilot</h3>
                            </div>
                            <span class="mock-copilot-badge"><i class="fa-solid fa-bolt"></i> AI Active</span>
                        </div>
                        <div class="mock-chat-scroller" id="copilot-scroller">
                            <div class="mock-chat-bubble-wrapper">
                                <div class="mock-feed-avatar" style="background:linear-gradient(135deg, var(--primary), var(--secondary)); color:#ffffff; width:24px; height:24px; font-size:0.6rem;"><i class="fa-solid fa-robot"></i></div>
                                <div>
                                    <div class="mock-chat-bubble" style="background-color:rgba(59,130,246,0.05); border-color:var(--primary-glow);">Halo Ksatria Nayla! Saya adalah asisten AI ksatria.space. Ada yang bisa saya bantu untuk agenda kuliah atau pengerjaan tugas Anda hari ini?</div>
                                    <span class="mock-chat-time">Copilot &bull; Sekarang</span>
                                </div>
                            </div>
                        </div>
                        <div class="mock-chat-input-area">
                            <div class="mock-chat-input-wrapper">
                                <input type="text" class="mock-chat-input" id="copilot-input-field" placeholder="Tanyakan copilot tentang kuliah Anda... (misal: 'ada tugas apa hari ini?')" onkeypress="handleCopilotKey(event)">
                                <button class="mock-chat-input-send" onclick="sendSimulatedCopilot()"><i class="fa-solid fa-paper-plane"></i></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    }
];

// Initialize UI Elements
document.addEventListener("DOMContentLoaded", () => {
    buildSidebarNavigation();
    loadSlide(state.currentSlide);
    setupEventListeners();
});

// Build list items in sidebar grouped by category
function buildSidebarNavigation() {
    const listAuth = document.getElementById("list-group-auth");
    const listDashboard = document.getElementById("list-group-dashboard");
    const listLms = document.getElementById("list-group-lms");
    const listTeams = document.getElementById("list-group-teams");
    const listAcademic = document.getElementById("list-group-academic");
    const listSettings = document.getElementById("list-group-settings");

    slidesData.forEach(slide => {
        const li = document.createElement("li");
        li.className = `slide-item ${slide.id === state.currentSlide ? 'active' : ''}`;
        li.id = `sidebar-item-${slide.id}`;
        li.onclick = () => goToSlide(slide.id);
        
        li.innerHTML = `
            <span class="slide-num-badge">${slide.id}</span>
            <span>${slide.title}</span>
        `;

        // Append to appropriate group based on slide ID ranges
        if (slide.id <= 5) listAuth.appendChild(li);
        else if (slide.id <= 9) listDashboard.appendChild(li);
        else if (slide.id <= 16) listLms.appendChild(li);
        else if (slide.id <= 24) listTeams.appendChild(li);
        else if (slide.id <= 28) listAcademic.appendChild(li);
        else listSettings.appendChild(li);
    });
}

// Load a specific slide by index (1-indexed)
function loadSlide(slideId) {
    if (slideId < 1 || slideId > state.totalSlides) return;
    
    state.currentSlide = slideId;
    const slide = slidesData[slideId - 1];

    // Update Headings & Category
    document.getElementById("current-slide-category").innerText = slide.category;
    document.getElementById("current-slide-title").innerText = slide.title;
    document.getElementById("current-slide-num").innerText = slide.id;
    document.getElementById("total-slides-num").innerText = state.totalSlides;

    // Update Progress Indicator
    const progressPercent = Math.round((slideId / state.totalSlides) * 100);
    document.getElementById("progress-percent").innerText = `${progressPercent}%`;
    document.getElementById("main-progress-bar").style.width = `${progressPercent}%`;

    // Toggle active classes in sidebar
    document.querySelectorAll(".slide-item").forEach(item => item.classList.remove("active"));
    const activeSidebarItem = document.getElementById(`sidebar-item-${slideId}`);
    if (activeSidebarItem) {
        activeSidebarItem.classList.add("active");
        // Scroll active item into view smoothly within sidebar
        activeSidebarItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Set mockup frame type (desktop vs mobile)
    const frameWrapper = document.getElementById("mockup-frame-wrapper");
    const deviceControls = document.getElementById("device-controls");
    const mockupUrl = document.getElementById("mockup-url");

    frameWrapper.className = `mockup-frame-wrapper ${slide.mockupType}`;
    
    if (slide.mockupType === "mobile") {
        deviceControls.style.display = "none";
    } else {
        deviceControls.style.display = "flex";
        mockupUrl.innerText = `https://ksatria.space/${slide.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    }

    // Load Mockup Viewport Content
    const viewport = document.getElementById("device-viewport");
    viewport.innerHTML = slide.mockupHtml;
    viewport.scrollTop = 0; // Reset scroll

    // Load HCI Analysis Panel
    document.getElementById("feature-desc-text").innerText = slide.description;
    document.getElementById("user-flow-text").innerText = slide.userFlow;

    const heuristicsContainer = document.getElementById("hci-heuristics-content");
    heuristicsContainer.innerHTML = "";
    
    const listWrapper = document.createElement("div");
    listWrapper.className = "hci-heuristics-list";
    
    slide.hci.forEach(item => {
        const div = document.createElement("div");
        div.className = "heuristic-item";
        div.innerHTML = `
            <span class="heuristic-badge">Prinsip IMK</span>
            <div class="heuristic-title">${item.title}</div>
            <p style="font-size:0.75rem; margin:0; line-height:1.4;">${item.desc}</p>
        `;
        listWrapper.appendChild(div);
    });
    heuristicsContainer.appendChild(listWrapper);

    // Initialize custom interactive features specific to loaded screen
    initializeInteractiveElements(slideId);
}

// Navigational Functions
function nextSlide() {
    if (state.currentSlide < state.totalSlides) {
        loadSlide(state.currentSlide + 1);
    } else {
        alert("Anda telah mencapai slide terakhir presentasi ksatria.space!");
        if (state.isPlaying) togglePlay();
    }
}

// Prev slide function
function prevSlide() {
    if (state.currentSlide > 1) {
        loadSlide(state.currentSlide - 1);
    }
}

// Jump to slide
function goToSlide(slideId) {
    loadSlide(slideId);
}

// Toggle Autoplay slideshow
function togglePlay() {
    state.isPlaying = !state.isPlaying;
    const playBtn = document.getElementById("playBtn");
    
    if (state.isPlaying) {
        playBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`;
        playBtn.title = "Pause Autoplay";
        state.autoplayTimer = setInterval(() => {
            nextSlide();
        }, state.autoplayDuration);
    } else {
        playBtn.innerHTML = `<i class="fa-solid fa-play"></i>`;
        playBtn.title = "Play Autoplay";
        clearInterval(state.autoplayTimer);
    }
}

// Setup global DOM event listeners
function setupEventListeners() {
    // Nav buttons
    document.getElementById("prevSlideBtn").addEventListener("click", prevSlide);
    document.getElementById("nextSlideBtn").addEventListener("click", nextSlide);
    document.getElementById("playBtn").addEventListener("click", togglePlay);

    // Sidebar toggles
    const sidebar = document.getElementById("sidebar");
    document.getElementById("toggleSidebar").addEventListener("click", () => {
        sidebar.classList.add("collapsed");
    });
    document.getElementById("openSidebar").addEventListener("click", () => {
        sidebar.classList.remove("collapsed");
    });

    // Theme Toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        document.body.classList.toggle("light-theme");
        const isDark = document.body.classList.contains("dark-theme");
        document.getElementById("themeToggle").innerHTML = isDark ? `<i class="fa-solid fa-moon"></i>` : `<i class="fa-solid fa-sun"></i>`;
    });

    // Keyboard Modal Handlers
    const modal = document.getElementById("shortcutsModal");
    document.getElementById("keyboardInfo").addEventListener("click", () => {
        modal.classList.add("open");
    });
    document.getElementById("closeModal").addEventListener("click", () => {
        modal.classList.remove("open");
    });
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
    });

    // Keyboard Keydown Shortcuts
    window.addEventListener("keydown", (e) => {
        // Ignore if user typing in input fields
        if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") {
            return;
        }

        switch (e.key.toLowerCase()) {
            case "arrowright":
            case " ":
                e.preventDefault();
                nextSlide();
                break;
            case "arrowleft":
                e.preventDefault();
                prevSlide();
                break;
            case "p":
                togglePlay();
                break;
            case "t":
                document.getElementById("themeToggle").click();
                break;
            case "s":
                const sb = document.getElementById("sidebar");
                if (sb.classList.contains("collapsed")) {
                    sb.classList.remove("collapsed");
                } else {
                    sb.classList.add("collapsed");
                }
                break;
            case "escape":
                modal.classList.remove("open");
                break;
        }
    });
}

// Set Theme manually from settings slide
function setTheme(theme) {
    if (theme === 'dark') {
        document.body.className = 'dark-theme';
        document.getElementById("themeToggle").innerHTML = `<i class="fa-solid fa-moon"></i>`;
    } else {
        document.body.className = 'light-theme';
        document.getElementById("themeToggle").innerHTML = `<i class="fa-solid fa-sun"></i>`;
    }
}

// Initialize Custom Interactive Elements inside mockups
function initializeInteractiveElements(slideId) {
    // Slide 2: Dynamic Jurusan dropdown
    if (slideId === 2) {
        updateJurusanOptions();
    }

    // Slide 3: Populate verification data based on login selections
    if (slideId === 3) {
        const nimLabel = document.getElementById("verify-nim");
        const jurusanLabel = document.getElementById("verify-jurusan");
        if (state.loginNim && nimLabel) {
            nimLabel.innerText = state.loginNim;
        }
        if (state.selectedJurusan && jurusanLabel) {
            jurusanLabel.innerText = `${state.selectedJenjang} - ${state.selectedJurusan}`;
        }
    }

    // Slide 25: Populate KTM digital data
    if (slideId === 25) {
        const nimLabel = document.getElementById("ktm-nim");
        const jurusanLabel = document.getElementById("ktm-jurusan");
        if (state.loginNim && nimLabel) {
            nimLabel.innerText = `NIM. ${state.loginNim}`;
        }
        if (state.selectedJurusan && jurusanLabel) {
            jurusanLabel.innerText = `${state.selectedJenjang} ${state.selectedJurusan}`;
        }
    }

    // Slide 4: OTP Autofocus behavior
    if (slideId === 4) {
        const otpInputs = document.querySelectorAll(".mock-otp-input");
        otpInputs.forEach((input, index) => {
            input.addEventListener("input", (e) => {
                if (e.target.value.length === 1 && index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                }
            });
        });
    }

    // Slide 14: Quiz Timer countdown
    if (slideId === 14) {
        clearInterval(window.quizTimerInterval);
        let min = 44;
        let sec = 52;
        window.quizTimerInterval = setInterval(() => {
            sec--;
            if (sec < 0) {
                sec = 59;
                min--;
            }
            if (min <= 0 && sec <= 0) {
                clearInterval(window.quizTimerInterval);
            }
            const timeStr = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
            const timerEl = document.getElementById("quiz-timer");
            if (timerEl) timerEl.innerText = timeStr;
        }, 1000);
    }
}

/* ==========================================================================
   SIMULATORS & INTERACTIVITY CODE (Triggers from buttons inside mockups)
   ========================================================================== */

// Database Jurusan IT PLN
const jurusanData = {
    s1: [
        "Teknik Informatika",
        "Sistem Informasi",
        "Teknik Elektro",
        "Teknik Tenaga Listrik",
        "Teknik Sistem Energi",
        "Teknik Mesin",
        "Teknik Sipil",
        "Teknik Industri",
        "Teknik Lingkungan",
        "Bisnis Energi",
        "Geografi"
    ],
    d3: [
        "Teknologi Listrik",
        "Teknik Mesin"
    ],
    s2: [
        "Teknik Elektro",
        "Teknik Sipil",
        "Teknik Mesin",
        "Ilmu Komputer",
        "PSPPI (Program Profesi Insinyur)"
    ]
};

// Update Dropdown Jurusan secara Dinamis berdasarkan Jenjang
function updateJurusanOptions() {
    const jenjangSelect = document.getElementById("login-jenjang");
    const jurusanSelect = document.getElementById("login-jurusan");
    if (!jenjangSelect || !jurusanSelect) return;

    const selectedJenjang = jenjangSelect.value;
    const options = jurusanData[selectedJenjang] || [];

    jurusanSelect.innerHTML = "";
    options.forEach(jurusan => {
        const opt = document.createElement("option");
        opt.value = jurusan;
        opt.innerText = jurusan;
        jurusanSelect.appendChild(opt);
    });
}

// Slide 2: Login
function simulateLogin() {
    const nimVal = document.getElementById("login-nim").value.trim();
    if (!nimVal) {
        alert("Masukkan NIM untuk mensimulasikan login SSO!");
        return;
    }
    
    // Simpan pilihan ke state global untuk dirender di slide verifikasi & KTM
    const jenjangSelect = document.getElementById("login-jenjang");
    const jurusanSelect = document.getElementById("login-jurusan");
    state.selectedJenjang = jenjangSelect ? jenjangSelect.options[jenjangSelect.selectedIndex].text : "Program S1";
    state.selectedJurusan = jurusanSelect ? jurusanSelect.value : "Teknik Informatika";
    state.loginNim = nimVal;
    
    nextSlide(); // Auto navigate to slide 3
}

// Slide 4: MFA Verification
function simulateMFA() {
    const otp5 = document.getElementById("otp-5").value;
    const otp6 = document.getElementById("otp-6").value;
    if (!otp5 || !otp6) {
        alert("Lengkapi 6 digit kode OTP (misal masukkan angka '0' dan '5' di sisa kolom)");
        return;
    }
    nextSlide(); // Onboard welcome
}

// Slide 13: File Upload Simulator
let uploadedFile = null;
function simulateFileUpload() {
    const text = document.getElementById("upload-status-text");
    const drop = document.getElementById("drop-zone");
    
    text.innerText = "Mengunggah Berkas... (82%)";
    drop.style.borderColor = "var(--primary)";
    
    setTimeout(() => {
        text.innerHTML = `<span style="color:var(--success);"><i class="fa-solid fa-file-pdf"></i> Mockup_HCI_Nayla.pdf (4.2 MB) Berhasil Diunggah!</span>`;
        drop.style.borderColor = "var(--success)";
        uploadedFile = "Mockup_HCI_Nayla.pdf";
    }, 1200);
}

function submitAssignment() {
    if (!uploadedFile) {
        alert("Silakan unggah berkas tugas terlebih dahulu dengan mengeklik area seret file!");
        return;
    }
    const badge = document.getElementById("task-status-badge");
    badge.innerText = "Sudah Dikumpulkan";
    badge.style.backgroundColor = "rgba(16, 185, 129, 0.15)";
    badge.style.color = "var(--success)";
    alert("Tugas IMK Anda berhasil dikirim ke server PDDikti Kampus ksatria.space!");
}

// Slide 14: Quiz Option selector
function selectQuizOpt(element) {
    const opts = document.querySelectorAll(".mock-quiz-opt");
    opts.forEach(opt => opt.classList.remove("selected"));
    element.classList.add("selected");
}

// Slide 16: QR Scan Simulator
function simulateQRScan() {
    const card = document.getElementById("qr-card");
    card.innerHTML = `
        <div style="text-align:center; padding:30px 10px;">
            <i class="fa-solid fa-circle-check" style="font-size:4rem; color:var(--success); margin-bottom:15px; display:block;"></i>
            <h3 style="font-weight:800; font-size:1.1rem; color:var(--success);">Presensi Sukses!</h3>
            <p style="font-size:0.75rem; color:var(--text-muted); margin-top:8px;">Presensi perkuliahan IMK Kelas A tanggal ${new Date().toLocaleDateString('id-ID')} terekam di sistem pada pukul ${new Date().toLocaleTimeString('id-ID')}.</p>
        </div>
        <button class="mock-btn-primary" style="background-color:var(--primary);" onclick="goToSlide(6)">Kembali ke Beranda</button>
    `;
}

// Slide 17: Chat Hub messaging
function sendSimulatedChat() {
    const input = document.getElementById("chat-input-field");
    const val = input.value.trim();
    if (!val) return;

    appendChatBubble("Anda", val, "sent");
    input.value = "";

    // Decrease unread count badge in sidebar
    const badge = document.getElementById("chat-count-badge");
    if (badge) {
        let count = parseInt(badge.innerText);
        if (count > 0) {
            badge.innerText = count - 1;
            if (count - 1 === 0) badge.style.display = "none";
        }
    }

    // Auto-respond from Rian after 1.5 seconds
    setTimeout(() => {
        appendChatBubble("Rian Pratama", "Siap Nayla, nanti kabari ya kalau presentasinya sudah diunggah ke Pustaka Berkas ksatria.space.", "");
    }, 1500);
}

function handleChatKey(event) {
    if (event.key === "Enter") {
        sendSimulatedChat();
    }
}

function appendChatBubble(sender, text, type) {
    const scroller = document.getElementById("chat-scroller");
    if (!scroller) return;

    const div = document.createElement("div");
    div.className = `mock-chat-bubble-wrapper ${type}`;
    
    const time = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    
    if (type === "sent") {
        div.innerHTML = `
            <div>
                <div class="mock-chat-bubble">${text}</div>
                <span class="mock-chat-time">Anda &bull; ${time}</span>
            </div>
        `;
    } else {
        div.innerHTML = `
            <div class="mock-feed-avatar" style="width:24px; height:24px; font-size:0.6rem;">RP</div>
            <div>
                <div class="mock-chat-bubble">${text}</div>
                <span class="mock-chat-time">${sender} &bull; ${time}</span>
            </div>
        `;
    }
    
    scroller.appendChild(div);
    scroller.scrollTop = scroller.scrollHeight; // Auto scroll down
}

// Slide 20: Pre-join Lobby toggles
let isCameraActive = false;
let isMicActive = false;
let isBgBlurred = false;

function toggleLobbyMic() {
    isMicActive = !isMicActive;
    const btn = document.getElementById("lobby-mic-btn");
    btn.className = `mock-camera-btn ${isMicActive ? '' : 'muted'}`;
    btn.innerHTML = isMicActive ? `<i class="fa-solid fa-microphone"></i>` : `<i class="fa-solid fa-microphone-slash"></i>`;
}

function toggleLobbyVideo() {
    isCameraActive = !isCameraActive;
    const btn = document.getElementById("lobby-video-btn");
    const avatar = document.getElementById("lobby-avatar");
    const feed = document.getElementById("lobby-camera-feed");

    btn.className = `mock-camera-btn ${isCameraActive ? '' : 'muted'}`;
    btn.innerHTML = isCameraActive ? `<i class="fa-solid fa-video"></i>` : `<i class="fa-solid fa-video-slash"></i>`;

    if (isCameraActive) {
        avatar.style.display = "none";
        feed.style.display = "block";
    } else {
        avatar.style.display = "flex";
        feed.style.display = "none";
    }
}

function toggleBackgroundBlur() {
    isBgBlurred = !isBgBlurred;
    const feed = document.getElementById("lobby-camera-feed");
    if (feed) {
        if (isBgBlurred) feed.classList.add("blur");
        else feed.classList.remove("blur");
    }
}

// Slide 21: Live Meeting Screen Toggles
function toggleMeetMic() {
    const btn = document.getElementById("meet-mic");
    btn.classList.toggle("muted");
    btn.innerHTML = btn.classList.contains("muted") ? `<i class="fa-solid fa-microphone-slash" style="color:var(--danger)"></i>` : `<i class="fa-solid fa-microphone"></i>`;
}

function toggleMeetVideo() {
    const btn = document.getElementById("meet-video");
    btn.classList.toggle("muted");
    btn.innerHTML = btn.classList.contains("muted") ? `<i class="fa-solid fa-video-slash" style="color:var(--danger)"></i>` : `<i class="fa-solid fa-video"></i>`;
}

function toggleMeetHand() {
    const btn = document.getElementById("meet-hand");
    btn.classList.toggle("active-hand");
    const isRaised = btn.classList.contains("active-hand");
    
    btn.style.color = isRaised ? "var(--warning)" : "";
    
    const myNameLabel = document.getElementById("meeting-my-name");
    if (myNameLabel) {
        myNameLabel.innerHTML = isRaised ? `<i class="fa-solid fa-hand" style="color:var(--warning)"></i> Nayla Farah Syifa` : `Nayla Farah Syifa`;
    }
}

// Slide 22: Add Sticky note to whiteboard
function addStickyNote() {
    const canvas = document.getElementById("whiteboard-canvas");
    if (!canvas) return;

    const text = prompt("Ketik teks untuk Sticky Note baru:");
    if (!text) return;

    const div = document.createElement("div");
    div.className = "mock-widget";
    
    // Generate random position
    const leftPos = Math.floor(Math.random() * 150) + 50;
    const topPos = Math.floor(Math.random() * 120) + 40;

    div.setAttribute("style", `position:absolute; left:${leftPos}px; top:${topPos}px; width:120px; background-color:#bbf7d0; border:1px solid #86efac; padding:8px; box-shadow:0 4px 6px rgba(0,0,0,0.05); color:#0f172a; border-radius:0; cursor:pointer;`);
    div.innerHTML = `
        <span style="font-size:0.6rem; font-weight:700; display:block;">Anda:</span>
        <span style="font-size:0.65rem;">${text}</span>
    `;
    div.onclick = () => {
        if(confirm("Hapus stiker ini?")) div.remove();
    };

    canvas.appendChild(div);
}

// Slide 24: Move Kanban Cards
function moveKanbanCard(element, targetColId) {
    const col = document.getElementById(targetColId);
    if (!col) return;
    
    // Smoothly append element to target column
    col.appendChild(element);
    
    // Adjust badges count
    document.querySelectorAll(".mock-kanban-col").forEach(column => {
        const count = column.querySelectorAll(".mock-kanban-card").length;
        const badge = column.querySelector(".mock-task-tag");
        if (badge) badge.innerText = count;
    });
}

function addKanbanTask() {
    const title = prompt("Ketik judul tugas baru:");
    if (!title) return;

    const col = document.getElementById("col-todo");
    const div = document.createElement("div");
    div.className = "mock-kanban-card";
    div.onclick = () => moveKanbanCard(div, 'col-progress');
    div.innerHTML = `
        <span class="mock-kanban-card-title">${title}</span>
        <div class="mock-kanban-card-meta"><span>Deadline: Baru</span><span style="background-color:var(--primary-glow); color:var(--primary); padding:1px 4px; border-radius:3px;">Anda</span></div>
    `;

    col.appendChild(div);
    
    // Update badge count
    const count = col.querySelectorAll(".mock-kanban-card").length;
    col.querySelector(".mock-task-tag").innerText = count;
}

// Slide 26: SKS update in KRS
function updateKrsSks(checkbox, sks) {
    const totalEl = document.getElementById("krs-sks-total");
    if (!totalEl) return;

    let currentSks = parseInt(totalEl.innerText);
    if (checkbox.checked) {
        currentSks += sks;
    } else {
        currentSks -= sks;
    }
    
    if (currentSks > 24) {
        alert("SKS melebihi kuota 24 SKS! Pilihan otomatis dibatalkan.");
        checkbox.checked = false;
        return;
    }

    totalEl.innerText = currentSks;
}

// Slide 30: Copilot chatbot simulator
function sendSimulatedCopilot() {
    const input = document.getElementById("copilot-input-field");
    const val = input.value.trim();
    if (!val) return;

    appendCopilotBubble("Anda", val, "sent");
    input.value = "";

    // Generate intelligent AI responses based on inputs
    setTimeout(() => {
        let aiMsg = "Maaf, saya tidak mengerti maksud Anda. Tanyakan tentang jadwal kuliah, tugas, atau transkrip nilai Anda.";
        
        const text = val.toLowerCase();
        if (text.includes("jadwal") || text.includes("hari ini") || text.includes("kelas")) {
            aiMsg = "Agenda Anda hari ini (Senin):<br>1. <b>Interaksi Manusia & Komputer (08:00 - 10:30)</b> - Ruang: 302 \& Online.<br>Semua tugas terlampir sudah aman.";
        } else if (text.includes("tugas") || text.includes("deadline") || text.includes("tenggat")) {
            aiMsg = "Anda memiliki 1 tugas penting yang mendekati tenggat waktu:<br> * <b>Merancang Mock-up IMK</b> (Mata Kuliah: IMK). Deadline besok jam 23:59 WIB. Berkas Anda belum diunggah.";
        } else if (text.includes("nilai") || text.includes("uts") || text.includes("ipk")) {
            aiMsg = "Indeks Prestasi Kumulatif (IPK) Anda saat ini adalah <b>3.82</b>. Nilai UTS IMK Anda adalah <b>A (92)</b>.";
        } else if (text.includes("halo") || text.includes("hi") || text.includes("pagi")) {
            aiMsg = "Halo Ksatria Nayla! Ada yang bisa saya bantu terkait kebutuhan akademik ksatria.space Anda hari ini?";
        }
        
        appendCopilotBubble("Copilot", aiMsg, "");
    }, 1000);
}

function handleCopilotKey(event) {
    if (event.key === "Enter") {
        sendSimulatedCopilot();
    }
}

function appendCopilotBubble(sender, text, type) {
    const scroller = document.getElementById("copilot-scroller");
    if (!scroller) return;

    const div = document.createElement("div");
    div.className = `mock-chat-bubble-wrapper ${type}`;
    
    if (type === "sent") {
        div.innerHTML = `
            <div>
                <div class="mock-chat-bubble">${text}</div>
                <span class="mock-chat-time">Anda &bull; Sekarang</span>
            </div>
        `;
    } else {
        div.innerHTML = `
            <div class="mock-feed-avatar" style="background:linear-gradient(135deg, var(--primary), var(--secondary)); color:#ffffff; width:24px; height:24px; font-size:0.6rem;"><i class="fa-solid fa-robot"></i></div>
            <div>
                <div class="mock-chat-bubble" style="background-color:rgba(59,130,246,0.05); border-color:var(--primary-glow);">${text}</div>
                <span class="mock-chat-time">Copilot &bull; Sekarang</span>
            </div>
        `;
    }
    
    scroller.appendChild(div);
    scroller.scrollTop = scroller.scrollHeight; // Auto scroll down
}


