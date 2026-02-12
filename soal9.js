/**
 * SOAL 9: Status Transition
 * EISD Lab - Simulasi Pendaftaran First Come First Served
 *
 * Tugas:
 * Simulasi sistem pendaftaran dengan kuota terbatas:
 * - Kuota maksimal: 3 orang
 * - Peserta diproses sesuai urutan
 * - Selama kuota tersedia → peserta DITERIMA
 * - Jika kuota penuh → peseta berikutnya DITOLAK
 * - Proses BERHENTI setelah kuota penuh
 *
 * Output:
 * - Daftar peserta yang DITERIMA
 * - Daftar peserta yang DITOLAK
 */


const daftarPendaftar = [
    { nama: "Alya", waktu: "08:00" },
    { nama: "Bima", waktu: "08:05" },
    { nama: "Citra", waktu: "08:10" },
    { nama: "Doni", waktu: "08:15" },
    { nama: "Eka", waktu: "08:20" },
    { nama: "Farah", waktu: "08:25" }
];


function simulasiPendaftaran(daftarPendaftar, kuotaMaksimal) {
    // State variables
    let kuotaTersedia = kuotaMaksimal;
    const diterima = [];
    const ditolak = [];
    let prosesBerhenti = false;

    console.log(`\nKUOTA MAKSIMAL: ${kuotaMaksimal} orang`);
    console.log("===========================================\n");

    // Loop melalui setiap pendaftar
    for (let i = 0; i < daftarPendaftar.length; i++) {
        const pendaftar = daftarPendaftar[i];

        // Tampilkan status kuota sebelum proses
        console.log(`[${i + 1}] Memproses: ${pendaftar.nama} (${pendaftar.waktu})`);
        console.log(`    Kuota tersedia: ${kuotaTersedia}/${kuotaMaksimal}`);

        // Cek apakah proses harus berhenti
        if (prosesBerhenti) {
            console.log(`    Status: **DITOLAK** (pendaftaran DITUTUP)\n`);
            ditolak.push({
                ...pendaftar,
                alasan: "Pendaftaran ditutup (kuota penuh)"
            });
            continue;
        }

        // Cek apakah masih ada kuota
        if (kuotaTersedia > 0) {
            // Terima pendaftar
            console.log(`    Status: **DITERIMA**\n`);
            diterima.push({
                ...pendaftar,
                urutan: diterima.length + 1
            });
            kuotaTersedia--;  // Kurangi kuota

            // Cek apakah kuota baru saja habis
            if (kuotaTersedia === 0) {
                console.log(`**KUOTA PENUH!** Pendaftaran ditutup.\n`);
                prosesBerhenti = true;
            }
        } else {
            // Tolak pendaftar (seharusnya tidak tercapai karena prosesBerhenti)
            console.log(`    Status: **DITOLAK** (kuota penuh)\n`);
            ditolak.push({
                ...pendaftar,
                alasan: "Kuota penuh"
            });
        }
    }

    return { diterima, ditolak };
}


function simulasiPendaftaranClean(daftarPendaftar, kuotaMaksimal) {
    const diterima = [];
    const ditolak = [];

    for (const pendaftar of daftarPendaftar) {
        if (diterima.length < kuotaMaksimal) {
            // Masih ada kuota, terima pendaftar
            diterima.push({
                ...pendaftar,
                urutan: diterima.length + 1
            });
        } else {
            // Kuota penuh, tolak pendaftar
            ditolak.push({
                ...pendaftar,
                alasan: "Kuota penuh"
            });
        }
    }

    return { diterima, ditolak };
}


function simulasiPendaftaranSlice(daftarPendaftar, kuotaMaksimal) {
    // Slice otomatis membagi array berdasarkan index
    const diterima = daftarPendaftar
        .slice(0, kuotaMaksimal)
        .map((p, i) => ({ ...p, urutan: i + 1 }));

    const ditolak = daftarPendaftar
        .slice(kuotaMaksimal)
        .map((p) => ({ ...p, alasan: "Kuota penuh" }));

    return { diterima, ditolak };
}


