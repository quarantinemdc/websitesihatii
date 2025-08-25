const dataKomoditas = [
    {
        nama: "Ikan Koi",
        namaIlmiah: "Cyprinus carpio",
        keterangan: "Ikan hias populer, sering diperiksa karena risiko penyakit KHV.",
        gambar: "images/koi.jpg",
        kategori: "ikan hias"
    },
    {
        nama: "Ikan Nila",
        namaIlmiah: "Oreochromis niloticus",
        keterangan: "Komoditas budidaya penting, rentan penyakit Streptococcosis.",
        gambar: "images/nila.jpg",
        kategori: "ikan konsumsi"
    },
    {
        nama: "Ikan Mas",
        namaIlmiah: "Cyprinus carpio",
        keterangan: "Komoditas konsumsi dan hias, diperiksa rutin.",
        gambar: "images/mas.jpg",
        kategori: "ikan konsumsi"
    },
    {
        nama: "Ikan Cupang",
        namaIlmiah: "Betta splendens",
        keterangan: "Ikan hias kecil, sering diperiksa saat ekspor.",
        gambar: "images/cupang.jpg",
        kategori: "ikan hias"
    },
    {
        nama: "Ikan Arwana",
        namaIlmiah: "Scleropages formosus",
        keterangan: "Ikan hias mahal, wajib diperiksa untuk mencegah penyakit dan konservasi.",
        gambar: "images/arwana.jpg",
        kategori: "ikan hias"
    },
    {
        nama: "Ikan Gurame",
        namaIlmiah: "Osphronemus goramy",
        keterangan: "Ikan konsumsi populer di Asia, wajib diperiksa saat impor dan ekspor.",
        gambar: "images/gurame.jpg",
        kategori: "ikan hias"
    },
    { 
        nama: "Ikan Cakalang",
        namaIlmiah: "Katsuwonus pelamis",
        keterangan: "Ikan laut konsumsi penting dari keluarga tuna, sering diekspor dan wajib diperiksa karena risiko penyakit dan kualitas mutu hasil perikanan.",
        gambar: "images/Cakalang.jpg",
        kategori: "ikan konsumsi"
    },
    { 
    nama: "Lobster",
    namaIlmiah: "Panulirus homarus",
    keterangan: "Merupakan jenis lobster bernilai ekonomi tinggi yang sering diekspor hidup. Wajib diperiksa karena berisiko membawa penyakit krustasea seperti White Spot Syndrome dan perlu dijaga kualitas penanganannya.",
    catatan: "Tidak dalam kondisi bertelur dan ukuran panjang karapas di atas 6 cm atau berat di atas 150 gram per ekor untuk lobster pasir (Panulirus homarus), lobster batu (Panulirus penicillatus), lobster batik (Panulirus longipes), dan lobster pakistan (Panulirus polyphagus).",
    gambar: "images/Lobsterpasir.jpg",
    kategori: "krustasea"
    },
    {
        nama: "Kepiting",
        namaIlmiah: "Scylla serrata",
        keterangan: "Komoditas krustasea ekspor unggulan, hidup di hutan mangrove. Wajib diperiksa karena dapat menjadi vektor penyakit dan harus memenuhi standar mutu ekspor.",
        gambar: "images/Kepiting.jpg",
        kategori: "krustasea"
    },
    {
        nama: "Rajungan",
        namaIlmiah: "Portunus pelagicus",
        keterangan: "Rajungan adalah komoditas perikanan bernilai ekspor yang umum ditangkap di perairan pantai. Wajib diperiksa karena sensitif terhadap penurunan mutu dan potensi cemaran mikrobiologis.",
        gambar: "images/Rajungan.jpg",
        kategori: "krustasea"
    },
    {    
        nama: "Tuna",
        namaIlmiah: "Tuna homarus",
        keterangan: "Merupakan jenis tuna ",
        catatan: "Tidak dalam kondisi bertelur dan ukuran panjang karapas di atas 6 cm atau berat di atas 150 gram per ekor untuk lobster pasir (Panulirus homarus), lobster batu (Panulirus penicillatus), lobster batik (Panulirus longipes), dan lobster pakistan (Panulirus polyphagus).",
        gambar: "images/tuna.jpg",
        kategori: "ikan konsumsi"
    }
   ];
