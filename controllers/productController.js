const db = require('../models/db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ตั้งค่าการเก็บไฟล์รูปภาพ
const storage = multer.diskStorage({
    destination: (req, file, cb) => { cb(null, 'public/uploads/'); },
    filename: (req, file, cb) => { cb(null, Date.now() + path.extname(file.originalname)); }
});
exports.upload = multer({ storage: storage });

// ดึงข้อมูลสินค้าทั้งหมดมาแสดง (Read)
exports.getAllProducts = (req, res) => {
    db.query('SELECT * FROM products', (err, results) => {
        if (err) throw err;
        res.render('index', { products: results });
    });
};

// แสดงหน้าฟอร์มเพิ่มสินค้า
exports.getAddPage = (req, res) => res.render('addProduct');

// บันทึกสินค้าใหม่ (Create)
exports.createProduct = (req, res) => {
    const { name, category, price, stock } = req.body;
    const image = req.file ? req.file.filename : null;
    const sql = 'INSERT INTO products (NAME, category, price, stock, image) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [name, category, price, stock, image], (err) => {
        if (err) throw err;
        res.redirect('/');
    });
};

// แสดงหน้าฟอร์มแก้ไขสินค้า
exports.getEditPage = (req, res) => {
    db.query('SELECT * FROM products WHERE id = ?', [req.params.id], (err, result) => {
        if (err) throw err;
        res.render('editProduct', { product: result[0] });
    });
};

// บันทึกการแก้ไขข้อมูล (Update)
exports.updateProduct = (req, res) => {
    const { name, category, price, stock, oldImage } = req.body;
    const id = req.params.id;
    let sql, params;

    if (req.file) {
        if (oldImage) {
            const oldPath = path.join(__dirname, '../public/uploads/', oldImage);
            if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        sql = 'UPDATE products SET NAME=?, category=?, price=?, stock=?, image=? WHERE id=?';
        params = [name, category, price, stock, req.file.filename, id];
    } else {
        sql = 'UPDATE products SET NAME=?, category=?, price=?, stock=? WHERE id=?';
        params = [name, category, price, stock, id];
    }
    db.query(sql, params, (err) => {
        if (err) throw err;
        res.redirect('/');
    });
};

// ลบสินค้าและไฟล์รูปภาพ (Delete)
exports.deleteProduct = (req, res) => {
    const id = req.params.id;
    db.query('SELECT image FROM products WHERE id = ?', [id], (err, result) => {
        if (err) throw err;
        const image = result[0].image;
        if (image) {
            const imagePath = path.join(__dirname, '../public/uploads/', image);
            if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
        }
        db.query('DELETE FROM products WHERE id = ?', [id], (err) => {
            if (err) throw err;
            res.redirect('/');
        });
    });
};