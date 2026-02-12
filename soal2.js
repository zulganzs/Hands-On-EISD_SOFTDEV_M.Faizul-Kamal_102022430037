/**
 * SOAL 2: Array Reading Dasar
 * EISD Lab - Study Group Registration Checker
 *
 * Tugas:
 * 1. Menampilkan nama study group yang masih tersedia (jumlah terdaftar < kuota)
 * 2. Menampilkan nama study group yang sudah penuh (jumlah terdaftar >= kuota)
 */

const studyGroups = [
    { nama: "Software Development", kuota: 20, terdaftar: 18 },
    { nama: "UI/UX Design", kuota: 15, terdaftar: 15 },
    { nama: "Technopreneur", kuota: 25, terdaftar: 10 },
    { nama: "Intelligence System", kuota: 10, terdaftar: 10 }
];


function cekKetersediaanStudyGroup(data) {
    const masihTersedia = [];
    const sudahPenuh = [];

    for (let i = 0; i < data.length; i++) {
        const group = data[i];

        if (group.terdaftar < group.kuota) {
            masihTersedia.push(group.nama);
        } else {
            sudahPenuh.push(group.nama);
        }
    }

    return {
        tersedia: masihTersedia,
        penuh: sudahPenuh
    };
}


console.log("===========================================");
console.log("CEK KETERSEDIAAN STUDY GROUP EISD LAB");
console.log("===========================================\n");

const hasil = cekKetersediaanStudyGroup(studyGroups);

console.log("STUDY GROUP YANG MASIH TERSEDIA:");
console.log("-----------------------------------");
if (hasil.tersedia.length > 0) {
    hasil.tersedia.forEach((nama, index) => {
        const group = studyGroups.find(g => g.nama === nama);
        const sisaKuota = group.kuota - group.terdaftar;
        console.log(`${index + 1}. ${nama} (Sisa kuota: ${sisaKuota})`);
    });
} else {
    console.log("Tidak ada study group yang tersedia.");
}

console.log("\nSTUDY GROUP YANG SUDAH PENUH:");
console.log("-----------------------------------");
if (hasil.penuh.length > 0) {
    hasil.penuh.forEach((nama, index) => {
        const group = studyGroups.find(g => g.nama === nama);
        console.log(`${index + 1}. ${nama} (${group.terdaftar}/${group.kuota})`);
    });
} else {
    console.log("Belum ada study group yang penuh.");
}

console.log("\n===========================================\n");



