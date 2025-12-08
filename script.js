// ===========================
// DATA STORAGE
// ===========================
let prestasiData = {
    'Prestasi': {jan:1, feb:25, mar:16, apr:10, mei:8, jun:4, jul:10, ags:20, sept:29, okt:7, nov:0, des:0, target:110},
    'Kota': {jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, target:0},
    'Provinsi': {jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, target:0},
    'Nasional': {jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, target:0},
    'Internasional': {jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, target:0},
    'O-SAE': {jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, target:0},
    'Informasi Lomba': {jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, target:0},
    'Dispensasi Lomba': {jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, target:0},
    'Portofolio Prestasi Siswa': {jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:297, des:0, target:1452},
    'Ekskul Kehadiran': {jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, target:0},
    'Ekskul Prestasi': {jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, target:0}
};

let ekskulData = [];

// ===========================
// AUTHENTICATION
// ===========================
const credentials = {
    username: 'admin',
    password: 'admin123'
};

function checkLoginStatus() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
    const loginModal = document.getElementById('login-modal');
    const adminContent = document.getElementById('admin-content');
    
    if (isLoggedIn) {
        if (loginModal) loginModal.style.display = 'none';
        if (adminContent) adminContent.style.display = 'block';
        renderAdminData();
    } else {
        if (loginModal) loginModal.style.display = 'block';
        if (adminContent) adminContent.style.display = 'none';
    }
}

function handleLogin() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const errorDiv = document.getElementById('login-error');
    const form = document.getElementById('login-form');

    if (username === credentials.username && password === credentials.password) {
        sessionStorage.setItem('isLoggedIn', 'true');
        document.getElementById('login-modal').style.display = 'none';
        document.getElementById('admin-content').style.display = 'block';
        showNotification('Login berhasil! Selamat datang Admin', 'success');
        renderAdminData();
    } else {
        errorDiv.textContent = '❌ Username atau password salah!';
        errorDiv.classList.remove('hidden');
        form.classList.add('shake');
        setTimeout(() => form.classList.remove('shake'), 500);
    }
}

function handleLogout() {
    if (confirm('Yakin ingin logout?')) {
        sessionStorage.removeItem('isLoggedIn');
        showNotification('Logout berhasil', 'info');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

// Handle Enter key on login
document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.getElementById('login-password');
    const usernameInput = document.getElementById('login-username');
    
    if (passwordInput) {
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') handleLogin();
        });
    }
    
    if (usernameInput) {
        usernameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') handleLogin();
        });
    }
});