function tampilkanKomoditas(dataKomoditas) {
    const container = document.getElementById("cardsContainer");
    container.innerHTML = ""; // Bersihkan kontainer

    const input = document.getElementById("search").value.toLowerCase();
    const kategoriDipilih = document.getElementById("filterKategori").value;
    dataKomoditas.forEach(item => {
        const cocokNama = item.nama.toLowerCase().includes(input);
        const cocokKategori = kategoriDipilih === "semua" || item.kategori === kategoriDipilih;

        if (cocokNama && cocokKategori) {
            const card = buatKartu(item);
            container.appendChild(card);
        }
    });
}

    function buatKartu(item) {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = item.gambar;
    img.alt = item.nama;
    card.appendChild(img);

    const title = document.createElement("h3");
    title.textContent = item.nama;
    card.appendChild(title);

    const subtitle = document.createElement("h4");
    subtitle.textContent = item.namaIlmiah;
    card.appendChild(subtitle);

    card.addEventListener("click", () => {
        bukaModal(item);
    });

    return card;
}

function bukaModal(item) {
    document.getElementById("modalImage").src = item.gambar;
    document.getElementById("modalTitle").innerText = item.nama;
    document.getElementById("modalSubtitle").innerText = item.namaIlmiah;
    document.getElementById("modalText").innerText = item.keterangan;
    document.getElementById("modalCatatan").innerHTML = item.catatan
        ? `<strong>Catatan:</strong> ${item.catatan}`
        : "";
const modal = document.getElementById("detail");
modal.classList.add("show");
modal.style.visibility = 'visible';
modal.style.opacity = '1';
}
;
document.getElementById('closeModal').addEventListener('click', () => {
    const modal = document.getElementById("detail");
    modal.classList.remove("show");
    modal.style.visibility = 'hidden';
    modal.style.opacity = '0';
});
window.addEventListener('click', (event) => {
    const modal = document.getElementById('detail');
    if (event.target === modal) {
        modal.classList.remove("show");
        modal.style.visibility = 'hidden';
        modal.style.opacity = '0';
    }
});

document.getElementById('search').addEventListener('input', function () {
    const keyword = this.value.toLowerCase();
    const filtered = dataKomoditas.filter(item =>
        item.nama.toLowerCase().includes(keyword) ||
        item.namaIlmiah.toLowerCase().includes(keyword)
    );
    tampilkanKomoditas(filtered);
});
// Daftar tarif untuk setiap ikan
const tarifPengiriman = {
    "Ikan Koi": 100000,
    "Ikan Nila": 40000,
    "Ikan Mas": 50000,
    "Ikan Cupang": 30000,
    "Ikan Arwana": 25000,
    "Ikan Gurame": 6000
};

// Isi dropdown dengan pilihan komoditas
const selectKomoditas = document.getElementById("jenisIkan");
dataKomoditas.forEach(item => {
    const option = document.createElement("option");
    option.value = item.nama;
    option.textContent = item.nama;
    selectKomoditas.appendChild(option);
});

// Logika menghitung biaya
document.getElementById("hitungBtn").addEventListener("click", function () {
    const jenis = document.getElementById("jenisIkan").value;
    const jumlah = parseInt(document.getElementById("jumlahIkan").value);
    const hasilBiaya = document.getElementById("hasilBiaya");

    if (!jumlah || jumlah <= 0) {
        hasilBiaya.textContent = "Jumlah harus lebih dari 0.";
        return;
    }
    const tarif = tarifPengiriman[jenis] || 0;
    const total = tarif * jumlah;

    hasilBiaya.textContent = `Total biaya pengiriman untuk ${jumlah} ${jenis}: Rp ${total.toLocaleString("id-ID")}`;
});

