const express = require('express');
const router = express.Router();
const Announcement = require('../model/announcementModel');
const isAdmin = require('../middleware/isAdmin');

// Duyuruları listeleme
router.get('/admin/announcements', isAdmin, async (req, res) => {
    try {
        const announcements = await Announcement.find();
        res.render('admin/announcements', { announcements });
    } catch (err) {
        console.error(err);
        res.redirect('/admin');
    }
});

// Duyuru silme işlemi
router.post('/admin/deleteAnnouncement/:id', isAdmin, async (req, res) => {
    try {
        await Announcement.findByIdAndDelete(req.params.id);
        res.redirect('/admin/announcements');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/announcements');
    }
});

module.exports = router;