// ===========================
// NOTIFICATION SYSTEM
// ===========================
function showNotification(message, type = 'success') {
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500'
    };
    
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-6 ${colors[type]} text-white px-6 py-4 rounded-lg shadow-lg z-50 notification`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        notification.style.transition = 'all 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===========================
// STATISTICS
// ===========================
function updateStats() {
    let totalPrestasi = 0;
    Object.keys(prestasiData['Prestasi']).forEach(key => {
        if (key !== 'target') {
            totalPrestasi += prestasiData['Prestasi'][key];
        }
    });
    
    let totalPortofolio = prestasiData['Portofolio Prestasi Siswa'].nov;
    
    const totalPrestasiEl = document.getElementById('total-prestasi');
    const totalPortofolioEl = document.getElementById('total-portofolio');
    const totalEkskulEl = document.getElementById('total-ekskul');
    const summaryTotalEl = document.getElementById('summary-total');
    const ekskulCountEl = document.getElementById('ekskul-count');
    
    if (totalPrestasiEl) totalPrestasiEl.textContent = totalPrestasi;
    if (totalPortofolioEl) totalPortofolioEl.textContent = totalPortofolio;
    if (totalEkskulEl) totalEkskulEl.textContent = ekskulData.length;
    if (summaryTotalEl) summaryTotalEl.textContent = totalPrestasi;
    if (ekskulCountEl) ekskulCountEl.textContent = ekskulData.length;
}

// ===========================
// PRESTASI FUNCTIONS
// ===========================
function renderPrestasiTable() {
    const tbody = document.getElementById('prestasi-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    Object.keys(prestasiData).forEach(kategori => {
        const data = prestasiData[kategori];
        const total = data.jan + data.feb + data.mar + data.apr + data.mei + data.jun + 
                     data.jul + data.ags + data.sept + data.okt + data.nov + data.des;
        
        const row = document.createElement('tr');
        row.className = 'border-b hover:bg-gray-50';
        row.innerHTML = `
            <td class="px-6 py-4 font-semibold">${kategori}</td>
            <td class="px-4 py-4 text-center">${data.jan || '-'}</td>
            <td class="px-4 py-4 text-center">${data.feb || '-'}</td>
            <td class="px-4 py-4 text-center">${data.mar || '-'}</td>
            <td class="px-4 py-4 text-center">${data.apr || '-'}</td>
            <td class="px-4 py-4 text-center">${data.mei || '-'}</td>
            <td class="px-4 py-4 text-center">${data.jun || '-'}</td>
            <td class="px-4 py-4 text-center">${data.jul || '-'}</td>
            <td class="px-4 py-4 text-center">${data.ags || '-'}</td>
            <td class="px-4 py-4 text-center">${data.sept || '-'}</td>
            <td class="px-4 py-4 text-center">${data.okt || '-'}</td>
            <td class="px-4 py-4 text-center">${data.nov || '-'}</td>
            <td class="px-4 py-4 text-center">${data.des || '-'}</td>
            <td class="px-6 py-4 text-center font-bold text-indigo-600">${total}</td>
            <td class="px-6 py-4 text-center font-bold text-gray-600">${data.target}</td>
        `;
        tbody.appendChild(row);
    });
    
    updateStats();
}

function addPrestasi() {
    const kategori = document.getElementById('kategori').value;
    const bulan = document.getElementById('bulan').value;
    const jumlah = parseInt(document.getElementById('jumlah').value) || 0;
    
    if (prestasiData[kategori]) {
        prestasiData[kategori][bulan] = jumlah;
        showNotification('Data prestasi berhasil ditambahkan!', 'success');
        renderAdminData();
        updateStats();
        document.getElementById('kategori').selectedIndex = 0;
        document.getElementById('bulan').selectedIndex = 0;
        document.getElementById('jumlah').value = '';
    }
}

function editKategori(kategori) {
    const target = prompt(`Masukkan target baru untuk ${kategori}:`, prestasiData[kategori].target);
    if (target !== null) {
        prestasiData[kategori].target = parseInt(target) || 0;
        renderAdminData();
        showNotification('Target berhasil diubah!', 'success');
    }
}

function deleteKategori(kategori) {
    if (confirm(`Yakin ingin menghapus semua data ${kategori}?`)) {
        prestasiData[kategori] = {jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, target:0};
        renderAdminData();
        updateStats();
        showNotification('Data berhasil dihapus!', 'success');
    }
}

// ===========================
// EKSTRAKURIKULER FUNCTIONS
// ===========================
function renderEkskulList() {
    const list = document.getElementById('ekskul-list');
    const emptyState = document.getElementById('ekskul-empty');
    
    if (!list) return;
    
    list.innerHTML = '';
    
    if (ekskulData.length === 0) {
        if (emptyState) {
            emptyState.classList.remove('hidden');
            list.classList.add('hidden');
        }
        return;
    }
    
    if (emptyState) {
        emptyState.classList.add('hidden');
        list.classList.remove('hidden');
    }
    
    ekskulData.forEach((ekskul, index) => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition fade-in';
        card.innerHTML = `
            <h3 class="text-xl font-bold text-indigo-600 mb-2">${ekskul.nama}</h3>
            <p class="text-gray-600 mb-2"><strong>Pembina:</strong> ${ekskul.pembina}</p>
            <p class="text-gray-700">${ekskul.deskripsi}</p>
        `;
        list.appendChild(card);
    });
    
    updateStats();
}

function addEkskul() {
    const nama = document.getElementById('ekskul-nama').value;
    const pembina = document.getElementById('ekskul-pembina').value;
    const deskripsi = document.getElementById('ekskul-deskripsi').value;
    
    if (nama && pembina) {
        ekskulData.push({ nama, pembina, deskripsi });
        showNotification('Ekstrakurikuler berhasil ditambahkan!', 'success');
        document.getElementById('ekskul-nama').value = '';
        document.getElementById('ekskul-pembina').value = '';
        document.getElementById('ekskul-deskripsi').value = '';
        renderAdminEkskul();
        updateStats();
    } else {
        showNotification('Mohon isi nama dan pembina!', 'error');
    }
}

function deleteEkskul(index) {
    if (confirm('Yakin ingin menghapus ekstrakurikuler ini?')) {
        ekskulData.splice(index, 1);
        renderAdminEkskul();
        updateStats();
        showNotification('Ekstrakurikuler berhasil dihapus!', 'success');
    }
}

function renderAdminEkskul() {
    const list = document.getElementById('admin-ekskul-list');
    if (!list) return;
    
    list.innerHTML = '';
    
    if (ekskulData.length === 0) {
        list.innerHTML = '<div class="col-span-full text-center text-gray-500 py-12 bg-white rounded-xl">Belum ada data ekstrakurikuler</div>';
        return;
    }
    
    ekskulData.forEach((ekskul, index) => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-xl shadow-lg p-6';
        card.innerHTML = `
            <h3 class="text-xl font-bold mb-2">${ekskul.nama}</h3>
            <p class="text-gray-600 mb-2"><strong>Pembina:</strong> ${ekskul.pembina}</p>
            <p class="text-gray-700 mb-4">${ekskul.deskripsi}</p>
            <button onclick="deleteEkskul(${index})" class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">Hapus</button>
        `;
        list.appendChild(card);
    });
}

// ===========================
// ADMIN FUNCTIONS
// ===========================
function renderAdminData() {
    const list = document.getElementById('admin-prestasi-list');
    if (!list) return;
    
    list.innerHTML = '';
    
    Object.keys(prestasiData).forEach(kategori => {
        const data = prestasiData[kategori];
        const total = data.jan + data.feb + data.mar + data.apr + data.mei + data.jun + 
                     data.jul + data.ags + data.sept + data.okt + data.nov + data.des;
        
        const row = document.createElement('tr');
        row.className = 'border-b hover:bg-gray-50';
        row.innerHTML = `
            <td class="px-6 py-3">${kategori}</td>
            <td class="px-4 py-3 text-center font-bold">${total}</td>
            <td class="px-4 py-3 text-center">${data.target}</td>
            <td class="px-4 py-3 text-center">
                <button onclick="editKategori('${kategori}')" class="text-blue-600 hover:text-blue-800 mr-2 font-semibold">Edit</button>
                <button onclick="deleteKategori('${kategori}')" class="text-red-600 hover:text-red-800 font-semibold">Hapus</button>
            </td>
        `;
        list.appendChild(row);
    });
    
    renderAdminEkskul();
}

function showAdminTab(tab) {
    document.querySelectorAll('.admin-content-tab').forEach(c => c.classList.add('hidden'));
    document.getElementById('admin-' + tab).classList.remove('hidden');
    
    document.querySelectorAll('.admin-tab').forEach(t => {
        t.classList.remove('text-indigo-600', 'border-indigo-600');
        t.classList.add('text-gray-600', 'border-transparent');
    });
    
    const activeTab = document.getElementById('tab-' + tab);
    if (activeTab) {
        activeTab.classList.add('text-indigo-600', 'border-b-2', 'border-indigo-600');
        activeTab.classList.remove('text-gray-600', 'border-transparent');
    }
}

// ===========================
// INITIALIZE
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    updateStats();
});