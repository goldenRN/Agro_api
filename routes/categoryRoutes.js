const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authMiddleware } = require('./authRoutes');
const multer = require('multer');
const path = require('path');
const fs = require('fs'); 


// ✅ Файлын хадгалах тохиргоо
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // зураг хадгалах хавтас
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname)); // жишээ: 123456789.jpg
  },
});

const upload = multer({ storage });

// ✅ 1. Ангилал нэмэх
router.post("/", authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { name, description } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    const result = await pool.query(
      "INSERT INTO categories (name, description, image_url) VALUES ($1, $2, $3) RETURNING *",
      [name, description, image_url]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ангилал нэмэхэд алдаа гарлаа", error: err });
  }
});

// 📋 2. Бүх ангилал авах
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM categories ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Ангилал уншихад алдаа гарлаа" });
  }
});

// ✅ 3. Ангилал засах (шинэ зураг upload хийвэл хуучныг устгана)
router.put("/:id", authMiddleware, upload.single("image"), async (req, res) => {
  try {
    const { name, description } = req.body;

    // Хуучин мэдээлэл шалгах
    const oldCategory = await pool.query("SELECT * FROM categories WHERE id=$1", [req.params.id]);
    if (oldCategory.rows.length === 0) {
      return res.status(404).json({ message: "Ангилал олдсонгүй" });
    }

    let image_url = oldCategory.rows[0].image_url;

    // Хэрвээ шинэ зураг орж ирсэн бол хуучныг устгаад шинэ линк хадгалах
    if (req.file) {
      if (image_url && fs.existsSync(`.${image_url}`)) {
        fs.unlinkSync(`.${image_url}`);
      }
      image_url = `/uploads/${req.file.filename}`;
    }

    const result = await pool.query(
      "UPDATE categories SET name=$1, description=$2, image_url=$3 WHERE id=$4 RETURNING *",
      [name, description, image_url, req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ангилал засахад алдаа гарлаа", error: err });
  }
});

// ❌ Ангилал устгах (зурагтай хамт)
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM categories WHERE id=$1", [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Ангилал олдсонгүй" });
    }

    const category = result.rows[0];

    // Хэрвээ зураг байвал устгах
    if (category.image_url && fs.existsSync(`.${category.image_url}`)) {
      fs.unlinkSync(`.${category.image_url}`);
    }

    await pool.query("DELETE FROM categories WHERE id=$1", [req.params.id]);

    res.json({ message: "Ангилал болон зураг устгагдлаа" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Устгах явцад алдаа гарлаа", error: err });
  }
});

module.exports = router;
