const supabase = require("../config/supabase");

// Menampilkan semua produk
exports.getProducts = async (req, res) => {

    const { data, error } = await supabase
        .from("products")
        .select("*");

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);

};

// Menambah produk
exports.createProduct = async (req, res) => {

    console.log("Request Body:", req.body);

    const { nama_barang, kategori, stok, harga } = req.body;

    const { data, error } = await supabase
        .from("products")
        .insert([
            {
                nama_barang,
                kategori,
                stok,
                harga
            }
        ])
        .select();

    console.log("Data:", data);
    console.log("Error:", error);

    if (error) {
        return res.status(500).json(error);
    }

    res.status(201).json(data);

};

// Mengubah produk
exports.updateProduct = async (req, res) => {

    const { id } = req.params;
    const { nama_barang, kategori, stok, harga } = req.body;

    const { data, error } = await supabase
        .from("products")
        .update({
            nama_barang,
            kategori,
            stok,
            harga
        })
        .eq("id", id)
        .select();

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);

};

// Menghapus produk
exports.deleteProduct = async (req, res) => {

    const { id } = req.params;

    const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", id);

    if (error) {
        return res.status(500).json(error);
    }

    res.json({
        message: "Produk berhasil dihapus"
    });

};