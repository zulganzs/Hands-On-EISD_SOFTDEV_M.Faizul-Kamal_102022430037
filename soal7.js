/**
 * SOAL 7: Data Mapping
 * EISD Lab - Filter dan Transform Data Pendaftar
 *
 * Tugas:
 * Dengan data pendaftar:
 * - Alya    | active   | 85
 * - Bima    | inactive | 90
 * - Citra   | active   | 70
 * - Doni    | active   | 95
 * - Eka     | inactive | 60
 *
 * Buat program yang:
 * 1. Memfilter pendaftar dengan ketentuan:
 *    - Status = active
 *    - Nilai seleksi minimal 80
 * 2. Ubah bentuk data menjadi format baru:
 *    - nama: <nama peserta>
 *    - nilai: <nilai seleksi>
 */

const dataPendaftar = [
    { nama: "Alya", status: "active", nilai: 85 },
    { nama: "Bima", status: "inactive", nilai: 90 },
    { nama: "Citra", status: "active", nilai: 70 },
    { nama: "Doni", status: "active", nilai: 95 },
    { nama: "Eka", status: "inactive", nilai: 60 }
];

function filterDanTransformTraditional(data) {
    const hasilFilter = [];

    for (let i = 0; i < data.length; i++) {
        const peserta = data[i];

        // Cek kondisi: status active DAN nilai >= 80
        if (peserta.status === "active" && peserta.nilai >= 80) {
            hasilFilter.push(peserta);
        }
    }

    const hasilTransform = [];

    for (let i = 0; i < hasilFilter.length; i++) {
        const peserta = hasilFilter[i];

        hasilTransform.push({
            nama: peserta.nama,
            nilai: peserta.nilai
        });
    }

    return hasilTransform;
}


function filterDanTransformModern(data) {
    // Chain: filter() → map()
    const hasil = data
        .filter((peserta) => {
            // Filter: status active DAN nilai >= 80
            return peserta.status === "active" && peserta.nilai >= 80;
        })
        .map((peserta) => {
            // Transform: ubah format
            return {
                nama: peserta.nama,
                nilai: peserta.nilai
            };
        });

    return hasil;
}


function filterDanTransformEfficient(data) {
    const hasil = [];

    // Filter dan transform dalam satu loop
    for (const peserta of data) {
        if (peserta.status === "active" && peserta.nilai >= 80) {
            hasil.push({
                nama: peserta.nama,
                nilai: peserta.nilai
            });
        }
    }

    return hasil;
}


function tampilkanHasil(dataAsli, hasilFilter, namaMetode) {
    console.log("===========================================");
    console.log("DATA FILTERING & TRANSFORMATION");
    console.log(`Metode: ${namaMetode}`);
    console.log("===========================================\n");

    // Tampilkan data asli
    console.log("DATA ASLI:");
    console.log("-------------------------------------------");
    console.log("Nama       | Status    | Nilai");
    console.log("-------------------------------------------");
    dataAsli.forEach((p) => {
        const status = p.status === "active" ? "✅ " + p.status : "❌ " + p.status;
        const nilaiColor = p.nilai >= 80 ? `✓ ${p.nilai}` : `✗ ${p.nilai}`;
        console.log(`${p.nama.padEnd(10)} | ${status.padEnd(8)} | ${nilaiColor}`);
    });

    console.log("\nKONDISI FILTER:");
    console.log("-------------------------------------------");
    console.log("• Status = active");
    console.log("• Nilai >= 80");

    console.log("\nHASIL FILTER & TRANSFORM:");
    console.log("-------------------------------------------");
    if (hasilFilter.length > 0) {
        hasilFilter.forEach((p, index) => {
            console.log(`${index + 1}. nama: "${p.nama}"`);
            console.log(`   nilai: ${p.nilai}`);
            console.log();
        });
    } else {
        console.log("Tidak ada data yang memenuhi kriteria.\n");
    }

    console.log("===========================================\n");
}


function analisisFilter(data) {
    console.log("===========================================");
    console.log("ANALISIS DETAIL FILTER");
    console.log("===========================================\n");

    let totalActive = 0;
    let totalNilai80 = 0;
    let lolosFilter = 0;

    data.forEach((p) => {
        const isStatus = p.status === "active";
        const isNilai = p.nilai >= 80;
        const lolos = isStatus && isNilai;

        if (isStatus) totalActive++;
        if (isNilai) totalNilai80++;
        if (lolos) lolosFilter++;

        const markStatus = isStatus ? "✅" : "❌";
        const markNilai = isNilai ? "✅" : "❌";
        const markLolos = lolos ? "✅" : "❌";

        console.log(`${p.nama}:`);
        console.log(`  Status active?  ${markStatus}`);
        console.log(`  Nilai >= 80?    ${markNilai}`);
        console.log(`  Lolos filter?   ${markLolos}`);
        console.log();
    });

    console.log("RINGKASAN:");
    console.log("-------------------------------------------");
    console.log(`Total pendaftar              : ${data.length}`);
    console.log(`Status active                : ${totalActive}`);
    console.log(`Nilai >= 80                  : ${totalNilai80}`);
    console.log(`Lolos filter (BOTH)          : ${lolosFilter}`);
    console.log(`Tidak lolos                 : ${data.length - lolosFilter}`);

    console.log("\n===========================================\n");
}


function visualisasiAlur(data) {
    console.log("===========================================");
    console.log("VISUALISASI ALUR FILTER");
    console.log("===========================================\n");

    console.log("DATA MASUK (5 orang):");
    console.log("┌─────────────────────────────────────┐");
    data.forEach((p, i) => {
        const statusMark = p.status === "active" ? "✅" : "❌";
        const nilaiMark = p.nilai >= 80 ? "✅" : "❌";
        console.log(`│ ${i + 1}. ${p.nama.padEnd(8)} | ${statusMark} ${p.status.padEnd(8)} | ${nilaiMark} Nilai: ${p.nilai} │`);
    });
    console.log("└─────────────────────────────────────┘");
    console.log();
    console.log("         ↓ FILTER (status=active & nilai>=80)");
    console.log();

    const hasil = filterDanTransformEfficient(data);
    console.log("DATA KELUAR (2 orang):");
    console.log("┌─────────────────────────────────────┐");
    hasil.forEach((p, i) => {
        console.log(`│ ${i + 1}. nama: "${p.nama}"                │`);
        console.log(`│      nilai: ${p.nilai}                       │`);
    });
    console.log("└─────────────────────────────────────┘");

    console.log("\n===========================================\n");
}

const hasil1 = filterDanTransformTraditional(dataPendaftar);
tampilkanHasil(dataPendaftar, hasil1, "Traditional (For Loop)");

analisisFilter(dataPendaftar);

visualisasiAlur(dataPendaftar);
console.log("PERBANDINGAN SEMUA METODE");
console.log("===========================================\n");

const hasilTraditional = filterDanTransformTraditional(dataPendaftar);
const hasilModern = filterDanTransformModern(dataPendaftar);
const hasilEfficient = filterDanTransformEfficient(dataPendaftar);

console.log("Metode 1 (Traditional For Loop):");
console.log(JSON.stringify(hasilTraditional, null, 2));
console.log("\nMetode 2 (Modern filter().map()):");
console.log(JSON.stringify(hasilModern, null, 2));
console.log("\nMetode 3 (Efficient Single Loop):");
console.log(JSON.stringify(hasilEfficient, null, 2));

console.log("\nSemua metode menghasilkan output yang sama!");
console.log("===========================================\n");

