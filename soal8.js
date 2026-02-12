/**
 * SOAL 8: Filtering with Multiple Conditions
 * EISD Lab - Filter Peserta Kelas Lanjutan
 *
 * Tugas:
 * Platform kursus online mengevaluasi peserta untuk kelas lanjutan.
 * Data peserta:
 * - Alya  | active | Web  | 85
 * - Bima  | active | Data | 75
 * - Citra | inactive | Web | 90
 * - Doni  | active | Web  | 95
 * - Eka   | active | Data | 80
 *
 * Buat program yang filter peserta dengan ketentuan:
 * 1. Status akun active
 * 2. Kategori kelas adalah Web
 * 3. Nilai evaluasi minimal 80
 *
 * Setelah filter, tampilkan nama dan nilai evaluasi sebagai hasil akhir
 */

const dataPeserta = [
    { nama: "Alya", statusAkun: "active", kategori: "Web", nilai: 85 },
    { nama: "Bima", statusAkun: "active", kategori: "Data", nilai: 75 },
    { nama: "Citra", statusAkun: "inactive", kategori: "Web", nilai: 90 },
    { nama: "Doni", statusAkun: "active", kategori: "Web", nilai: 95 },
    { nama: "Eka", statusAkun: "active", kategori: "Data", nilai: 80 }
];

function filterPesertaTraditional(data) {
    const hasil = [];

    for (let i = 0; i < data.length; i++) {
        const peserta = data[i];

        // Cek SEMUA kondisi (harus terpenuhi semua)
        const kondisi1 = peserta.statusAkun === "active";
        const kondisi2 = peserta.kategori === "Web";
        const kondisi3 = peserta.nilai >= 80;

        // Gunakan AND (&&) karena semua harus terpenuhi
        if (kondisi1 && kondisi2 && kondisi3) {
            // Simpan hanya nama dan nilai
            hasil.push({
                nama: peserta.nama,
                nilai: peserta.nilai
            });
        }
    }

    return hasil;
}


function filterPesertaModern(data) {
    return data
        .filter((peserta) => {
            // Semua kondisi harus true
            return (
                peserta.statusAkun === "active" &&
                peserta.kategori === "Web" &&
                peserta.nilai >= 80
            );
        })
        .map((peserta) => ({
            nama: peserta.nama,
            nilai: peserta.nilai
        }));
}


function filterPesertaFlexible(data, kriteria) {
    return data
        .filter((peserta) => {
            // Dynamic filter berdasarkan kriteria yang diberikan
            return (
                (!kriteria.statusAkun || peserta.statusAkun === kriteria.statusAkun) &&
                (!kriteria.kategori || peserta.kategori === kriteria.kategori) &&
                (!kriteria.minNilai || peserta.nilai >= kriteria.minNilai)
            );
        })
        .map((peserta) => ({
            nama: peserta.nama,
            nilai: peserta.nilai
        }));
}


function tampilkanHasil(dataAsli, hasilFilter, namaMetode = "Traditional") {
    console.log("===========================================");
    console.log("FILTERING WITH MULTIPLE CONDITIONS");
    console.log(`Metode: ${namaMetode}`);
    console.log("===========================================\n");

    // Tampilkan data asli
    console.log("DATA PESERTA:");
    console.log("-------------------------------------------");
    console.log("Nama       | Status   | Kategori | Nilai");
    console.log("-------------------------------------------");
    dataAsli.forEach((p) => {
        const statusIcon = p.statusAkun === "active" ? "✅" : "❌";
        const kategoriIcon = p.kategori === "Web" ? "✅" : "❌";
        const nilaiIcon = p.nilai >= 80 ? "✅" : "❌";
        console.log(`${p.nama.padEnd(10)} | ${statusIcon} ${p.statusAkun.padEnd(7)} | ${kategoriIcon} ${p.kategori.padEnd(7)} | ${nilaiIcon} ${p.nilai}`);
    });

    console.log("\nKRITERIA FILTER:");
    console.log("-------------------------------------------");
    console.log("1. Status akun = active");
    console.log("2. Kategori kelas = Web");
    console.log("3. Nilai evaluasi ≥ 80");

    console.log("\nHASIL FILTER:");
    console.log("-------------------------------------------");
    if (hasilFilter.length > 0) {
        hasilFilter.forEach((p, index) => {
            console.log(`${index + 1}. ${p.nama}`);
            console.log(`   Nilai Evaluasi: ${p.nilai}`);
        });
    } else {
        console.log("Tidak ada peserta yang memenuhi kriteria.");
    }

    console.log("\n===========================================\n");
}





function statistikFilter(data) {
    console.log("===========================================");
    console.log("STATISTIK HASIL FILTER");
    console.log("===========================================\n");

    const hasil = filterPesertaModern(data);

    const totalActive = data.filter(p => p.statusAkun === "active").length;
    const totalWeb = data.filter(p => p.kategori === "Web").length;
    const totalNilai80 = data.filter(p => p.nilai >= 80).length;

    const lolosStatusActive = hasil.length;
    const tidakLolos = data.length - hasil.length;

    console.log("RINGKASAN:");
    console.log("-------------------------------------------");
    console.log(`Total peserta                   : ${data.length}`);
    console.log(`Status akun active              : ${totalActive}`);
    console.log(`Kategori Web                    : ${totalWeb}`);
    console.log(`Nilai ≥ 80                       : ${totalNilai80}`);
    console.log(`Lolos SEMUA kriteria            : ${hasil.length}`);
    console.log(`Tidak lolos                     : ${tidakLolos}`);

    console.log("\nPERSENTASE:");
    console.log("-------------------------------------------");
    const persentaseLolos = (hasil.length / data.length * 100).toFixed(1);
    const persentaseTidak = (tidakLolos / data.length * 100).toFixed(1);
    console.log(`Lolos kriteria    : ${persentaseLolos}%`);
    console.log(`Tidak lolos       : ${persentaseTidak}%`);

    console.log("\n===========================================\n");
}



const hasil1 = filterPesertaTraditional(dataPeserta);
tampilkanHasil(dataPeserta, hasil1, "Traditional");





statistikFilter(dataPeserta);


console.log("TEST FUNGSI FLEXIBLE");
console.log("===========================================\n");

console.log("Test 1: Kriteria default (active + Web + nilai ≥ 80)");
const test1 = filterPesertaFlexible(dataPeserta, {
    statusAkun: "active",
    kategori: "Web",
    minNilai: 80
});
console.log("Hasil:", test1);
console.log();

console.log("Test 2: Kategori Data, nilai ≥ 75");
const test2 = filterPesertaFlexible(dataPeserta, {
    kategori: "Data",
    minNilai: 75
});
console.log("Hasil:", test2);
console.log();

console.log("Test 3: Hanya status active (tanpa kategori & nilai)");
const test3 = filterPesertaFlexible(dataPeserta, {
    statusAkun: "active"
});
console.log("Hasil:", test3);
console.log();

console.log("===========================================\n");


console.log("PERBANDINGAN METODE");
console.log("===========================================\n");

const hasilTraditional = filterPesertaTraditional(dataPeserta);
const hasilModern = filterPesertaModern(dataPeserta);

console.log("Traditional:", hasilTraditional);
console.log("Modern:     ", hasilModern);
console.log("\nHasil sama!");
console.log("===========================================\n");


