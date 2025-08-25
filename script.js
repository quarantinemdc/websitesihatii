// Fungsi untuk load file Excel
async function loadPNBP() {
    const response = await fetch('dataPNBP.xlsx'); // Ambil file Excel
    const arrayBuffer = await response.arrayBuffer();
    const data = new Uint8Array(arrayBuffer);
    const workbook = XLSX.read(data, { type: 'array' });

    // Ambil sheet pertama
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];

    // Konversi ke array objek
    const jsonData = XLSX.utils.sheet_to_json(worksheet);

    // Tampilkan di tabel HTML
    const tableContainer = document.getElementById("tabelPNBP");
    tableContainer.innerHTML = ""; // Bersihkan isi sebelumnya

    // Buat tabel
    let table = document.createElement("table");
    table.border = "1";

    // Buat header
    let thead = table.createTHead();
    let headerRow = thead.insertRow();
    Object.keys(jsonData[0]).forEach(key => {
        let th = document.createElement("th");
        th.textContent = key;
        headerRow.appendChild(th);
    });

    // Buat isi tabel
    let tbody = table.createTBody();
    jsonData.forEach(row => {
        let tr = tbody.insertRow();
        Object.values(row).forEach(value => {
            let td = tr.insertCell();
            td.textContent = value;
        });
    });

    tableContainer.appendChild(table);
}

// Panggil fungsi saat halaman dibuka
document.addEventListener("DOMContentLoaded", loadPNBP);
