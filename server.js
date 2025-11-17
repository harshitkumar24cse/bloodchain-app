const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();

// Setup EJS template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bloodchain';
mongoose.connect(mongoUri, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch(err => {
    console.error('❌ MongoDB connection error:', err);
    console.log('⚠️  Continuing with fallback data...');
});

// Import routes
const apiRouter = require('./routes/api');
app.use('/api', apiRouter);

// Page routes
app.get('/', (req, res) => {
    res.render('index', { 
        title: 'BloodChain - Home',
        page: 'home'
    });
});

app.get('/find-blood', (req, res) => {
    res.render('find-blood', {
        title: 'Find Blood - BloodChain',
        page: 'find-blood'
    });
});

app.get('/donor-dashboard', (req, res) => {
    res.render('donor-dashboard', {
        title: 'Donor Dashboard - BloodChain',
        page: 'donor-dashboard'
    });
});

app.get('/hospital-dashboard', async (req, res) => {
    try {
        const Request = require('./models/Request');
        const requests = await Request.find().limit(50);
        res.render('hospital-dashboard', {
            title: 'Hospital Dashboard - BloodChain',
            page: 'hospital-dashboard',
            requests: requests
        });
    } catch (error) {
        res.render('hospital-dashboard', {
            title: 'Hospital Dashboard - BloodChain',
            page: 'hospital-dashboard',
            requests: []
        });
    }
});

app.get('/blood-bank-results', async (req, res) => {
    try {
        const BloodBank = require('./models/BloodBank');
        const bloodBanks = await BloodBank.find().limit(50);
        res.render('blood-bank-results', {
            title: 'Blood Bank Results - BloodChain',
            page: 'blood-bank-results',
            bloodBanks: bloodBanks
        });
    } catch (error) {
        res.render('blood-bank-results', {
            title: 'Blood Bank Results - BloodChain',
            page: 'blood-bank-results',
            bloodBanks: []
        });
    }
});

app.get('/login', (req, res) => {
    res.render('login', {
        title: 'Login - BloodChain',
        page: 'login'
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});