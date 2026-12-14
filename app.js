// SIMPERSEDIAAN v2 - APP.01: navigasi halaman dan ringkasan dashboard
(function () {
    "use strict";

    const tombol = document.querySelectorAll(".menu-navigasi button[data-target]");
    const halaman = document.querySelectorAll(".halaman");

    function buka(id) {
        halaman.forEach(function (h) {
            const aktif = h.id === id;
            h.hidden = !aktif;
            h.classList.toggle("halaman-aktif", aktif);
        });
        tombol.forEach(function (t) {
            t.classList.toggle("menu-aktif", t.dataset.target === id);
        });
        try {
            history.replaceState(null, "", "#" + id.replace("halaman-", ""));
        } catch (error) { /* abaikan */ }
        window.scrollTo(0, 0);
    }

    tombol.forEach(function (t) {
        t.addEventListener("click", function () { buka(t.dataset.target); });
    });

    const awal = "halaman-" + (location.hash.slice(1) || "dashboard");
    buka(document.getElementById(awal) ? awal : "halaman-dashboard");

    // Ringkasan dashboard (hanya membaca data)
    const master = window.SimpMasterNusp;
    const elMaster = document.getElementById("ringkas-master");
    if (elMaster) {
        elMaster.textContent = master ? master.daftarBarang().length : "belum ada";
    }
    const elBelanja = document.getElementById("ringkas-belanja-lama");
    if (elBelanja) {
        try {
            const data = JSON.parse(localStorage.getItem("belajar-github:sim-persediaan:v1"));
            elBelanja.textContent = data && data.barang ? data.barang.length : 0;
        } catch (error) {
            elBelanja.textContent = "tidak terbaca";
        }
    }
    console.log("APP.01 SIMPERSEDIAAN v2 AKTIF.");
})();
