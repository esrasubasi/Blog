const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const isAdmin = require('../middleware/isAdmin');

// Multer yapılandırması
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads');
    },
    filename: (req, file, cb) => {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        const fileTypes = /jpeg|jpg|png|gif/;
        const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
        const mimeType = fileTypes.test(file.mimetype);

        if (mimeType && extname) {
            return cb(null, true);
        } else {
            cb('Error: Images Only!');
        }
    }
}).single('image');

// Resim yükleme sayfası
router.get('/admin/uploadImage', isAdmin, (req, res) => {
    res.render('admin/uploadImage');
});

// Resim yükleme işlemi
router.post('/admin/uploadImage', isAdmin, (req, res) => {
    upload(req, res, (err) => {
        if (err) {
            res.render('admin/uploadImage', { msg: err });
        } else {
            if (req.file == undefined) {
                res.render('admin/uploadImage', { msg: 'No file selected!' });
            } else {
                res.render('admin/uploadImage', {
                    msg: 'File uploaded!',
                    file: `uploads/${req.file.filename}`
                });
            }
        }
    });
});

// Resim galerisi sayfası
router.get('/gallery', (req, res) => {
    const fs = require('fs');
    const directoryPath = path.join(__dirname, '../public/uploads');
    fs.readdir(directoryPath, (err, files) => {
        if (err) {
            return console.log('Unable to scan directory: ' + err);
        }
        res.render('gallery', { files: files });
    });
});

module.exports = router;
