const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const admins = require("../config/adminUsers");

const SECRET = "ANDESAPS_SECRET_KEY_CHANGE_ME";

// ==============================
// LOGIN ADMIN
// ==============================
exports.login = (req, res) => {

    const { username, password } = req.body;

    const admin = admins.find(a => a.username === username);

    if (!admin) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const isValid = bcrypt.compareSync(password, admin.password);

    if (!isValid) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
        { id: admin.id, role: admin.role },
        SECRET,
        { expiresIn: "8h" }
    );

    res.json({
        message: "Login successful",
        token
    });
};