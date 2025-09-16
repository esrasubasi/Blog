const mongoose = require("mongoose");
const express = require("express");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const expressSession = require("express-session");
const MongoStore = require("connect-mongo");
const bodyParser = require("body-parser");
const csurf = require("csurf");
const User = require("./model/userModel");
const Visitor = require("./model/visitorModel");
const app = express();

// Routes
const indexRoutes = require("./routes/indexRoutes");
const adminRoutes = require("./routes/adminRoutes");
const announcementRoutes = require('./routes/announcementRoutes');
const blogRoutes = require('./routes/blogRoutes');
const userRoutes = require('./routes/userRoutes');
const sitemapRoutes = require('./controller/sitemap');
const galleryRoutes = require('./routes/galleryRoutes');

// App Configuration
mongoose.connect("mongodb://127.0.0.1:27017/BlogApp")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB connection error:", err));

app.set('view engine', 'ejs');
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(expressSession({
    secret: "Guvenlik cumlesi",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: 'mongodb://127.0.0.1:27017/BlogApp' })
}));

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(csurf());

app.use((req, res, next) => {
    res.locals.csrfToken = req.csrfToken();
    next();
});

// Ziyaretçi sayacını artırma
app.use(async (req, res, next) => {
    try {
        let visitor = await Visitor.findOneAndUpdate({}, { $inc: { count: 1 } }, { upsert: true, new: true });
        res.locals.visitorCount = visitor.count;
        next();
    } catch (err) {
        console.error(err);
        next();
    }
});

// Online kullanıcıları takip etme
app.use((req, res, next) => {
    if (!req.session.onlineUsers) {
        req.session.onlineUsers = 0;
    }
    req.session.onlineUsers++;
    res.locals.onlineUsers = req.session.onlineUsers;
    next();
});

// Routes Using
app.use(indexRoutes);
app.use(adminRoutes);
app.use(announcementRoutes);
app.use(blogRoutes);
app.use(userRoutes);
app.use(sitemapRoutes);
app.use(galleryRoutes);

const port = process.env.PORT || 8080;
const server = app.listen(port, (err) => {
    if (err) {
        console.log(err);
    }
    console.log("App started. Port number : %d", server.address().port);
});
