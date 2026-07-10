require("dotenv").config();

const session = require("express-session");
const express = require("express");
const { isAuthenticated } = require("./middleware/authMiddleware");
const path = require("path");

const productRoutes = require("./routes/productRoutes");

const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
 app.use(session({
    secret: "inventory-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 // 1 jam
    }
}));

// Folder public
app.use(express.static(path.join(__dirname, "public")));

// Halaman Login
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

// Halaman Dashboard (harus login)
app.get("/dashboard", isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

// API Products
app.use("/products", productRoutes);
app.use("/auth", authRoutes);
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});