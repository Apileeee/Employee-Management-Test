const bcrypt = require("bcryptjs");
const pool = require("../config/database");
const { validationResult } = require("express-validator");

exports.getAllUsers = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [users] = await connection.query(
      "SELECT id, name, email, role, created_at FROM users"
    );
    connection.release();

    res.json({
      message: "Users retrieved successfully",
      data: users,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [users] = await connection.query(
      "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
      [id]
    );
    connection.release();

    if (users.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User retrieved successfully",
      data: users[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.createUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, role } = req.body;
    const connection = await pool.getConnection();

    const [existingUsers] = await connection.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existingUsers.length > 0) {
      connection.release();
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await connection.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, hashedPassword, role || "user"]
    );

    connection.release();

    res.status(201).json({
      message: "User created successfully",
      data: { id: result.insertId, name, email, role: role || "user" },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { name, email, password, role } = req.body;
    const connection = await pool.getConnection();

    const [users] = await connection.query(
      "SELECT id FROM users WHERE id = ?",
      [id]
    );

    if (users.length === 0) {
      connection.release();
      return res.status(404).json({ message: "User not found" });
    }

    // Hash password jika dikirim
    let hashedPassword = undefined;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    // Update query tergantung apakah password di-update atau tidak
    if (hashedPassword) {
      await connection.query(
        "UPDATE users SET name = ?, email = ?, password = ?, role = ? WHERE id = ?",
        [name, email, hashedPassword, role, id]
      );
    } else {
      await connection.query(
        "UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?",
        [name, email, role, id]
      );
    }

    connection.release();

    res.json({
      message: "User updated successfully",
      data: { id, name, email, role },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [users] = await connection.query(
      "SELECT id FROM users WHERE id = ?",
      [id]
    );

    if (users.length === 0) {
      connection.release();
      return res.status(404).json({ message: "User not found" });
    }

    await connection.query("DELETE FROM users WHERE id = ?", [id]);
    connection.release();

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
