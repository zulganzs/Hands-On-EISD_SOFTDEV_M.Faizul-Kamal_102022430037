/**
 * SOAL 3: Conditional Logic
 * EISD Lab - Status Pendaftaran Study Group
 *
 * Tugas:
 * 1. Menerima input kuota maksimal
 * 2. Menerima input jumlah peserta terdaftar
 * 3. Menampilkan status pendaftaran sesuai aturan:
 *    - Jika terdaftar < (kuota - 3)     = Pendaftaran diterima
 *    - Jika terdaftar di 3 slot terakhir = Hampir penuh
 *    - Jika terdaftar = kuota            = Pendaftaran ditutup
 *    - Jika terdaftar > kuota            = Pendaftaran ditolak
 */

function cekStatusPendaftaran(kuota, terdaftar) {
    const batasDiterima = kuota - 3;

    let status;
    let pesan;

    if (terdaftar < batasDiterima) {
        status = "Pendaftaran diterima";
        pesan = `Masih ada ${kuota - terdaftar} slot tersedia.`;
    }
    else if (terdaftar >= batasDiterima && terdaftar < kuota) {
        status = "Hampir penuh";
        pesan = `Hanya tersisa ${kuota - terdaftar} slot lagi!`;
    }
    else if (terdaftar === kuota) {
        status = "Pendaftaran ditutup";
        pesan = "Kuota telah terpenuhi sepenuhnya.";
    }
    else {
        status = "Pendaftaran ditolak";
        pesan = `Kuota terlewati ${terdaftar - kuota} peserta.`;
    }

    return { status, pesan };
}


function simulasiPendaftaran() {
    console.log("===========================================");
    console.log("CEK STATUS PENDAFTARAN STUDY GROUP");
    console.log("===========================================\n");

    console.log("CONTOH 1: Kuota 20, Terdaftar 10");
    console.log("-------------------------------------------");
    let hasil1 = cekStatusPendaftaran(20, 10);
    console.log(`Status: ${hasil1.status}`);
    console.log(`Info: ${hasil1.pesan}\n`);

    console.log("CONTOH 2: Kuota 20, Terdaftar 18");
    console.log("-------------------------------------------");
    let hasil2 = cekStatusPendaftaran(20, 18);
    console.log(`Status: ${hasil2.status}`);
    console.log(`Info: ${hasil2.pesan}\n`);

    console.log("CONTOH 3: Kuota 20, Terdaftar 20");
    console.log("-------------------------------------------");
    let hasil3 = cekStatusPendaftaran(20, 20);
    console.log(`Status: ${hasil3.status}`);
    console.log(`Info: ${hasil3.pesan}\n`);

    console.log("CONTOH 4: Kuota 20, Terdaftar 25");
    console.log("-------------------------------------------");
    let hasil4 = cekStatusPendaftaran(20, 25);
    console.log(`Status: ${hasil4.status}`);
    console.log(`Info: ${hasil4.pesan}\n`);

    console.log("CONTOH 5: Kuota 5, Terdaftar 3");
    console.log("-------------------------------------------");
    let hasil5 = cekStatusPendaftaran(5, 3);
    console.log(`Status: ${hasil5.status}`);
    console.log(`Info: ${hasil5.pesan}\n`);

    console.log("===========================================");
}

function cekSemuaStudyGroup(dataGroups) {
    console.log("===========================================");
    console.log("STATUS SEMUA STUDY GROUP");
    console.log("===========================================\n");

    dataGroups.forEach((group, index) => {
        const hasil = cekStatusPendaftaran(group.kuota, group.terdaftar);
        console.log(`${index + 1}. ${group.nama}`);
        console.log(`   Kuota: ${group.kuota} | Terdaftar: ${group.terdaftar}`);
        console.log(`   Status: ${hasil.status}`);
        console.log(`   Info: ${hasil.pesan}\n`);
    });

    console.log("===========================================\n");
}

const dataStudyGroups = [
    { nama: "Software Development", kuota: 20, terdaftar: 10 },
    { nama: "UI/UX Design", kuota: 15, terdaftar: 13 },
    { nama: "Technopreneur", kuota: 25, terdaftar: 25 },
    { nama: "Intelligence System", kuota: 10, terdaftar: 12 }
];

simulasiPendaftaran();

console.log("\n");
cekSemuaStudyGroup(dataStudyGroups);

