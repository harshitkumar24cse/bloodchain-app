const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();

const Donor = require('../models/Donor');
const BloodBank = require('../models/BloodBank');
const Request = require('../models/Request');
const User = require('../models/User');

// --- Donor endpoints ---
router.get('/donors/:id', async (req, res) => {
  try {
    const d = await Donor.findById(req.params.id);
    if (!d) return res.status(404).json({ error: 'Not found' });
    res.json(d);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/donors', async (req, res) => {
  const list = await Donor.find().limit(100);
  res.json(list);
});

router.put('/donors/:id', async (req, res) => {
  try {
    const updated = await Donor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json(updated);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

router.post('/donors', async (req, res) => {
  try {
    const d = await Donor.create(req.body);
    res.status(201).json(d);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// --- BloodBank endpoints ---
router.get('/bloodbanks', async (req, res) => {
  const banks = await BloodBank.find().limit(200);
  res.json(banks);
});

router.post('/bloodbanks', async (req, res) => {
  const b = await BloodBank.create(req.body);
  res.status(201).json(b);
});

router.put('/bloodbanks/:id', async (req, res) => {
  const b = await BloodBank.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(b);
});

router.delete('/bloodbanks/:id', async (req, res) => {
  await BloodBank.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// --- Request endpoints ---
router.get('/requests', async (req, res) => {
  const list = await Request.find().limit(200);
  res.json(list);
});

router.post('/requests', async (req, res) => {
  const r = await Request.create(req.body);
  res.status(201).json(r);
});

router.put('/requests/:id', async (req, res) => {
  const updated = await Request.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete('/requests/:id', async (req, res) => {
  await Request.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// --- Auth endpoints ---
router.post('/auth/signup', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email+password required' });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, passwordHash: hash });
    res.status(201).json({ id: user._id, email: user.email });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    res.json({ id: user._id, email: user.email });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;