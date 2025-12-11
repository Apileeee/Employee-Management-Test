const pool = require("../config/database");
const { validationResult } = require("express-validator");
const fs = require("fs").promises;
const path = require("path");

exports.getAllEmployees = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [employees] = await connection.query(
      "SELECT id, name, email, phone, position, photo, created_at FROM employees ORDER BY created_at DESC"
    );
    connection.release();

    res.json({
      message: "Employees retrieved successfully",
      data: employees,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [employees] = await connection.query(
      "SELECT id, name, email, phone, position, photo, created_at FROM employees WHERE id = ?",
      [id]
    );
    connection.release();

    if (employees.length === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({
      message: "Employee retrieved successfully",
      data: employees[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.createEmployee = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, phone, position } = req.body;
    const photoFile = req.file ? req.file.filename : null;

    const connection = await pool.getConnection();

    const [result] = await connection.query(
      "INSERT INTO employees (name, email, phone, position, photo) VALUES (?, ?, ?, ?, ?)",
      [name, email, phone, position, photoFile]
    );

    connection.release();

    res.status(201).json({
      message: "Employee created successfully",
      data: {
        id: result.insertId,
        name,
        email,
        phone,
        position,
        photo: photoFile,
      },
    });
  } catch (error) {
    console.error(error);
    if (req.file) {
      await fs
        .unlink(
          path.join(process.env.UPLOAD_DIR || "./uploads", req.file.filename)
        )
        .catch(console.error);
    }
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { name, email, phone, position } = req.body;
    const connection = await pool.getConnection();

    const [employees] = await connection.query(
      "SELECT photo FROM employees WHERE id = ?",
      [id]
    );

    if (employees.length === 0) {
      connection.release();
      return res.status(404).json({ message: "Employee not found" });
    }

    let photoFile = employees[0].photo;

    if (req.file) {
      if (photoFile) {
        await fs
          .unlink(path.join(process.env.UPLOAD_DIR || "./uploads", photoFile))
          .catch(console.error);
      }
      photoFile = req.file.filename;
    }

    await connection.query(
      "UPDATE employees SET name = ?, email = ?, phone = ?, position = ?, photo = ? WHERE id = ?",
      [name, email, phone, position, photoFile, id]
    );

    connection.release();

    res.json({
      message: "Employee updated successfully",
      data: {
        id,
        name,
        email,
        phone,
        position,
        photo: photoFile,
      },
    });
  } catch (error) {
    console.error(error);
    if (req.file) {
      await fs
        .unlink(
          path.join(process.env.UPLOAD_DIR || "./uploads", req.file.filename)
        )
        .catch(console.error);
    }
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [employees] = await connection.query(
      "SELECT photo FROM employees WHERE id = ?",
      [id]
    );

    if (employees.length === 0) {
      connection.release();
      return res.status(404).json({ message: "Employee not found" });
    }

    const photoFile = employees[0].photo;
    if (photoFile) {
      await fs
        .unlink(path.join(process.env.UPLOAD_DIR || "./uploads", photoFile))
        .catch(console.error);
    }

    await connection.query("DELETE FROM employees WHERE id = ?", [id]);
    connection.release();

    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
