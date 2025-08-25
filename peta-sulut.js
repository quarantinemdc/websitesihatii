<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Peta Interaktif Penyakit Ikan - Sulawesi Utara</title>
    <link rel="stylesheet" href="style.css">

    <!-- Leaflet CSS -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css"/>
</head>
<body>

<h2 style="text-align:center; margin-top:20px;">
    🗺️ Peta Interaktif Penyakit Ikan di Sulawesi Utara
</h2>
<div id="map" style="height: 550px; margin: 20px;"></div>

<!-- Leaflet JS -->
<script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>

<script>
    // Koordinat tengah Sulawesi Utara
    var map = L.map('map').setView([1.5, 124.8], 8);

    // Tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18
    }).addTo(map);

    // Data penyakit
    var dataPenyakit = [
        { lokasi: "Bolaang Mongondow", koordinat: [0.716, 123.996], penyakit: "VNN (Golongan I), KHV (Golongan I)", golongan: "I" },
        { lokasi: "Minahasa", koordinat: [1.048, 124.918], penyakit: "KHV (Golongan I)", golongan: "I" },
        { lokasi: "Minahasa Utara", koordinat: [1.532, 124.903], penyakit: "KHV (Golongan I)", golongan: "I" },
        { lokasi: "Minahasa Tenggara", koordinat: [0.767, 124.796], penyakit: "KHV (Golongan I)", golongan: "I" },
        { lokasi: "Bitung", koordinat: [1.443, 125.182], penyakit: "VNN/VER (Golongan II)", golongan: "II" },
        { lokasi: "Kotamobagu", koordinat: [0.733, 124.317], penyakit: "KHV (Golongan I)", golongan: "I" },
        { lokasi: "Manado", koordinat: [1.474, 124.842], penyakit: "Furunculosis (Golongan II)", golongan: "II" }
    ];

    // Warna marker berdasarkan golongan
    function warnaMarker(golongan) {
        return golongan === "I" ? "red" : "blue";
    }

    // Tambahkan marker ke peta
    dataPenyakit.forEach(function(item) {
        var marker = L.circleMarker(item.koordinat, {
            radius: 8,
            color: warnaMarker(item.golongan),
            fillColor: warnaMarker(item.golongan),
            fillOpacity: 0.8
        }).addTo(map);

        marker.bindPopup("<b>" + item.lokasi + "</b><br>" + item.penyakit);
    });
</script>

</body>
</html>
