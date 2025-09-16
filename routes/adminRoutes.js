const express = require('express');
const passport = require('passport');
const router = express.Router();
const isAdmin = require('../middleware/isAdmin');
const User = require('../model/userModel');

let adminActions = [
    {
        actionId: 1,
        actionName: "changeHomeText",
        displayName: "Change Home Text"
    },
    {
        actionId: 2,
        actionName: "changeAboutText",
        displayName: "Change About Text"
    },
    {
        actionId: 3,
        actionName: "changeAboutImage",
        displayName: "Change About Image"
    },
    {
        actionId: 4,
        actionName: "addNewBlog",
        displayName: "Add New Blog"
    },
    {
        actionId: 5,
        actionName: "listAllBlogs",
        displayName: "List All Blogs"
    }
];

// Admin dashboard rotası
router.get('/admin', isAdmin, (req, res) => {
    res.render('admin/admin', { adminActions: adminActions });
});

router.get('/signin', (req, res) => {
    res.render('admin/signIn');
});

router.post('/signin', passport.authenticate('local', {
    successRedirect: '/admin',
    failureRedirect: '/signin'
}));

module.exports = router;
