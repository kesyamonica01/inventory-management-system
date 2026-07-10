const supabase = require("../config/supabase");

exports.login = async (req, res) => {

    const { username, password } = req.body;

    const { data, error } = await supabase
        .from("admins")
        .select("*")
        .eq("username", username)
        .eq("password", password)
        .single();

    if (error || !data) {
        return res.status(401).json({
            success: false,
            message: "Username atau Password salah!"
        });
    }

    // Simpan session
    req.session.admin = {
        id: data.id,
        username: data.username
    };

    res.json({
        success: true,
        message: "Login berhasil!"
    });

};

// Logout
exports.logout = (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Logout gagal!"
            });
        }

        res.json({
            success: true,
            message: "Logout berhasil!"
        });

    });

};