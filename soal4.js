/**
 * SOAL 4: Validasi Input Sederhana
 * EISD Lab - Validasi Data Pendaftar
 *
 * Output: "Data valid" atau "Data tidak valid"
 */

function validasiDataPendaftar(data) {
    const errors = [];

    if (!data.nama || data.nama.trim() === "") {
        errors.push("Nama tidak boleh kosong");
    }
    if (!data.email || data.email.trim() === "") {
        errors.push("Email tidak boleh kosong");
    }
    else if (!data.email.includes("@")) {
        errors.push("Email harus mengandung karakter @");
    }

    if (!data.pilihanStudyGroup || data.pilihanStudyGroup.trim() === "") {
        errors.push("Pilihan study group tidak boleh kosong");
    }

    if (typeof data.jumlahPeserta !== "number") {
        errors.push("Jumlah peserta harus berupa angka");
    }
    else if (data.jumlahPeserta < 1) {
        errors.push("Jumlah peserta minimal 1");
    }

    if (errors.length === 0) {
        return {
            valid: true,
            pesan: "Data valid ✓"
        };
    }
    else {
        return {
            valid: false,
            pesan: "Data tidak valid ✗",
            errors: errors
        };
    }
}

function jalankanTestValidasi() {
    console.log("===========================================");
    console.log("VALIDASI DATA PENDAFTAR STUDY GROUP");
    console.log("===========================================\n");

    console.log("TEST 1: Data VALID");
    console.log("-------------------------------------------");
    const data1 = {
        nama: "Andi Pratama",
        email: "andi@gmail.com",
        pilihanStudyGroup: "Software Development",
        jumlahPeserta: 15
    };
    console.log("Input:");
    console.log(`  Nama: "${data1.nama}"`);
    console.log(`  Email: "${data1.email}"`);
    console.log(`  Study Group: "${data1.pilihanStudyGroup}"`);
    console.log(`  Jumlah Peserta: ${data1.jumlahPeserta}`);
    const hasil1 = validasiDataPendaftar(data1);
    console.log(`Output: ${hasil1.pesan}\n`);

    console.log("TEST 2: Nama KOSONG");
    console.log("-------------------------------------------");
    const data2 = {
        nama: "",
        email: "budi@gmail.com",
        pilihanStudyGroup: "UI/UX Design",
        jumlahPeserta: 10
    };
    console.log("Input:");
    console.log(`  Nama: "${data2.nama}" ← KOSONG!`);
    console.log(`  Email: "${data2.email}"`);
    console.log(`  Study Group: "${data2.pilihanStudyGroup}"`);
    console.log(`  Jumlah Peserta: ${data2.jumlahPeserta}`);
    const hasil2 = validasiDataPendaftar(data2);
    console.log(`Output: ${hasil2.pesan}`);
    if (!hasil2.valid) {
        console.log("Error:");
        hasil2.errors.forEach(err => console.log(`  - ${err}`));
    }
    console.log();

    console.log("TEST 3: Email TANPA @");
    console.log("-------------------------------------------");
    const data3 = {
        nama: "Citra",
        email: "citra-gmail.com",
        pilihanStudyGroup: "Technopreneur",
        jumlahPeserta: 8
    };
    console.log("Input:");
    console.log(`  Nama: "${data3.nama}"`);
    console.log(`  Email: "${data3.email}" ← TANPA @!`);
    console.log(`  Study Group: "${data3.pilihanStudyGroup}"`);
    console.log(`  Jumlah Peserta: ${data3.jumlahPeserta}`);
    const hasil3 = validasiDataPendaftar(data3);
    console.log(`Output: ${hasil3.pesan}`);
    if (!hasil3.valid) {
        console.log("Error:");
        hasil3.errors.forEach(err => console.log(`  - ${err}`));
    }
    console.log();

    console.log("TEST 4: Jumlah Peserta 0");
    console.log("-------------------------------------------");
    const data4 = {
        nama: "Doni",
        email: "doni@gmail.com",
        pilihanStudyGroup: "Intelligence System",
        jumlahPeserta: 0
    };
    console.log("Input:");
    console.log(`  Nama: "${data4.nama}"`);
    console.log(`  Email: "${data4.email}"`);
    console.log(`  Study Group: "${data4.pilihanStudyGroup}"`);
    console.log(`  Jumlah Peserta: ${data4.jumlahPeserta} ← MINIMAL 1!`);
    const hasil4 = validasiDataPendaftar(data4);
    console.log(`Output: ${hasil4.pesan}`);
    if (!hasil4.valid) {
        console.log("Error:");
        hasil4.errors.forEach(err => console.log(`  - ${err}`));
    }
    console.log();

    console.log("TEST 5: SEMUA data SALAH");
    console.log("-------------------------------------------");
    const data5 = {
        nama: "   ",
        email: "tanpa-at.com",
        pilihanStudyGroup: "",
        jumlahPeserta: -5
    };
    console.log("Input:");
    console.log(`  Nama: "${data5.nama}" ← Hanya spasi!`);
    console.log(`  Email: "${data5.email}" ← Tanpa @!`);
    console.log(`  Study Group: "${data5.pilihanStudyGroup}" ← Kosong!`);
    console.log(`  Jumlah Peserta: ${data5.jumlahPeserta} ← Negatif!`);
    const hasil5 = validasiDataPendaftar(data5);
    console.log(`Output: ${hasil5.pesan}`);
    if (!hasil5.valid) {
        console.log("Error:");
        hasil5.errors.forEach(err => console.log(`  - ${err}`));
    }
    console.log();

    console.log("TEST 6: Email KOSONG");
    console.log("-------------------------------------------");
    const data6 = {
        nama: "Rina",
        email: "",
        pilihanStudyGroup: "Software Development",
        jumlahPeserta: 12
    };
    console.log("Input:");
    console.log(`  Nama: "${data6.nama}"`);
    console.log(`  Email: "${data6.email}" ← KOSONG!`);
    console.log(`  Study Group: "${data6.pilihanStudyGroup}"`);
    console.log(`  Jumlah Peserta: ${data6.jumlahPeserta}`);
    const hasil6 = validasiDataPendaftar(data6);
    console.log(`Output: ${hasil6.pesan}`);
    if (!hasil6.valid) {
        console.log("Error:");
        hasil6.errors.forEach(err => console.log(`  - ${err}`));
    }
    console.log();

    console.log("===========================================");
}

