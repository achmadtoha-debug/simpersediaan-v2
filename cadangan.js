// SIMPERSEDIAAN v2 - CADANGAN.01: backup dan restore seluruh data aplikasi
(function () {
    "use strict";

    const AWALAN = "belajar-github:";
    const el = function (id) { return document.getElementById(id); };

    function kunciAplikasi() {
        const hasil = [];
        for (let i = 0; i < localStorage.length; i++) {
            const nama = localStorage.key(i);
            if (nama && nama.startsWith(AWALAN)) hasil.push(nama);
        }
        return hasil.sort();
    }

    function status(teks) {
        const kotak = el("cadangan-status");
        if (kotak) kotak.textContent = teks;
    }

    function ringkas() {
        const daftar = kunciAplikasi();
        let ukuran = 0;
        daftar.forEach(function (n) { ukuran += (localStorage.getItem(n) || "").length; });
        const kotak = el("cadangan-ringkas");
        if (kotak) {
            kotak.textContent = daftar.length + " kelompok data tersimpan di browser ini (sekitar " +
                Math.round(ukuran / 1024) + " KB).";
        }
    }

    function unduh() {
        const data = {
            aplikasi: "SIMPERSEDIAAN",
            versi: 1,
            dibuat: new Date().toISOString(),
            kunci: {}
        };
        kunciAplikasi().forEach(function (n) { data.kunci[n] = localStorage.getItem(n); });
        const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
        const tautan = document.createElement("a");
        tautan.href = URL.createObjectURL(blob);
        tautan.download = "cadangan-simpersediaan-" + new Date().toISOString().slice(0, 10) + ".json";
        document.body.appendChild(tautan);
        tautan.click();
        tautan.remove();
        setTimeout(function () { URL.revokeObjectURL(tautan.href); }, 1000);
        status("Cadangan diunduh. Simpan file itu di tempat yang aman.");
    }

    function pulihkan(berkas) {
        const pembaca = new FileReader();
        pembaca.onload = function () {
            let data;
            try {
                data = JSON.parse(pembaca.result);
            } catch (error) {
                status("File itu bukan cadangan yang valid.");
                return;
            }
            if (!data || data.aplikasi !== "SIMPERSEDIAAN" ||
                !data.kunci || typeof data.kunci !== "object") {
                status("File itu bukan cadangan SIMPERSEDIAAN.");
                return;
            }
            const nama = Object.keys(data.kunci).filter(function (n) {
                return n.startsWith(AWALAN) && typeof data.kunci[n] === "string";
            });
            if (!nama.length) {
                status("Cadangan itu tidak berisi data.");
                return;
            }
            if (!confirm("Memulihkan " + nama.length + " kelompok data akan MENIMPA " +
                "data yang sekarang ada dengan nama yang sama. Lanjutkan?")) {
                return;
            }
            try {
                nama.forEach(function (n) { localStorage.setItem(n, data.kunci[n]); });
            } catch (error) {
                status("Gagal menyimpan: " + error.message);
                return;
            }
            status("Pemulihan selesai. Memuat ulang halaman...");
            setTimeout(function () { location.reload(); }, 800);
        };
        pembaca.readAsText(berkas);
    }

    const tombolUnduh = el("tombol-unduh-cadangan");
    const inputPulih = el("berkas-pulihkan");
    if (tombolUnduh) tombolUnduh.addEventListener("click", unduh);
    if (inputPulih) {
        inputPulih.addEventListener("change", function () {
            if (inputPulih.files[0]) pulihkan(inputPulih.files[0]);
            inputPulih.value = "";
        });
    }
    ringkas();
    console.log("CADANGAN.01 BACKUP DAN RESTORE AKTIF.");
})();
