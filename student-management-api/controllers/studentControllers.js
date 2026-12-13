const db = require("../config/db");

// Create Student
const createStudent = (req, res) => {
  const { name, email, age, course } = req.body;

  const sql =
    "INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, age, course], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(201).json({
      message: "Student Added Successfully",
      studentId: result.insertId,
    });
  });
};

// Get All Students
const getStudents = (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(results);
  });
};

// Get Student By ID
const getStudentById = (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM students WHERE id = ?",
    [id],
    (err, results) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(results);
    }
  );
};

// Update Student
const updateStudent = (req, res) => {
  const id = req.params.id;
  const { name, email, age, course } = req.body;

  const sql =
    "UPDATE students SET name=?, email=?, age=?, course=? WHERE id=?";

  db.query(sql, [name, email, age, course, id], (err) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Student Updated Successfully",
    });
  });
};

// Delete Student
const deleteStudent = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM students WHERE id=?", [id], (err) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Student Deleted Successfully",
    });
  });
};

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};