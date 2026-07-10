let allProducts = [];
let editId = null;
const form = document.getElementById("productForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nama_barang = document.getElementById("nama_barang").value;
    const kategori = document.getElementById("kategori").value;
    const stok = document.getElementById("stok").value;
    const harga = document.getElementById("harga").value;

    try {

       const url = editId ? `/products/${editId}` : "/products";

        const method = editId ? "PUT" : "POST";

        const response = await fetch(url, {
         method: method,
            headers: {
            "Content-Type": "application/json"
     },
            body: JSON.stringify({
            nama_barang,
            kategori,
            stok,
            harga
     })
});
        const data = await response.json();

        console.log(data);

        if (!response.ok) {
            alert("Gagal menyimpan barang!");
            return;
        }

        if (editId) {
        alert("Barang berhasil diperbarui!");
}       else {
        alert("Barang berhasil ditambahkan!");
}
        form.reset();
        editId = null;
        loadProducts();

    } catch (err) {
        console.log(err);
        alert("Terjadi kesalahan.");
    }

});

// Menampilkan semua data barang
async function loadProducts() {

    const response = await fetch("/products");
    const products = await response.json();
    allProducts = products;

    
    // Dashboard Statistik

    // Total Barang
    document.getElementById("totalBarang").innerText = products.length;

    // Total Stok
    let totalStok = 0;

    products.forEach(item => {
        totalStok += Number(item.stok);
    });

    document.getElementById("totalStok").innerText = totalStok;

    // Total Kategori
    const kategori = [...new Set(products.map(item => item.kategori))];

    document.getElementById("totalKategori").innerText = kategori.length;
    

    // Menampilkan Tabel

    const tbody = document.getElementById("productList");

    tbody.innerHTML = "";

    products.forEach((item, index) => {

        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nama_barang}</td>
                <td>${item.kategori}</td>

                <td>
                    <span class="badge-stock">
                        ${item.stok}
                    </span>
                </td>

                <td>
                    Rp ${Number(item.harga).toLocaleString("id-ID")}
                </td>

                <td>
                    <button
                        class="btn btn-warning btn-sm me-2"
                        onclick="editProduct(${item.id}, '${item.nama_barang}', '${item.kategori}', ${item.stok}, ${item.harga})">
                         Edit
                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="deleteProduct(${item.id})">
                         Hapus
                    </button>
                </td>
            </tr>
        `;

    });

}

// Jalankan saat halaman pertama kali dibuka //
loadProducts();

// Menghapus produk
async function deleteProduct(id) {

    const konfirmasi = confirm("Yakin ingin menghapus barang ini?");

    if (!konfirmasi) return;

    const response = await fetch(`/products/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {

        alert("Barang berhasil dihapus!");

        loadProducts();

    } else {

        alert("Gagal menghapus barang!");

    }

}

// Edit produk
function editProduct(id, nama_barang, kategori, stok, harga) {

    editId = id;


    document.getElementById("nama_barang").value = nama_barang;
    document.getElementById("kategori").value = kategori;
    document.getElementById("stok").value = stok;
    document.getElementById("harga").value = harga;

    console.log("ID yang diedit:", id);

}

document.getElementById("search").addEventListener("keyup", function () {

    const keyword = this.value.toLowerCase();

    const rows = document.querySelectorAll("#productList tr");

    rows.forEach(row => {

        const nama = row.children[1].textContent.toLowerCase();
        const kategori = row.children[2].textContent.toLowerCase();

        if (
            nama.includes(keyword) ||
            kategori.includes(keyword)
        ) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});

// =========================
// Logout
// =========================

document.getElementById("logoutBtn").addEventListener("click", async () => {

    const konfirmasi = confirm("Yakin ingin logout?");

    if (!konfirmasi) return;

    const response = await fetch("/auth/logout", {

        method: "POST"

    });

    const result = await response.json();

    if(result.success){

        window.location.href = "/";

    }else{

        alert("Logout gagal!");

    }

});