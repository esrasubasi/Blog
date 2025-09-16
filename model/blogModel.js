const mongoose = require('mongoose');
const slugify = require('slugify');

const blogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    slug: { type: String, unique: true }
});

// Slug oluşturma middleware'i
blogSchema.pre('save', function(next) {
    if (this.title) {
        this.slug = slugify(this.title, {
            lower: true,
            strict: true
        });
    }
    next();
});

module.exports = mongoose.model('Blog', blogSchema);
