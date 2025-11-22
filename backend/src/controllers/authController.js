const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { models } = require('../db');
require('dotenv').config();

async function register(req, res) {
  try {
    const { orgName, adminName, email, password } = req.body;
    if (!orgName || !email || !password) return res.status(400).json({ message: 'Missing fields' });

    const org = await models.Organisation.create({ name: orgName });
    const password_hash = await bcrypt.hash(password, 10);
    const user = await models.User.create({ organisation_id: org.id, email, password_hash, name: adminName });

    // log
    await models.Log.create({ organisation_id: org.id, user_id: user.id, action: 'organisation_registered', meta: { orgId: org.id } });

    const token = jwt.sign({ userId: user.id, orgId: org.id }, process.env.JWT_SECRET, { expiresIn: '8h' });
    return res.status(201).json({ token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing fields' });
    const user = await models.User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ userId: user.id, orgId: user.organisation_id }, process.env.JWT_SECRET, { expiresIn: '8h' });

    await models.Log.create({ organisation_id: user.organisation_id, user_id: user.id, action: 'user_logged_in', meta: { userId: user.id } });

    return res.json({ token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { register, login };
