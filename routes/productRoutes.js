// import express from "express";
// import pool from "../db.js";
// import { authMiddleware } from "./authRoutes.js";

// const router = express.Router();

// // 🆕 1. Product нэмэх
// router.post("/", authMiddleware, async (req, res) => {
//   try {
//     const { name, description, price, image_url, category_id, stock } = req.body;

//     const result = await pool.query(
//       `INSERT INTO products (name, description, price, image_url, category_id, stock)
//        VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
//       [name, description, price, image_url, category_id, stock]
//     );

//     res.status(201).json(result.rows[0]);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Бараа нэмэхэд алдаа гарлаа" });
//   }
// });

// // 📋 2. Бүх бараа авах
// router.get("/", async (req, res) => {
//   try {
//     const result = await pool.query(`
//       SELECT p.*, c.name AS category_name
//       FROM products p
//       LEFT JOIN categories c ON p.category_id = c.id
//       ORDER BY p.id DESC
//     `);
//     res.json(result.rows);
//   } catch (err) {
//     res.status(500).json({ message: "Бараа уншихад алдаа гарлаа" });
//   }
// });

// // 🧾 3. Нэг бараа авах
// router.get("/:id", async (req, res) => {
//   try {
//     const result = await pool.query(
//       `SELECT p.*, c.name AS category_name
//        FROM products p
//        LEFT JOIN categories c ON p.category_id = c.id
//        WHERE p.id = $1`,
//       [req.params.id]
//     );

//     if (result.rows.length === 0)
//       return res.status(404).json({ message: "Бараа олдсонгүй" });

//     res.json(result.rows[0]);
//   } catch (err) {
//     res.status(500).json({ message: "Бараа уншихад алдаа гарлаа" });
//   }
// });

// // ✏️ 4. Засах
// router.put("/:id", authMiddleware, async (req, res) => {
//   try {
//     const { name, description, price, image_url, category_id, stock } = req.body;
//     const result = await pool.query(
//       `UPDATE products
//        SET name=$1, description=$2, price=$3, image_url=$4, category_id=$5, stock=$6
//        WHERE id=$7 RETURNING *`,
//       [name, description, price, image_url, category_id, stock, req.params.id]
//     );
//     res.json(result.rows[0]);
//   } catch (err) {
//     res.status(500).json({ message: "Бараа засахад алдаа гарлаа" });
//   }
// });

// // ❌ 5. Устгах
// router.delete("/:id", authMiddleware, async (req, res) => {
//   try {
//     await pool.query("DELETE FROM products WHERE id=$1", [req.params.id]);
//     res.json({ message: "Бараа устгагдлаа" });
//   } catch (err) {
//     res.status(500).json({ message: "Устгах үед алдаа гарлаа" });
//   }
// });

// export default router;