function validasiDetail(data) {
    const result = {
        nama: { valid: true, pesan: "" },
        email: { valid: true, pesan: "" },
        pilihanStudyGroup: { valid: true, pesan: "" },
        jumlahPeserta: { valid: true, pesan: "" },
        overall: { valid: true, pesan: "" }
    };

    if (!data.nama || data.nama.trim() === "") {
        result.nama.valid = false;
        result.nama.pesan = "Nama tidak boleh kosong";
        result.overall.valid = false;
    }

    if (!data.email || data.email.trim() === "") {
        result.email.valid = false;
        result.email.pesan = "Email tidak boleh kosong";
        result.overall.valid = false;
    } else if (!data.email.includes("@")) {
        result.email.valid = false;
        result.email.pesan = "Email harus mengandung @";
        result.overall.valid = false;
    }

    if (!data.pilihanStudyGroup || data.pilihanStudyGroup.trim() === "") {
        result.pilihanStudyGroup.valid = false;
        result.pilihanStudyGroup.pesan = "Pilihan tidak boleh kosong";
        result.overall.valid = false;
    }

    if (typeof data.jumlahPeserta !== "number") {
        result.jumlahPeserta.valid = false;
        result.jumlahPeserta.pesan = "Harus berupa angka";
        result.overall.valid = false;
    } else if (data.jumlahPeserta < 1) {
        result.jumlahPeserta.valid = false;
        result.jumlahPeserta.pesan = "Minimal 1";
        result.overall.valid = false;
    }

    result.overall.pesan = result.overall.valid ? "Data valid ✓" : "Data tidak valid ✗";

    return result;
}

jalankanTestValidasi();

