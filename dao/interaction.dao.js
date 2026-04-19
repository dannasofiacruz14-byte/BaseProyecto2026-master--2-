const db = require('../services/mysql.service');

const getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM interaction');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM interaction WHERE id_interactions = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Interacción no encontrada' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const { users_id_user, doctors_id_doctors, product_name, type, comment, rating } = req.body;
    if (!users_id_user || !doctors_id_doctors) return res.status(400).json({ error: "IDs faltantes" });

    const [result] = await db.query(
      'INSERT INTO interaction (users_id_user, doctors_id_doctors, product_name, type, comment, rating) VALUES (?, ?, ?, ?, ?, ?)',
      [users_id_user, doctors_id_doctors, product_name, type, comment, rating]
    );
    res.status(201).json({ id_interactions: result.insertId, message: "Éxito" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getById, create };