function tampilkanHasil(hasil) {
    console.log("===========================================");
    console.log("HASIL SIMULASI PENDAFTARAN");
    console.log("===========================================\n");

    console.log("✅ PESERTA DITERIMA:");
    console.log("-------------------------------------------");
    if (hasil.diterima.length > 0) {
        hasil.diterima.forEach((p) => {
            console.log(`${p.urutan}. ${p.nama} (${p.waktu})`);
        });
    } else {
        console.log("Tidak ada peserta yang diterima.");
    }

    console.log(`\nTotal diterima: ${hasil.diterima.length} orang\n`);

    console.log("❌ PESERTA DITOLAK:");
    console.log("-------------------------------------------");
    if (hasil.ditolak.length > 0) {
        hasil.ditolak.forEach((p, index) => {
            console.log(`${index + 1}. ${p.nama} (${p.waktu})`);
            console.log(`   Alasan: ${p.alasan}`);
        });
    } else {
        console.log("Tidak ada peserta yang ditolak.");
    }

    console.log(`\nTotal ditolak: ${hasil.ditolak.length} orang`);

    console.log("\n===========================================\n");
}


function visualisasiStateTransition(daftarPendaftar, kuotaMaksimal) {
    console.log("===========================================");
    console.log("VISUALISASI STATE TRANSITION");
    console.log("===========================================\n");

    let state = "BUKA";
    let kuota = kuotaMaksimal;

    console.log(`State Awal: ${state} (Kuota: ${kuota})`);
    console.log("===========================================\n");

    daftarPendaftar.forEach((pendaftar, index) => {
        console.log(`[${index + 1}] ${pendaftar.nama} masuk...`);
        console.log(`    State sebelum: ${state} (Kuota: ${kuota})`);

        if (state === "BUKA") {
            if (kuota > 0) {
                console.log(`    Action: Terima peserta`);
                kuota--;
                console.log(`    State sesudah: BUKA (Kuota: ${kuota})`);

                if (kuota === 0) {
                    state = "TUTUP";
                    console.log(`    ⚠️  STATE BERUBAH: BUKA → TUTUP`);
                }
            }
        } else {
            console.log(`    Action: Tolak peserta`);
            console.log(`    State sesudah: TUTUP (Pendaftaran ditutup)`);
        }
        console.log();
    });

    console.log("State Akhir: " + state);
    console.log("===========================================\n");
}

function testBerbagaiKuota() {
    console.log("===========================================");
    console.log("TEST DENGAN BERBAGAI KUOTA");
    console.log("===========================================\n");

    const kuotaTest = [0, 1, 2, 3, 6, 10];

    kuotaTest.forEach((kuota) => {
        const hasil = simulasiPendaftaranClean(daftarPendaftar, kuota);
        console.log(`Kuota ${kuota}: ${hasil.diterima.length} diterima, ${hasil.ditolak.length} ditolak`);
    });

    console.log("\n===========================================\n");
}


console.log("\n");
console.log("╔══════════════════════════════════════════════╗");
console.log("║     SIMULASI PENDAFTARAN STUDY GROUP         ║");
console.log("║                    EISD LAB                  ║");
console.log("╚══════════════════════════════════════════════╝");

// Jalankan simulasi detail
const hasil = simulasiPendaftaran(daftarPendaftar, 3);
tampilkanHasil(hasil);

// Jalankan visualisasi state transition
visualisasiStateTransition(daftarPendaftar, 3);

// Test berbagai kuota
testBerbagaiKuota();

// Perbandingan metode
console.log("📌 PERBANDINGAN METODE");
console.log("===========================================\n");

console.log("Metode 1 (With Status Tracking):");
const hasil1 = simulasiPendaftaran(daftarPendaftar, 3);
console.log(`  Diterima: ${hasil1.diterima.length}, Ditolak: ${hasil1.ditolak.length}\n`);

console.log("Metode 2 (Clean with break logic):");
const hasil2 = simulasiPendaftaranClean(daftarPendaftar, 3);
console.log(`  Diterima: ${hasil2.diterima.length}, Ditolak: ${hasil2.ditolak.length}\n`);

console.log("Metode 3 (Slice - Most Efficient):");
const hasil3 = simulasiPendaftaranSlice(daftarPendaftar, 3);
console.log(`  Diterima: ${hasil3.diterima.length}, Ditolak: ${hasil3.ditolak.length}\n`);

console.log("✅ Semua metode menghasilkan hasil yang sama!");
console.log("===========================================\n");

