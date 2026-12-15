const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors({
  origin: 'http://localhost:3000', // frontend ka origin
  credentials: true                // credentials allow karo
}));
app.use(express.json());

// ==================== MongoDB Connection ====================
mongoose.connect('mongodb://localhost:27017/phonesDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => {
  console.error('MongoDB connection error:', err.message);
  process.exit(1);
});

// ==================== SCHEMAS ====================

// Phone Schema
const phoneSchema = new mongoose.Schema({
  name: String,
  brand: String,
  image: String,
  price: Number,
  specs: String,
  tip: String,
  description: String
});
const Phone = mongoose.model('Phone', phoneSchema);

// User Schema
const userSchema = new mongoose.Schema({
  fullname: String,
  email: { type: String, unique: true },
  username: String,
  password: String,
  phone: String,
  address: String,
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);

// Admin Schema
const adminSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  password: String,
  createdAt: { type: Date, default: Date.now }
});
const Admin = mongoose.model('Admin', adminSchema);

// Feedback Schema
const feedbackSchema = new mongoose.Schema({
  user: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});
const Feedback = mongoose.model('Feedback', feedbackSchema);

// ==================== HEALTH CHECK ====================
app.get('/', (req, res) => res.send('📱 Phone backend running'));

// ==================== PHONE ROUTES ====================
app.get('/api/phones', async (req, res) => {
  try {
    const phones = await Phone.find().sort({ brand: 1, price: 1 });
    res.json(phones);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/phones', async (req, res) => {
  try {
    const phone = new Phone(req.body);
    await phone.save();
    res.json({ message: "✅ Phone added successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/phones/:id', async (req, res) => {
  try {
    await Phone.findByIdAndDelete(req.params.id);
    res.json({ message: "✅ Phone deleted successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/phones/search', async (req, res) => {
  try {
    const { brand, maxPrice } = req.query;
    const q = {};
    if (brand) q.brand = new RegExp(brand.trim(), 'i');
    if (maxPrice) q.price = { $lte: Number(maxPrice) };
    const phones = await Phone.find(q).limit(100);
    res.json(phones);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/phones/compare', async (req, res) => {
  try {
    const { brand1, brand2, minPrice, maxPrice } = req.query;
    const q = { brand: { $in: [brand1, brand2] } };
    if (minPrice || maxPrice) {
      q.price = {};
      if (minPrice) q.price.$gte = Number(minPrice);
      if (maxPrice) q.price.$lte = Number(maxPrice);
    }
    const phones = await Phone.find(q).sort({ brand: 1, price: 1 });
    res.json(phones);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/phones/:id', async (req, res) => {
  try {
    await Phone.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Phone updated successfully!" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET phone by ID
app.get('/api/phones/:id', async (req, res) => {
  try {
    const phone = await Phone.findById(req.params.id);
    if (!phone) return res.status(404).json({ error: "Phone not found" });
    res.json(phone);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== USER ROUTES ====================
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/register', async (req, res) => {
  try {
    const { fullName, email, username, password, phone, address } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "⚠️ User already exists with this email" });
    }

    const newUser = new User({
      fullname: fullName,
      email,
      username,
      password,
      phone,
      address
    });
    await newUser.save();
    res.json({ message: "✅ User registered successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== LOGIN ROUTE (User + Admin) ====================
app.post('/api/login', async (req, res) => {
  try {
    const { role, email, username, password } = req.body;

    if (role === "admin") {
      const admin = await Admin.findOne({ username });
      if (!admin) return res.status(400).json({ error: "⚠️ Admin not found" });
      if (admin.password !== password) return res.status(400).json({ error: "⚠️ Invalid Admin password" });

      return res.json({
        message: "✅ Admin login successful",
        role: "admin",
        admin: { id: admin._id, username: admin.username },
        token: "admin-token" // <-- yeh line add karein
      });

    } else {
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ error: "⚠️ User not found" });
      if (user.password !== password) return res.status(400).json({ error: "⚠️ Invalid User password" });

      return res.json({
        message: "✅ User login successful",
        role: "user",
        user: { id: user._id, fullname: user.fullname, email: user.email },
        token: "user-token" // <-- yeh line add karein
      });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== FEEDBACK ROUTES ====================
app.get('/api/feedbacks', async (req, res) => {
  try {
    const feedbacks = await Feedback.find();
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/feedbacks', async (req, res) => {
  try {
    const { user, message } = req.body;
    if (!user || !message) return res.status(400).json({ error: "⚠️ Sabhi fields bharna zaruri hai" });

    const newFeedback = new Feedback({ user, message });
    await newFeedback.save();
    res.json({ message: "✅ Feedback submitted successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== PROFILE ROUTE ====================
app.post('/api/profile', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(401).json({ error: "Not logged in" });

    const user = await User.findOne({ email }).select('-password');
    if (!user) return res.status(401).json({ error: "User not found" });

    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== START SERVER ====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
