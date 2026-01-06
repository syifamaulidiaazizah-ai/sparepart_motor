const form = document.getElementById("formTransaksi");
const tabel = document.getElementById("tabelTransaksi");
const errorMsg = document.getElementById("errorMsg");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nama = document.getElementById("nama").value;
        const jumlah = document.getElementById("jumlah").value;
        const kategori = document.getElementById("kategori").value;

        if (nama === "" || jumlah === "" || kategori === "") {
            errorMsg.textContent = "Semua data wajib diisi!";
            return;
        }

        errorMsg.textContent = "";

        const row = tabel.insertRow();
        row.innerHTML = `
            <td>${nama}</td>
            <td>${jumlah}</td>
            <td>${kategori}</td>
            <td><button onclick="this.parentElement.parentElement.remove()">Hapus</button></td>
        `;

        form.reset();
    });
}
