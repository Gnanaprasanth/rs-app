const db = require("../config/db");

exports.getEmployees = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM employees ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching employees:", err);
    res.status(500).json({ error: "Database error" });
  }
};

exports.getEmployeeById = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM employees WHERE id=?", [
      req.params.id,
    ]);
    if (rows.length === 0)
      return res.status(404).json({ error: "Employee not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching employee:", err);
    res.status(500).json({ error: "Database error" });
  }
};

exports.createEmployee = async (req, res) => {
  try {
    const { name, employeeId, department, designation, project, type, status } =
      req.body;

    const avatar = req.file ? `/uploads/${req.file.filename}` : null;

    const [result] = await db.query(
      `INSERT INTO employees 
       (name, employeeId, department, designation, project, type, status, avatar) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, employeeId, department, designation, project, type, status, avatar]
    );

    const [newEmp] = await db.query("SELECT * FROM employees WHERE id=?", [
      result.insertId,
    ]);
    res.status(201).json(newEmp[0]);
  } catch (err) {
    console.error("Error creating employee:", err);
    res.status(500).json({ error: "Database error" });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const { name, employeeId, department, designation, project, type, status } =
      req.body;

    const [existing] = await db.query("SELECT * FROM employees WHERE id=?", [
      req.params.id,
    ]);
    if (existing.length === 0)
      return res.status(404).json({ error: "Employee not found" });

    const avatar = req.file
      ? `/uploads/${req.file.filename}`
      : existing[0].avatar;

    await db.query(
      `UPDATE employees 
       SET name=?, employeeId=?, department=?, designation=?, project=?, type=?, status=?, avatar=? 
       WHERE id=?`,
      [
        name,
        employeeId,
        department,
        designation,
        project,
        type,
        status,
        avatar,
        req.params.id,
      ]
    );

    const [updated] = await db.query("SELECT * FROM employees WHERE id=?", [
      req.params.id,
    ]);
    res.json(updated[0]);
  } catch (err) {
    console.error("Error updating employee:", err);
    res.status(500).json({ error: "Database error" });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const [existing] = await db.query("SELECT * FROM employees WHERE id=?", [
      req.params.id,
    ]);
    if (existing.length === 0)
      return res.status(404).json({ error: "Employee not found" });

    await db.query("DELETE FROM employees WHERE id=?", [req.params.id]);
    res.json({ message: "Employee deleted" });
  } catch (err) {
    console.error("Error deleting employee:", err);
    res.status(500).json({ error: "Database error" });
  }
};
