// script.js

function loadData() {
  let data = [
    { no:1, kategori:"Prestasi", jan:1, feb:25, mar:16, apr:10, mei:8, jun:4, jul:10, ags:20, sept:29, okt:7, nov:0, des:0, status:'✅', total:104, target:110 },
    { no:2, kategori:"Kota", jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, status:'✅', total:0, target:0 },
    { no:3, kategori:"Provinsi", jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, status:'✅', total:0, target:0 },
    { no:4, kategori:"Nasional", jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, status:'✅', total:0, target:0 },
    { no:5, kategori:"Internasional", jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, status:'✅', total:0, target:0 },
    { no:6, kategori:"O-SAE", jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, status:'✅', total:0, target:0 },
    { no:7, kategori:"Informasi Lomba", jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, status:'✅', total:0, target:0 },
    { no:8, kategori:"Dispensasi Lomba", jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, status:'✅', total:0, target:0 },
    { no:9, kategori:"Portofolio Prestasi Siswa", jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:297, des:0, status:'✅', total:297, target:1452 },
    { no:10, kategori:"Ekskul Kehadiran", jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, status:'✅', total:0, target:0 },
    { no:11, kategori:"Ekskul Prestasi", jan:0, feb:0, mar:0, apr:0, mei:0, jun:0, jul:0, ags:0, sept:0, okt:0, nov:0, des:0, status:'✅', total:0, target:0 }
  ];

  const saved = localStorage.getItem('prestasiData');
  if (saved) data = JSON.parse(saved);
  return data;
}

function renderTableOnDashboard() {
  const data = loadData();
  const tbody = document.getElementById('dataTbody');
  tbody.innerHTML = '';

  data.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td class="px-2 py-1 text-sm">${item.no}</td>
      <td class="px-2 py-1 text-sm font-medium">${item.kategori}</td>
      <td class="px-2 py-1 text-sm text-center">${item.jan}</td>
      <td class="px-2 py-1 text-sm text-center">${item.feb}</td>
      <td class="px-2 py-1 text-sm text-center">${item.mar}</td>
      <td class="px-2 py-1 text-sm text-center">${item.apr}</td>
      <td class="px-2 py-1 text-sm text-center">${item.mei}</td>
      <td class="px-2 py-1 text-sm text-center">${item.jun}</td>
      <td class="px-2 py-1 text-sm text-center">${item.jul}</td>
      <td class="px-2 py-1 text-sm text-center">${item.ags}</td>
      <td class="px-2 py-1 text-sm text-center">${item.sept}</td>
      <td class="px-2 py-1 text-sm text-center">${item.okt}</td>
      <td class="px-2 py-1 text-sm text-center">${item.nov}</td>
      <td class="px-2 py-1 text-sm text-center">${item.des}</td>
      <td class="px-2 py-1 text-sm text-center status-cell" data-status="${item.status}"></td>
      <td class="px-2 py-1 text-sm font-bold text-center">${item.total}</td>
      <td class="px-2 py-1 text-sm text-center">${item.target}</td>
    `;
    tbody.appendChild(row);
  });

  const prestasi = data[0];
  document.getElementById('totalPrestasi').textContent = prestasi.total;
  document.getElementById('target').textContent = prestasi.target;
  document.getElementById('portofolio').textContent = data[8].total;

  showNotification(prestasi.total, prestasi.target);
}

function showNotification(capaian, target) {
  const notif = document.getElementById('notification');
  const text = document.getElementById('notif-text');

  if (target > 0) {
    const pct = (capaian / target) * 100;
    if (pct >= 90 && pct < 100) {
      text.innerHTML = `Target hampir tercapai! Anda telah mencapai <strong>${pct.toFixed(1)}%</strong> dari target ${target}.`;
      notif.classList.remove('hidden');
    } else if (pct >= 100) {
      text.innerHTML = `🎯 Selamat! Target prestasi <strong>tercapai</strong>! Capaian: ${capaian} dari ${target}.`;
      notif.className = 'max-w-7xl mx-auto px-6 py-3 bg-green-100 text-green-800 rounded-lg shadow-md flex items-center justify-between';
      notif.classList.remove('hidden');
    } else {
      notif.classList.add('hidden');
    }
  }
}

function initCharts() {
  const data = loadData()[0];
  const labels = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sept','Okt','Nov','Des'];
  const values = [data.jan,data.feb,data.mar,data.apr,data.mei,data.jun,data.jul,data.ags,data.sept,data.okt,data.nov,data.des];

  new Chart(document.getElementById('monthlyChart'), {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Jumlah Prestasi',
        data: values,
        backgroundColor: 'rgba(59, 130, 246, 0.6)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true, ticks: { stepSize: 5 } } }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderTableOnDashboard();
  initCharts();
});