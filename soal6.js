/**
 * SOAL 6: Duplicate Detection
 * EISD Lab - Deteksi Email Duplikat Pendaftar
 *
 * Tugas:
 * Dengan daftar email peserta:
 * - Andi@gmail.com
 * - Budi@gmail.com
 * - Sari@gmail.com
 * - Andi@gmail.com (duplikat!)
 * - Rina@gmail.com
 * - Budi@gmail.com (duplikat!)
 *
 * Buat program yang:
 * 1. Memeriksa apakah ada email yang muncul lebih dari sekali
 * 2. Menampilkan daftar email yang terdeteksi duplikat
 *
 * Jika tidak ada duplikat, tampilkan pesan tidak ada data duplikat
 */

function deteksiDuplikat(daftarEmail) {
    const counter = {};
    for (let i = 0; i < daftarEmail.length; i++) {
        const email = daftarEmail[i];

        if (counter[email]) {
            counter[email]++;
        } else {
            counter[email] = 1;
        }
    }

    const duplikat = [];

    for (const email in counter) {
        if (counter[email] > 1) {
            duplikat.push({
                email: email,
                jumlah: counter[email]
            });
        }
    }

    return {
        adaDuplikat: duplikat.length > 0,
        daftarDuplikat: duplikat,
        totalDuplikat: duplikat.length
    };
}

function deteksiDuplikatMap(daftarEmail) {
    const counter = new Map();

    daftarEmail.forEach((email) => {
        counter.set(email, (counter.get(email) || 0) + 1);
    });

    const duplikat = [];
    counter.forEach((jumlah, email) => {
        if (jumlah > 1) {
            duplikat.push({ email, jumlah });
        }
    });

    return {
        adaDuplikat: duplikat.length > 0,
        daftarDuplikat: duplikat,
        totalDuplikat: duplikat.length
    };
}

function deteksiDuplikatSet(daftarEmail) {
    const seen = new Set();
    const duplikat = new Set();

    for (const email of daftarEmail) {
        if (seen.has(email)) {
            // Jika sudah pernah dilihat, ini duplikat
            duplikat.add(email);
        } else {
            // Belum pernah dilihat, tambahkan ke seen
            seen.add(email);
        }
    }

    return {
        adaDuplikat: duplikat.size > 0,
        daftarDuplikat: Array.from(duplikat).map(email => ({
            email: email,
            jumlah: daftarEmail.filter(e => e === email).length
        })),
        totalDuplikat: duplikat.size
    };
}

function tampilkanDeteksi(daftarEmail, namaMetode = "Object") {
    const hasil = deteksiDuplikat(daftarEmail);

    console.log("===========================================");
    console.log("DETEKSI EMAIL DUPLIKAT");
    console.log(`Metode: ${namaMetode}`);
    console.log("===========================================\n");

    console.log("DAFTAR EMAIL PESERTA:");
    console.log("-------------------------------------------");
    daftarEmail.forEach((email, index) => {
        console.log(`${index + 1}. ${email}`);
    });

    console.log("\nHASIL DETEKSI:");
    console.log("-------------------------------------------");

    if (hasil.adaDuplikat) {
        console.log(`Ditemukan ${hasil.totalDuplikat} email duplikat!\n`);
        console.log("EMAIL YANG DUPLIKAT:");
        hasil.daftarDuplikat.forEach((item, index) => {
            console.log(`${index + 1}. ${item.email} (muncul ${item.jumlah}x)`);
        });
    } else {
        console.log("Tidak ada data duplikat.");
    }

    console.log("\n===========================================\n");
}

const daftarEmail = [
    "Andi@gmail.com",
    "Budi@gmail.com",
    "Sari@gmail.com",
    "Andi@gmail.com",  // <- Duplikat
    "Rina@gmail.com",
    "Budi@gmail.com"   // <- Duplikat
];


const daftarEmailTanpaDuplikat = [
    "Andi@gmail.com",
    "Budi@gmail.com",
    "Sari@gmail.com",
    "Rina@gmail.com",
    "Doni@gmail.com"
];

function hapusDuplikat(daftarEmail) {
    return [...new Set(daftarEmail)];
}

function analisisDuplikat(daftarEmail) {
    const counter = {};

    daftarEmail.forEach((email) => {
        counter[email] = (counter[email] || 0) + 1;
    });

    console.log("===========================================");
    console.log("ANALISIS LENGKAP EMAIL");
    console.log("===========================================\n");

    // Tabel analisis
    console.log("EMAIL                    | Kemunculan | Status");
    console.log("-------------------------------------------");
    for (const email in counter) {
        const jumlah = counter[email];
        const status = jumlah > 1 ? "DUPLIKAT ⚠️" : "UNIK ✅";
        console.log(`${email.padEnd(25)} | ${jumlah.toString().padEnd(10)} | ${status}`);
    }

    console.log("\n===========================================\n");
}


// Test dengan data ada duplikat
console.log("TEST 1: Data ADA Duplikat\n");
tampilkanDeteksi(daftarEmail, "Object Counter");

// Analisis lengkap
analisisDuplikat(daftarEmail);

// Test dengan data tanpa duplikat
console.log("TEST 2: Data TANPA Duplikat\n");
const hasil2 = deteksiDuplikat(daftarEmailTanpaDuplikat);

console.log("DAFTAR EMAIL:");
daftarEmailTanpaDuplikat.forEach((email, index) => {
    console.log(`${index + 1}. ${email}`);
});

console.log("\nHASIL DETEKSI:");
console.log("-------------------------------------------");
if (hasil2.adaDuplikat) {
    console.log(`Ditemukan ${hasil2.totalDuplikat} email duplikat!`);
} else {
    console.log("Tidak ada data duplikat.");
}
console.log("\n===========================================\n");

console.log("PERBANDINGAN METODE");
console.log("===========================================\n");

console.log("Metode 1 (Object Counter):");
const hasil1 = deteksiDuplikat(daftarEmail);
console.log(`  Duplikat: ${hasil1.totalDuplikat} email\n`);

console.log("Metode 2 (Map):");
const hasilMap = deteksiDuplikatMap(daftarEmail);
console.log(`  Duplikat: ${hasilMap.totalDuplikat} email\n`);

console.log("Metode 3 (Set):");
const hasilSet = deteksiDuplikatSet(daftarEmail);
console.log(`  Duplikat: ${hasilSet.totalDuplikat} email\n`);

console.log("Semua metode menghasilkan hasil yang sama!");
console.log("===========================================\n");

