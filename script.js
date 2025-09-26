document.addEventListener('DOMContentLoaded', function () {
    // ===============================================
    // Logika Sidebar Toggle & Overlay (Berlaku untuk semua halaman)
    // ===============================================
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const overlay = document.querySelector('.sidebar-overlay');

    const toggleSidebar = () => {
        document.body.classList.toggle('sidebar-toggled');
    };

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }
    if (overlay) {
        overlay.addEventListener('click', toggleSidebar);
    }

    // ===============================================
    // FUNGSI UNTUK HALAMAN DASHBOARD (index.html)
    // ===============================================
    const trenSetoranCanvas = document.getElementById('trenSetoranChart');
    if (trenSetoranCanvas) {
        // Grafik Tren Setoran Sampah
        new Chart(trenSetoranCanvas, {
            type: 'line',
            data: {
                labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'],
                datasets: [{
                    label: 'Sampah Masuk (Kg)',
                    data: [65, 59, 80, 81, 56, 95, 120],
                    fill: true,
                    borderColor: '#27ae60',
                    backgroundColor: 'rgba(39, 174, 96, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { y: { beginAtZero: true } }
            }
        });

        // Grafik Komposisi Sampah
        const komposisiSampahCanvas = document.getElementById('komposisiSampahChart');
        new Chart(komposisiSampahCanvas, {
            type: 'doughnut',
            data: {
                labels: ['Plastik', 'Kertas', 'Logam', 'Lainnya'],
                datasets: [{
                    label: 'Komposisi (Kg)',
                    data: [300, 50, 100, 80],
                    backgroundColor: ['#3498db', '#2ecc71', '#95a5a6', '#f1c40f']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
    // ===============================================
    // FUNGSI UNTUK HALAMAN NASABAH (nasabah.html) - DENGAN FUNGSI RIWAYAT
    // ===============================================
    if (document.getElementById('nasabah-list')) {
        let nasabahData = [
            { id: 1, name: 'Budi Santoso', phone: '08123456789', address: 'Jl. Merdeka 1', saldo: 150000, totalSampah: 75.5, riwayat: [{tgl: '05-08-2025', jenis: 'Setor', nilai: 25000}, {tgl: '01-08-2025', jenis: 'Setor', nilai: 30000}] },
            { id: 2, name: 'Citra Lestari', phone: '08567890123', address: 'Jl. Pahlawan 2', saldo: 250000, totalSampah: 120.2, riwayat: [{tgl: '06-08-2025', jenis: 'Setor', nilai: 50000}, {tgl: '02-08-2025', jenis: 'Tarik', nilai: 100000}] },
            { id: 3, name: 'Donny Kurniawan', phone: '08122345679', address: 'Jl. Sudirman 3', saldo: 85000, totalSampah: 40.0, riwayat: [{tgl: '03-08-2025', jenis: 'Setor', nilai: 15000}] },
            // ...data nasabah lainnya...
        ];

        const nasabahListContainer = document.getElementById('nasabah-list');
        const historyModal = new bootstrap.Modal(document.getElementById('historyModal'));

        function renderNasabah(data) {
            nasabahListContainer.innerHTML = '';
            data.forEach(nasabah => {
                const cardHTML = `
                    <div class="col-lg-4 col-md-6">
                        <div class="nasabah-card">
                            <div class="nasabah-card-body">
                                <img src="https://i.pravatar.cc/150?u=${nasabah.id}" alt="${nasabah.name}" class="nasabah-avatar">
                                <h5 class="nasabah-name">${nasabah.name}</h5>
                                <p class="nasabah-id">ID: NASABAH-00${nasabah.id}</p>
                                <div class="nasabah-stats">
                                    <div class="stat-item">
                                        <p>Total Saldo</p>
                                        <h5>Rp ${new Intl.NumberFormat('id-ID').format(nasabah.saldo)}</h5>
                                    </div>
                                    <div class="stat-item">
                                        <p>Total Sampah</p>
                                        <h5>${nasabah.totalSampah} Kg</h5>
                                    </div>
                                </div>
                            </div>
                            <div class="nasabah-card-footer">
                                <button class="btn btn-sm btn-outline-secondary btn-riwayat" data-id="${nasabah.id}">Riwayat</button>
                                <button class="btn btn-sm btn-outline-primary btn-edit-nasabah" data-id="${nasabah.id}">Edit</button>
                            </div>
                        </div>
                    </div>
                `;
                nasabahListContainer.innerHTML += cardHTML;
            });
        }
        
        // --- [KODE BARU] Event Listener untuk Tombol Riwayat & Edit ---
        nasabahListContainer.addEventListener('click', function(e) {
            const target = e.target;

            // Jika tombol Riwayat diklik
            if (target.classList.contains('btn-riwayat')) {
                const nasabahId = target.getAttribute('data-id');
                const nasabah = nasabahData.find(n => n.id == nasabahId);

                const modalBody = document.getElementById('historyModalBody');
                let riwayatHTML = `<p>Riwayat untuk <strong>${nasabah.name}</strong></p>`;
                riwayatHTML += `<table class="table table-sm table-striped"><thead><tr><th>Tanggal</th><th>Jenis</th><th>Nilai</th></tr></thead><tbody>`;
                
                nasabah.riwayat.forEach(item => {
                    const nilaiFormatted = `Rp ${new Intl.NumberFormat('id-ID').format(item.nilai)}`;
                    const jenisBadge = item.jenis === 'Setor' ? 'bg-success' : 'bg-warning';
                    riwayatHTML += `<tr><td>${item.tgl}</td><td><span class="badge ${jenisBadge}">${item.jenis}</span></td><td>${nilaiFormatted}</td></tr>`;
                });

                riwayatHTML += `</tbody></table>`;
                modalBody.innerHTML = riwayatHTML;
                historyModal.show();
            }

            // Jika tombol Edit diklik (logika dari sebelumnya)
            if (target.classList.contains('btn-edit-nasabah')) {
                // (Di sini bisa ditambahkan logika untuk memunculkan modal edit nasabah)
                alert('Fungsi Edit untuk Nasabah ID: ' + target.getAttribute('data-id'));
            }
        });
        
        // Initial Render
        renderNasabah(nasabahData);
    }
  
   // ===============================================
    // FUNGSI UNTUK HALAMAN SETORAN SAMPAH (setoran.html)
    // ===============================================
    if (document.getElementById('setoranTab')) {
        // --- Database & Data Dummy ---
        const hargaSampah = { "Botol Plastik": 2500, "Kardus": 1500, "Besi Tua": 4000, "Kaca": 1000, "Aluminium": 12000 };
        const nasabahData = { "Budi Santoso": "NASABAH-001", "Citra Lestari": "NASABAH-002", "Donny Kurniawan": "NASABAH-003" };
        let riwayatSetoranData = [
            { id: 'SETOR-250806012', namaNasabah: 'Budi Santoso', totalBerat: 5.5, totalNilai: 15000, waktu: '10:15:22' },
            { id: 'SETOR-250806011', namaNasabah: 'Citra Lestari', totalBerat: 12.2, totalNilai: 48000, waktu: '09:45:10' },
            { id: 'SETOR-250805034', namaNasabah: 'Donny Kurniawan', totalBerat: 8.0, totalNilai: 22500, waktu: '14:30:05' },
            { id: 'SETOR-250805033', namaNasabah: 'Adonia Vincent', totalBerat: 2.1, totalNilai: 8200, waktu: '11:05:45' },
            { id: 'SETOR-250805032', namaNasabah: 'Ratna Hariningsih', totalBerat: 22.5, totalNilai: 120000, waktu: '10:02:11' },
            { id: 'SETOR-250804102', namaNasabah: 'Eko Prasetyo', totalBerat: 3.5, totalNilai: 9500, waktu: '16:00:18' },
            { id: 'SETOR-250804101', namaNasabah: 'Budi Santoso', totalBerat: 7.8, totalNilai: 28000, waktu: '08:55:30' },
            { id: 'SETOR-250803050', namaNasabah: 'Citra Lestari', totalBerat: 15.0, totalNilai: 65000, waktu: '15:20:59' },
            { id: 'SETOR-250803049', namaNasabah: 'Fajar Nugroho', totalBerat: 4.2, totalNilai: 11000, waktu: '13:10:15' },
            { id: 'SETOR-250803048', namaNasabah: 'Gita Permata', totalBerat: 9.9, totalNilai: 35000, waktu: '09:12:00' },
            { id: 'SETOR-250802201', namaNasabah: 'Hendra Wijaya', totalBerat: 1.5, totalNilai: 5000, waktu: '11:30:45' },
            { id: 'SETOR-250802200', namaNasabah: 'Indah Sari', totalBerat: 11.3, totalNilai: 42000, waktu: '10:15:00' },
            { id: 'SETOR-250801150', namaNasabah: 'Joko Susilo', totalBerat: 30.1, totalNilai: 150000, waktu: '14:00:21' },
            { id: 'SETOR-250801149', namaNasabah: 'Kartika Dewi', totalBerat: 6.7, totalNilai: 18000, waktu: '13:05:33' },
            { id: 'SETOR-250801148', namaNasabah: 'Lia Amelia', totalBerat: 8.2, totalNilai: 24000, waktu: '09:25:02' },
            { id: 'SETOR-250730005', namaNasabah: 'Muhammad Iqbal', totalBerat: 18.5, totalNilai: 88000, waktu: '16:45:00' },
            { id: 'SETOR-250730004', namaNasabah: 'Nina Zatulini', totalBerat: 3.8, totalNilai: 10000, waktu: '11:11:11' },
            { id: 'SETOR-250729003', namaNasabah: 'Putri Ayu', totalBerat: 25.0, totalNilai: 135000, waktu: '10:50:10' },
            { id: 'SETOR-250728002', namaNasabah: 'Rahmat Hidayat', totalBerat: 13.1, totalNilai: 55000, waktu: '14:20:30' },
            { id: 'SETOR-250728001', namaNasabah: 'Siti Nurhaliza', totalBerat: 2.2, totalNilai: 6000, waktu: '09:00:01' }
        ];

        const itemListContainer = document.getElementById('item-sampah-list');
        const template = document.getElementById('item-sampah-template');
        const liveToastEl = document.getElementById('liveToast');
        const liveToast = new bootstrap.Toast(liveToastEl);
        
        // Inisialisasi Tabel Riwayat
        const riwayatTable = new DataTable('#riwayatSetoranTable', {
            data: riwayatSetoranData,
            columns: [
                { data: 'id' }, { data: 'namaNasabah' },
                { data: 'totalBerat', render: data => `${data.toFixed(2)} Kg` },
                { data: 'totalNilai', render: data => `Rp ${new Intl.NumberFormat('id-ID').format(data)}` },
                { data: 'waktu' }
            ],
            order: [[0, 'desc']] // Urutkan berdasarkan ID transaksi terbaru
        });

        function createNewItemRow() {
            const clone = template.content.cloneNode(true);
            const select = clone.querySelector('.item-kategori');
            Object.keys(hargaSampah).forEach(namaSampah => {
                const option = document.createElement('option');
                option.value = namaSampah;
                option.textContent = namaSampah;
                select.appendChild(option);
            });
            itemListContainer.appendChild(clone);
        }

        function calculateTotals() {
            let totalBerat = 0, totalNilai = 0;
            const summaryItems = document.getElementById('summary-items');
            summaryItems.innerHTML = '';
            document.querySelectorAll('.item-sampah-row').forEach(row => {
                const kategori = row.querySelector('.item-kategori').value;
                const berat = parseFloat(row.querySelector('.item-berat').value) || 0;
                if (hargaSampah[kategori] && berat > 0) {
                    const subtotal = hargaSampah[kategori] * berat;
                    row.querySelector('.item-subtotal').value = `Rp ${new Intl.NumberFormat('id-ID').format(subtotal)}`;
                    totalBerat += berat;
                    totalNilai += subtotal;
                    summaryItems.innerHTML += `<div class="summary-item"><span>${kategori} (${berat} Kg)</span><span>Rp ${new Intl.NumberFormat('id-ID').format(subtotal)}</span></div>`;
                } else { row.querySelector('.item-subtotal').value = 'Rp 0'; }
            });
            if (summaryItems.innerHTML === '') { summaryItems.innerHTML = '<p class="text-center text-muted">Belum ada item ditambahkan</p>'; }
            document.getElementById('summary-total-berat').textContent = `${totalBerat.toFixed(2)} Kg`;
            document.getElementById('summary-total-nilai').textContent = `Rp ${new Intl.NumberFormat('id-ID').format(totalNilai)}`;
        }
        
        function resetForm() {
            itemListContainer.innerHTML = '';
            createNewItemRow();
            document.getElementById('nasabah-search').value = '';
            calculateTotals();
             document.getElementById('summary-nama-nasabah').textContent = '-';
             document.getElementById('summary-id-nasabah').textContent = '';
        }

        document.getElementById('add-item-btn').addEventListener('click', createNewItemRow);
        itemListContainer.addEventListener('input', e => { if (e.target.classList.contains('item-kategori') || e.target.classList.contains('item-berat')) { calculateTotals(); } });
        itemListContainer.addEventListener('click', e => { if (e.target.closest('.btn-remove-item')) { e.target.closest('.item-sampah-row').remove(); calculateTotals(); } });
        document.getElementById('nasabah-search').addEventListener('input', e => { const nama = e.target.value, id = nasabahData[nama]; if (id) { document.getElementById('summary-nama-nasabah').textContent = nama; document.getElementById('summary-id-nasabah').textContent = `ID: ${id}`; } else { document.getElementById('summary-nama-nasabah').textContent = '-'; document.getElementById('summary-id-nasabah').textContent = ''; } });
        
        // Event Listener untuk Tombol Simpan Transaksi
        document.getElementById('btn-simpan-setoran').addEventListener('click', function() {
            const namaNasabah = document.getElementById('summary-nama-nasabah').textContent;
            const totalBeratText = document.getElementById('summary-total-berat').textContent;
            const totalNilaiText = document.getElementById('summary-total-nilai').textContent;

            if(namaNasabah === '-' || parseFloat(totalBeratText) === 0) {
                alert('Silakan pilih nasabah dan input item sampah terlebih dahulu.');
                return;
            }
            
            const newTransaction = {
                id: `SETOR-${Date.now().toString().slice(-6)}`,
                namaNasabah: namaNasabah,
                totalBerat: parseFloat(totalBeratText),
                totalNilai: parseFloat(totalNilaiText.replace(/[^0-9]/g, '')),
                waktu: new Date().toLocaleTimeString('id-ID')
            };
            
            // Tambahkan data ke tabel riwayat
            riwayatTable.row.add(newTransaction).draw();
            
            // Tampilkan notifikasi
            liveToastEl.querySelector('.toast-body').textContent = 'Transaksi berhasil disimpan!';
            liveToast.show();

            // Pindah ke tab riwayat
            const riwayatTab = new bootstrap.Tab(document.getElementById('riwayat-setoran-tab'));
            riwayatTab.show();

            // Reset form
            resetForm();
        });

        createNewItemRow(); // Tambahkan satu baris di awal
    }

    // ===============================================
    // FUNGSI UNTUK HALAMAN PENARIKAN SALDO (penarikan.html)
    // ===============================================
    if (document.getElementById('penarikanTab')) {
        const nasabahDataTarik = {
            "Budi Santoso": { id: "NASABAH-001", saldo: 150000 },
            "Citra Lestari": { id: "NASABAH-002", saldo: 250000 },
            "Donny Kurniawan": { id: "NASABAH-003", saldo: 85000 }
        };
        let riwayatTarikData = [
            { id: 'TARIK-001', namaNasabah: 'Adonia Vincent', jumlah: 50000, tanggal: '2025-08-05', petugas: 'Admin' },
            { id: 'TARIK-002', namaNasabah: 'Ratna Hariningsih', jumlah: 100000, tanggal: '2025-08-04', petugas: 'Admin' }
        ];

        const nasabahSearchInput = document.getElementById('nasabah-search-tarik');
        const jumlahPenarikanInput = document.getElementById('jumlah-penarikan');
        const validationMessage = document.getElementById('validation-message');
        const btnKonfirmasi = document.getElementById('btn-konfirmasi-tarik');
        let currentNasabah = null;

        const riwayatTarikTable = new DataTable('#riwayatTarikTable', {
            data: riwayatTarikData,
            columns: [
                { data: 'id' }, { data: 'namaNasabah' },
                { data: 'jumlah', render: data => `Rp ${new Intl.NumberFormat('id-ID').format(data)}`},
                { data: 'tanggal' }, { data: 'petugas' }
            ]
        });

        function updateSummary() {
            const jumlahTarik = parseFloat(jumlahPenarikanInput.value) || 0;
            const saldoTersedia = currentNasabah ? currentNasabah.saldo : 0;
            const sisaSaldo = saldoTersedia - jumlahTarik;

            document.getElementById('summary-nama').textContent = currentNasabah ? nasabahSearchInput.value : '-';
            document.getElementById('summary-saldo-tersedia').textContent = `Rp ${new Intl.NumberFormat('id-ID').format(saldoTersedia)}`;
            document.getElementById('summary-jumlah-ditarik').textContent = `Rp ${new Intl.NumberFormat('id-ID').format(jumlahTarik)}`;
            document.getElementById('summary-sisa-saldo').textContent = `Rp ${new Intl.NumberFormat('id-ID').format(sisaSaldo)}`;

            // Validasi
            if (jumlahTarik > saldoTersedia) {
                validationMessage.classList.remove('d-none');
                btnKonfirmasi.disabled = true;
            } else {
                validationMessage.classList.add('d-none');
                btnKonfirmasi.disabled = !currentNasabah || jumlahTarik <= 0;
            }
        }

        nasabahSearchInput.addEventListener('input', function() {
            const selectedName = this.value;
            currentNasabah = nasabahDataTarik[selectedName] || null;
            if (currentNasabah) {
                document.getElementById('form-input-penarikan').classList.remove('d-none');
            } else {
                document.getElementById('form-input-penarikan').classList.add('d-none');
            }
            jumlahPenarikanInput.value = '';
            updateSummary();
        });

        jumlahPenarikanInput.addEventListener('input', updateSummary);
        
        // Inisialisasi awal
        updateSummary();
    }

    // ===============================================
    // FUNGSI UNTUK HALAMAN DAFTAR HARGA SAMPAH (LENGKAP)
    // ===============================================
    if (document.getElementById('hargaSampahTable')) {
        let hargaData = [
            { id: 1, name: 'Botol Plastik PET (Bening)', category: 'Plastik', price: 2500, unit: 'Kg', status: 'Aktif' },
            { id: 2, name: 'Kardus Coklat', category: 'Kertas', price: 1500, unit: 'Kg', status: 'Aktif' },
            { id: 3, name: 'Kaleng Aluminium', category: 'Logam', price: 12000, unit: 'Kg', status: 'Aktif' },
            { id: 4, name: 'Koran Bekas', category: 'Kertas', price: 1200, unit: 'Kg', status: 'Tidak Aktif' },
            { id: 5, name: 'Botol Kaca', category: 'Kaca', price: 1000, unit: 'Kg', status: 'Aktif' }
        ];

        const hargaModal = new bootstrap.Modal(document.getElementById('hargaModal'));
        const confirmDeleteModal = new bootstrap.Modal(document.getElementById('confirmDeleteModal')); // Inisialisasi modal hapus
        let hargaToDeleteId = null; // Variabel untuk menyimpan ID yang akan dihapus

        const hargaSampahTable = new DataTable('#hargaSampahTable', {
            data: hargaData,
            columns: [
                { "data": null, "render": (data, type, row, meta) => meta.row + 1 },
                { "data": "name" },
                { "data": "category" },
                { "data": "price", "render": (data, type, row) => `${new Intl.NumberFormat('id-ID').format(data)} / ${row.unit}` },
                { "data": "status", "render": status => `<span class="badge ${status === 'Aktif' ? 'bg-success' : 'bg-secondary'}">${status}</span>` },
                // [PERBAIKAN] Menambahkan tombol Hapus
                { "data": "id", "render": id => `
                    <button class="btn btn-sm btn-warning btn-edit-harga me-1" data-id="${id}">Edit</button>
                    <button class="btn btn-sm btn-danger btn-delete-harga" data-id="${id}">Hapus</button>
                `, "orderable": false }
            ]
        });
        
        function refreshHargaTable() {
            hargaSampahTable.clear().rows.add(hargaData).draw();
        }

        $('#categoryFilterHarga').on('change', function() {
            hargaSampahTable.column(2).search(this.value).draw();
        });

        $('#addHargaBtn').on('click', function() {
            $('#hargaForm')[0].reset();
            $('#hargaId').val('');
            $('#hargaModalLabel').text('Tambah Harga Baru');
        });
        
        // --- [KODE BARU] Event Delegation untuk tombol Edit & Hapus ---
        $('#hargaSampahTable tbody').on('click', 'button', function() {
            const id = $(this).data('id');

            if ($(this).hasClass('btn-edit-harga')) {
                const data = hargaData.find(item => item.id == id);
                $('#hargaId').val(data.id);
                $('#hargaName').val(data.name);
                $('#hargaCategory').val(data.category);
                $('#hargaUnit').val(data.unit);
                $('#hargaPrice').val(data.price);
                $('#hargaStatus').val(data.status);
                $('#hargaModalLabel').text('Edit Harga');
                hargaModal.show();
            }

            if ($(this).hasClass('btn-delete-harga')) {
                hargaToDeleteId = id;
                confirmDeleteModal.show();
            }
        });
        
        // --- [KODE BARU] Event listener untuk konfirmasi hapus ---
        $('#confirmDeleteBtn').on('click', function() {
            hargaData = hargaData.filter(item => item.id != hargaToDeleteId);
            refreshHargaTable();
            confirmDeleteModal.hide();
            showToast('Data harga berhasil dihapus!');
        });
        
         $('#hargaForm').on('submit', function(e) {
            e.preventDefault();
            // (Logika simpan data ada di sini)
            showToast('Data harga berhasil disimpan!');
            hargaModal.hide();
        });
    }

    // ===============================================
    // FUNGSI UNTUK HALAMAN LAPORAN (laporan.html)
    // ===============================================
    if (document.getElementById('laporanTable')) {
        // --- Inisialisasi DateRangePicker ---
        var start = moment().subtract(29, 'days');
        var end = moment();
        function cb(start, end) {
            $('#reportrange span').html(start.format('D MMMM YYYY') + ' - ' + end.format('D MMMM YYYY'));
        }
        $('#reportrange').daterangepicker({ startDate: start, endDate: end, ranges: { 'Hari Ini': [moment(), moment()], 'Kemarin': [moment().subtract(1, 'days'), moment().subtract(1, 'days')], '7 Hari Terakhir': [moment().subtract(6, 'days'), moment()], '30 Hari Terakhir': [moment().subtract(29, 'days'), moment()], 'Bulan Ini': [moment().startOf('month'), moment().endOf('month')] } }, cb);
        cb(start, end);

        // --- Inisialisasi Grafik Keuangan ---
        const keuanganChartCtx = document.getElementById('keuanganChart');
        if (keuanganChartCtx) {
            new Chart(keuanganChartCtx, {
                type: 'line',
                data: {
                    labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'],
                    datasets: [
                        { label: 'Total Setoran', data: [2100000, 1800000, 2500000, 2100000], borderColor: '#27ae60', backgroundColor: 'rgba(39, 174, 96, 0.1)', fill: true, tension: 0.3 },
                        { label: 'Total Penarikan', data: [1500000, 1200000, 1900000, 1650000], borderColor: '#e74c3c', backgroundColor: 'rgba(231, 76, 60, 0.1)', fill: true, tension: 0.3 }
                    ]
                },
                options: { responsive: true, maintainAspectRatio: false }
            });
        }
        
        // --- Inisialisasi Grafik Komposisi Sampah ---
        const komposisiReportCtx = document.getElementById('komposisiSampahReportChart');
        if (komposisiReportCtx) {
             new Chart(komposisiReportCtx, {
                type: 'pie',
                data: {
                    labels: ['Plastik', 'Kertas', 'Logam', 'Kaca'],
                    datasets: [{ data: [1200, 850, 300, 150], backgroundColor: ['#3498db', '#2ecc71', '#95a5a6', '#f1c40f'] }]
                },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
            });
        }
        
        // --- Inisialisasi Tabel Detail ---
        $('#laporanTable').DataTable({
            data: [
                { id: 'SETOR-001', date: '2025-08-06', nasabah: 'Budi Santoso', jenis: 'Setoran', total: 45000 },
                { id: 'TARIK-001', date: '2025-08-06', nasabah: 'Citra Lestari', jenis: 'Penarikan', total: 150000 },
                { id: 'SETOR-002', date: '2025-08-05', nasabah: 'Donny Kurniawan', jenis: 'Setoran', total: 22500 }
            ],
            columns: [
                { data: 'id' }, { data: 'date' }, { data: 'nasabah' },
                { data: 'jenis', render: jenis => `<span class="badge ${jenis === 'Setoran' ? 'bg-success' : 'bg-warning text-dark'}">${jenis}</span>` },
                { data: 'total', render: total => `Rp ${new Intl.NumberFormat('id-ID').format(total)}` }
            ]
        });
    }
    // ===============================================
    // FUNGSI UNTUK HALAMAN PENGATURAN
    // ===============================================
    if (document.getElementById('pengaturanTab')) {
        // Logika untuk tombol simpan (menampilkan notifikasi toast)
        const configForms = document.querySelectorAll('.config-form');
        configForms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Ambil elemen toast yang sudah ada di HTML
                const liveToastEl = document.getElementById('liveToast');
                if (liveToastEl) {
                    const toastBody = liveToastEl.querySelector('.toast-body');
                    toastBody.textContent = 'Pengaturan berhasil disimpan!';
                    const toast = new bootstrap.Toast(liveToastEl);
                    toast.show();
                }
            });
        });
    }
});