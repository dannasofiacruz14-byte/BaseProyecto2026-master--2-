const db = require('../services/mysql.service');
const bcrypt = require('bcrypt');

// Obtener todos los usuarios
const getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id_user, name, email FROM users');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obtener usuario por ID
const getById = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id_user, name, email FROM users WHERE id_user = ?',
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: 'No encontrado' });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("ERROR REAL:", err);
    res.status(500).json({ error: err.message });
  }
};

// Crear usuario
const create = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Bad Request" });
    }

    // Verificar si el email ya existe
    const [existing] = await db.query(
      'SELECT id_user FROM users WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      return res.status(409).json({ error: "El email ya está registrado" });
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, hashedPassword]
    );

    res.status(201).json({
      id_user: result.insertId,
      name,
      email
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getById, create };