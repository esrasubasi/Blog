const express = require('express');
const router = express.Router();
const User = require('../model/userModel');
const isAdmin = require('../middleware/isAdmin');

// Kullanıcıları listeleme
router.get('/admin/users', isAdmin, async (req, res) => {
    try {
        const users = await User.find();
        res.render('admin/users', { users });
    } catch (err) {
        console.error(err);
        res.redirect('/admin');
    }
});

// Kullanıcı ekleme sayfası
router.get('/admin/addUser', isAdmin, (req, res) => {
    res.render('admin/addUser');
});

// Kullanıcı ekleme işlemi
router.post('/admin/addUser', isAdmin, async (req, res) => {
    try {
        const newUser = new User({ username: req.body.username, role: req.body.role });
        await User.register(newUser, req.body.password);
        res.redirect('/admin/users');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/addUser');
    }
});

// Kullanıcı silme işlemi
router.post('/admin/deleteUser/:id', isAdmin, async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.redirect('/admin/users');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/users');
    }
});

module.exports = router;
