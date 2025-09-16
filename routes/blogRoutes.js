const express = require('express');
const router = express.Router();
const Blog = require('../model/blogModel');
const isAdmin = require('../middleware/isAdmin');

// Blogları listeleme
router.get('/admin/blogs', isAdmin, async (req, res) => {
    try {
        const blogs = await Blog.find();
        res.render('admin/blogs', { blogs });
    } catch (err) {
        console.error(err);
        res.redirect('/admin');
    }
});

// Blog ekleme sayfası
router.get('/admin/addBlog', isAdmin, (req, res) => {
    res.render('admin/addBlog');
});

// Blog ekleme işlemi
router.post('/admin/addBlog', isAdmin, async (req, res) => {
    try {
        const newBlog = new Blog({
            title: req.body.title,
            content: req.body.content
        });
        await newBlog.save();
        res.redirect('/admin/blogs');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/addBlog');
    }
});

// Blog silme işlemi
router.post('/admin/deleteBlog/:id', isAdmin, async (req, res) => {
    try {
        await Blog.findByIdAndDelete(req.params.id);
        res.redirect('/admin/blogs');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/blogs');
    }
});

// Blog detayı görüntüleme
router.get('/blog/:slug', async (req, res) => {
    try {
        const blog = await Blog.findOne({ slug: req.params.slug });
        if (!blog) {
            return res.status(404).send('Blog not found');
        }
        res.render('blogDetail', { blog });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});

module.exports = router;
