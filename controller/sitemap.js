const { SitemapStream, streamToPromise } = require('sitemap');
const { createGzip } = require('zlib');
const express = require('express');
const router = express.Router();

// Site haritası rotası
router.get('/sitemap.xml', (req, res) => {
    res.header('Content-Type', 'application/xml');
    res.header('Content-Encoding', 'gzip');

    const sitemap = new SitemapStream({ hostname: 'http://example.com' });
    const pipeline = sitemap.pipe(createGzip());

    // Dinamik olarak URL'ler ekleyin
    sitemap.write({ url: '/', changefreq: 'daily', priority: 0.9 });
    sitemap.write({ url: '/about', changefreq: 'monthly', priority: 0.7 });
    sitemap.write({ url: '/contact', changefreq: 'monthly', priority: 0.7 });
    
    // Blog gönderileri için dinamik URL'ler
    const blogPosts = [
        { slug: 'yavasla-kemal-sayar', changefreq: 'monthly', priority: 0.8 },
        { slug: 'kitap-incelemesi', changefreq: 'monthly', priority: 0.8 },
        // Daha fazla blog gönderisi buraya ekleyin
    ];

    blogPosts.forEach(post => {
        sitemap.write({ url: `/blog/${post.slug}`, changefreq: post.changefreq, priority: post.priority });
    });

    // Admin paneli ve kullanıcı sayfaları
    sitemap.write({ url: '/admin', changefreq: 'weekly', priority: 0.6 });
    sitemap.write({ url: '/signin', changefreq: 'monthly', priority: 0.5 });

    // Diğer URL'ler
    sitemap.write({ url: '/gallery', changefreq: 'monthly', priority: 0.7 });
    sitemap.write({ url: '/news', changefreq: 'daily', priority: 0.7 });
    sitemap.write({ url: '/faq', changefreq: 'weekly', priority: 0.6 });

    sitemap.end();

    // Site haritasını cevap olarak gönder
    streamToPromise(pipeline).then(sm => res.send(sm)).catch(err => {
        console.error(err);
        res.status(500).end();
    });
});

module.exports = router;
