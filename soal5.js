/**
 * SOAL 5: Counting & Aggregation
 * EISD Lab - Statistik Peserta Study Group
 *
 * Tugas:
 * Dengan data jumlah peserta per Study Group:
 * - Web Development Dasar: 18 peserta
 * - Logic & Algorithm: 15 peserta
 * - Frontend Fundamental: 10 peserta
 * - Backend Introduction: 10 peserta
 *
 * Buat program yang:
 * 1. Menghitung total seluruh peserta
 * 2. Menghitung rata-rata peseta per Study Group
 * 3. Menampilkan hasil ke layar
 *
 * Gunakan loop dan variabel accumulator
 */

function hitungStatistikPeserta(dataPeserta) {
    let totalPeserta = 0;
    for (let i = 0; i < dataPeserta.length; i++) {
        totalPeserta += dataPeserta[i].jumlah;
    }

    const rataRata = totalPeserta / dataPeserta.length;

    return {
        total: totalPeserta,
        rataRata: rataRata,
        jumlahStudyGroup: dataPeserta.length
    };
}

function hitungStatistikModern(dataPeserta) {
    let total = 0;

    dataPeserta.forEach((item) => {
        total += item.jumlah;
    });

    return {
        total: total,
        rataRata: total / dataPeserta.length,
        jumlahStudyGroup: dataPeserta.length
    };
}

function hitungStatistikReduce(dataPeserta) {
    const total = dataPeserta.reduce((accumulator, item) => {
        return accumulator + item.jumlah;
    }, 0);

    return {
        total: total,
        rataRata: total / dataPeserta.length,
        jumlahStudyGroup: dataPeserta.length
    };
}

function tampilkanStatistik(dataPeserta, namaFungsi = "Standard") {
    const hasil = hitungStatistikPeserta(dataPeserta);

    console.log("===========================================");
    console.log("STATISTIK PESERTA STUDY GROUP EISD LAB");
    console.log(`Metode: ${namaFungsi}`);
    console.log("===========================================\n");

    console.log("DATA PESERTA PER STUDY GROUP:");
    console.log("-------------------------------------------");
    dataPeserta.forEach((item, index) => {
        console.log(`${index + 1}. ${item.nama}`);
        console.log(`   Jumlah Peserta: ${item.jumlah}`);
    });

    console.log("\nHASIL PERHITUNGAN:");
    console.log("-------------------------------------------");
    console.log(`Jumlah Study Group     : ${hasil.jumlahStudyGroup}`);
    console.log(`Total Peserta          : ${hasil.total} peserta`);
    console.log(`Rata-rata per SG       : ${hasil.rataRata} peserta`);

    console.log("\nVISUALISASI:");
    console.log("-------------------------------------------");
    dataPeserta.forEach((item) => {
        const bar = "|".repeat(item.jumlah / 2);
        console.log(`${item.nama.padEnd(25)} ${bar} ${item.jumlah}`);
    });

    console.log("\n" + "=".repeat(43) + "\n");
}

const dataPeserta = [
    { nama: "Web Development Dasar", jumlah: 18 },
    { nama: "Logic & Algorithm", jumlah: 15 },
    { nama: "Frontend Fundamental", jumlah: 10 },
    { nama: "Backend Introduction", jumlah: 10 }
];

function analisisLengkap(dataPeserta) {
    const dataTerurut = [...dataPeserta].sort((a, b) => b.jumlah - a.jumlah);

    const max = dataTerurut[0];
    const min = dataTerurut[dataTerurut.length - 1];

    console.log("===========================================");
    console.log("ANALISIS LENGKAP PESERTA");
    console.log("===========================================\n");

    console.log("STUDY GROUP DENGAN PESERTA TERBANYAK:");
    console.log(`   ${max.nama} (${max.jumlah} peserta)\n`);

    console.log("STUDY GROUP DENGAN PESERTA TERSEDIA:");
    console.log(`   ${min.nama} (${min.jumlah} peserta)\n`);

    const hasil = hitungStatistikPeserta(dataPeserta);
    console.log("STATISTIK DASAR:");
    console.log(`   Total: ${hasil.total} peserta`);
    console.log(`   Rata-rata: ${hasil.rataRata} peserta`);
    console.log(`   Range: ${max.jumlah - min.jumlah} peserta\n`);

    console.log("DIBANDING RATA-RATA:");
    dataPeserta.forEach((item) => {
        const selisih = item.jumlah - hasil.rataRata;
        const status = selisih > 0 ? "di atas" : "di bawah";
        console.log(`   ${item.nama}: ${item.jumlah} (${Math.abs(selisih)} ${status} rata-rata)`);
    });

    console.log("\n===========================================\n");
}

tampilkanStatistik(dataPeserta, "For Loop (Standard)");

analisisLengkap(dataPeserta);

console.log("===========================================");
console.log("PERBANDINGAN METODE");
console.log("===========================================\n");

const hasil1 = hitungStatistikPeserta(dataPeserta);
const hasil2 = hitungStatistikModern(dataPeserta);
const hasil3 = hitungStatistikReduce(dataPeserta);

console.log("Metode 1 (For Loop):");
console.log(`  Total: ${hasil1.total}, Rata-rata: ${hasil1.rataRata}\n`);

console.log("Metode 2 (forEach):");
console.log(`  Total: ${hasil2.total}, Rata-rata: ${hasil2.rataRata}\n`);

console.log("Metode 3 (reduce):");
console.log(`  Total: ${hasil3.total}, Rata-rata: ${hasil3.rataRata}\n`);

console.log("Semua metode menghasilkan nilai yang sama!");
console.log("===========================================\n");

