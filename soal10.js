/**
 * SOAL 10: Simulation Logic
 * EISD Lab - Simulasi Peminjaman Buku Perpustakaan
 *
 * Tugas:
 * Simulasi sistem peminjaman buku dengan ketentuan:
 * - Buku tersedia: 4 eksemplar
 * - Setiap anggota hanya boleh meminjam 1 buku
 * - Permintaan diproses sesuai urutan:
 *   1. Alya
 *   2. Bima
 *   3. Citra
 *   4. Doni
 *   5. Eka
 *   6. Farah
 *
 * Aturan:
 * - Selama buku tersedia → peminjaman BERHASIL
 * - Ketika buku habis:
 *   • Permintaan berikutnya GAGAL
 *   • Proses simulasi DIHENTIKAN
 *
 * Output:
 * - Daftar peminjaman BERHASIL
 * - Permintaan yang GAGAL (jika ada)
 * - Sisa buku (jika ada)
 */


const daftarPeminjam = [
    { nama: "Alya", id: "P001" },
    { nama: "Bima", id: "P002" },
    { nama: "Citra", id: "P003" },
    { nama: "Doni", id: "P004" },
    { nama: "Eka", id: "P005" },
    { nama: "Farah", id: "P006" }
];


function simulasiPeminjamanBuku(daftarPeminjam, bukuTersedia) {
    const berhasil = [];
    const gagal = [];
    let sisaBuku = bukuTersedia;

    console.log(`\nBUKU TERSEDIA: ${bukuTersedia}`);
    console.log("===========================================\n");

    for (let i = 0; i < daftarPeminjam.length; i++) {
        const peminjam = daftarPeminjam[i];

        console.log(`[${i + 1}] Permintaan: ${peminjam.nama} (${peminjam.id})`);
        console.log(`    Sisa buku: ${sisaBuku}`);

        if (sisaBuku > 0) {
            // Buku masih tersedia, pinjamkan
            console.log(`Status: BERHASIL\n`);
            berhasil.push({
                ...peminjam,
                urutan: i + 1
            });
            sisaBuku--;  // Kurangi sisa buku
        } else {
            // Buku habis, permintaan gagal dan STOP proses
            console.log(`Status: GAGAL (buku habis)\n`);
            gagal.push({
                ...peminjam,
                alasan: "Buku habis"
            });
            break;  // ← KEY: HENTIKAN proses simulasi
        }
    }

    return {
        berhasil,
        gagal,
        sisaBuku,
        totalBukuAwal: bukuTersedia
    };
}


function simulasiPeminjamanWhile(daftarPeminjam, bukuTersedia) {
    const berhasil = [];
    const gagal = [];
    let sisaBuku = bukuTersedia;
    let index = 0;

    while (index < daftarPeminjam.length && sisaBuku > 0) {
        const peminjam = daftarPeminjam[index];
        berhasil.push({
            ...peminjam,
            urutan: index + 1
        });
        sisaBuku--;
        index++;
    }

    // Jika ada sisa peminjam yang gagal
    if (index < daftarPeminjam.length) {
        gagal.push({
            ...daftarPeminjam[index],
            alasan: "Buku habis"
        });
    }

    return {
        berhasil,
        gagal,
        sisaBuku,
        totalBukuAwal: bukuTersedia
    };
}


function simulasiPeminjamanFunctional(daftarPeminjam, bukuTersedia) {
    // Cek apakah jumlah peminjam melebihi buku
    const batasSukses = Math.min(bukuTersedia, daftarPeminjam.length);

    const berhasil = daftarPeminjam
        .slice(0, batasSukses)
        .map((p, i) => ({ ...p, urutan: i + 1 }));

    const gagal = batasSukses < daftarPeminjam.length
        ? [{ ...daftarPeminjam[batasSukses], alasan: "Buku habis" }]
        : [];

    return {
        berhasil,
        gagal,
        sisaBuku: bukuTersedia - batasSukses,
        totalBukuAwal: bukuTersedia
    };
}


function tampilkanHasil(hasil) {
    console.log("===========================================");
    console.log("HASIL SIMULASI PEMINJAMAN BUKU");
    console.log("===========================================\n");

    console.log("PEMINJAMAN BERHASIL:");
    console.log("-------------------------------------------");
    if (hasil.berhasil.length > 0) {
        hasil.berhasil.forEach((p) => {
            console.log(`${p.urutan}. ${p.nama} (${p.id})`);
        });
    } else {
        console.log("Tidak ada peminjaman yang berhasil.");
    }

    console.log(`\nTotal berhasil: ${hasil.berhasil.length} orang`);

    console.log("\nPEMINJAMAN GAGAL:");
    console.log("-------------------------------------------");
    if (hasil.gagal.length > 0) {
        hasil.gagal.forEach((p) => {
            console.log(`${p.nama} (${p.id})`);
            console.log(`   Alasan: ${p.alasan}`);
        });
    } else {
        console.log("Tidak ada peminjaman yang gagal.");
    }

    console.log(`\nTotal gagal: ${hasil.gagal.length} orang`);

    console.log("\n STATISTIK BUKU:");
    console.log("-------------------------------------------");
    console.log(`Buku awal     : ${hasil.totalBukuAwal}`);
    console.log(`Buku dipinjam : ${hasil.berhasil.length}`);
    console.log(`Sisa buku     : ${hasil.sisaBuku}`);

    console.log("\n===========================================\n");
}




function testBerbagaiStok() {
    console.log("===========================================");
    console.log("TEST DENGAN BERBAGAI STOK BUKU");
    console.log("===========================================\n");

    const stokTest = [0, 1, 2, 3, 4, 5, 10];

    stokTest.forEach((stok) => {
        const hasil = simulasiPeminjamanFunctional(daftarPeminjam, stok);
        console.log(`Stok ${stok}: ${hasil.berhasil.length} berhasil, ${hasil.gagal.length} gagal, ${hasil.sisaBuku} sisa`);
    });

    console.log("\n===========================================\n");
}



console.log("\n");
console.log("===========================================");
console.log("SIMULASI PEMINJAMAN BUKU PERPUSTAKAAN");
console.log("===========================================\n");

// Jalankan simulasi utama
const hasil = simulasiPeminjamanBuku(daftarPeminjam, 4);
tampilkanHasil(hasil);


// Test berbagai stok
testBerbagaiStok();

// Perbandingan metode
console.log("PERBANDINGAN METODE");
console.log("===========================================\n");

console.log("Metode 1 (For Loop with Break):");
const hasil1 = simulasiPeminjamanBuku(daftarPeminjam, 4);
console.log(`  Berhasil: ${hasil1.berhasil.length}, Gagal: ${hasil1.gagal.length}, Sisa: ${hasil1.sisaBuku}\n`);

console.log("Metode 2 (While Loop):");
const hasil2 = simulasiPeminjamanWhile(daftarPeminjam, 4);
console.log(`  Berhasil: ${hasil2.berhasil.length}, Gagal: ${hasil2.gagal.length}, Sisa: ${hasil2.sisaBuku}\n`);

console.log("Metode 3 (Functional):");
const hasil3 = simulasiPeminjamanFunctional(daftarPeminjam, 4);
console.log(`  Berhasil: ${hasil3.berhasil.length}, Gagal: ${hasil3.gagal.length}, Sisa: ${hasil3.sisaBuku}\n`);

console.log("✅ Semua metode menghasilkan hasil yang sama!");
console.log("===========================================\n");