document.getElementById("filterKategori").addEventListener("change", function () {
    tampilkanKomoditas(dataKomoditas);
});
// Tampilkan semua data saat awal
tampilkanKomoditas(dataKomoditas); 

// Tutup modal saat tombol X diklik
document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById("Modal").classList.remove("show");
});

// Tutup modal saat klik area luar konten modal
window.addEventListener('click', (event) => {
    if (event.target === document.getElementById('detailModal')) {
        document.getElementById("detailModal").classList.remove("show");
    }
});
document.getElementById("btnPeta").addEventListener("click", function() {
    document.getElementById("petaInteraktif").scrollIntoView({ behavior: "smooth" });
});
// Scroll halus ke peta saat tombol diklik
document.getElementById("btnPeta").addEventListener("click", function(event) {
    event.preventDefault();
    document.getElementById("petaInteraktif").scrollIntoView({ behavior: "smooth" });
});

// Inisialisasi Leaflet Map
var map = L.map('map').setView([1.5, 124.5], 8);

// Gunakan OpenStreetMap Tile
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Data penyakit ikan Sulawesi Utara
var penyakitData = [
    { lokasi: [0.726, 123.948], tempat: "Bolaang Mongondow", penyakit: "VNN (Golongan I), KHV (Golongan I)", golongan: "I" },
    { lokasi: [1.174, 124.825], tempat: "Minahasa", penyakit: "KHV (Golongan I)", golongan: "I" },
    { lokasi: [1.557, 124.925], tempat: "Minahasa Utara", penyakit: "KHV (Golongan I)", golongan: "I" },
    { lokasi: [0.958, 124.882], tempat: "Minahasa Tenggara", penyakit: "KHV (Golongan I)", golongan: "I" },
    { lokasi: [1.445, 125.197], tempat: "Bitung", penyakit: "VNN/VER (Golongan II)", golongan: "II" },
    { lokasi: [0.736, 124.318], tempat: "Kotamobagu", penyakit: "KHV (Golongan I)", golongan: "I" },
    { lokasi: [1.474, 124.842], tempat: "Manado", penyakit: "Furunculosis (Golongan II)", golongan: "II" }
];

// Warna pin berdasarkan golongan
function warnaPin(golongan) {
    return golongan === "I" ? "red" : "blue";
}

// Tambahkan marker ke peta
penyakitData.forEach(function(data) {
    L.marker(data.lokasi, { icon: L.icon({
        iconUrl: `https://maps.google.com/mapfiles/ms/icons/${warnaPin(data.golongan)}-dot.png`,
        iconSize: [32, 32]
    })})
    .addTo(map)
    .bindPopup(`<b>${data.tempat}</b><br>${data.penyakit}`);
});
// Pastikan DOM sudah siap
document.addEventListener("DOMContentLoaded", function () {
    const btnPeta = document.getElementById("btnPeta");
    const petaInteraktif = document.getElementById("petaInteraktif");

    // Inisialisasi Leaflet Map (jangan taruh di luar DOMContentLoaded)
    let map = L.map("map").setView([1.4845, 124.8413], 8); // Koordinat Sulut
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors"
    }).addTo(map);

    // Contoh marker
    L.marker([1.4845, 124.8413])
        .addTo(map)
        .bindPopup("Manado - Contoh lokasi penyakit ikan");

    // Tombol toggle peta
    btnPeta.addEventListener("click", function (event) {
        event.preventDefault();

        if (petaInteraktif.style.display === "none") {
            petaInteraktif.style.display = "block";
            setTimeout(() => {
                map.invalidateSize(); // Perbaiki ukuran peta setelah tampil
            }, 200);
        } else {
            petaInteraktif.style.display = "none";
        }
    });
});
