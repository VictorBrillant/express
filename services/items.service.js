import { pool } from "../database/connection.js";

function parseImages(row) {
  if (!row) {
    return row;
  }

  return {
    ...row,
    images: row.images ? JSON.parse(row.images) : [],
  };
}

export async function getAllItems() {
  const [rows] = await pool.query(`
    SELECT items.*, cities.name AS city_name
    FROM items
    INNER JOIN cities ON items.city_id = cities.id
  `);
  return rows.map(parseImages);
}

export async function createItem(data) {
  const { title, price, surface, city_id, owner_id, tenant_id, images } = data;

  const [result] = await pool.query(
    `INSERT INTO items (title, price, surface, city_id, owner_id, tenant_id, images)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [title, price, surface, city_id, owner_id, tenant_id, images ? JSON.stringify(images) : null]
  );

  const insertedId = result.insertId;

  const [rows] = await pool.query('SELECT * FROM items WHERE id = ?', [insertedId]);
  return parseImages(rows[0]);
}


export async function getItemById(id) {
  const [rows] = await pool.query('SELECT * FROM items WHERE id = ?', [id]);
  return parseImages(rows[0]);
}

export async function updateItemById(id, data) {
  const { title, price, surface, city_id, owner_id, tenant_id, images } = data;

  await pool.query(
    `UPDATE items 
     SET title = ?, price = ?, surface = ?, city_id = ?, owner_id = ?, tenant_id = ?, images = ?
     WHERE id = ?`,
    [title, price, surface, city_id, owner_id, tenant_id, images ? JSON.stringify(images) : null, id]
  );

  const [rows] = await pool.query('SELECT * FROM items WHERE id = ?', [id]);
  return parseImages(rows[0]);
}

export async function deleteItemById(id) {
  await pool.query('DELETE FROM items WHERE id = ?', [id]);
  return { success: true };
}

